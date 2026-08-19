document.addEventListener("DOMContentLoaded", function () {

  const state = getState();
  const flight = state.flight;

  // If there is no selected flight, go back
  if (!flight) {
      window.location.href = "index.html";
      return;
  }


  // =====================================================
  // CALCULATE TOTAL
  // =====================================================

  const passengerCount =
      Number(state.passengerCount || 1);

  const baseFare =
      flight.price * passengerCount;

  const seatCharge =
      Number(state.seatCharge || 0);

  const tax =
      Math.round((baseFare + seatCharge) * 0.05);

  const total =
      baseFare + seatCharge + tax;


  setState({
      baseFare: baseFare,
      seatCharge: seatCharge,
      tax: tax,
      total: total
  });


  // =====================================================
  // PAYMENT SUMMARY
  // =====================================================

  const summary =
      document.getElementById("paymentSummary");

  if (summary) {

      summary.innerHTML = `

          <h5 class="mb-3">
              Booking Summary
          </h5>

          <div class="d-flex justify-content-between mb-2">

              <span>
                  ${flight.airline} ${flight.id}
              </span>

              <strong>
                  ₹${baseFare.toLocaleString("en-IN")}
              </strong>

          </div>


          <div class="d-flex justify-content-between mb-2">

              <span>
                  Seat ${state.seat || "Not selected"}
              </span>

              <strong>
                  ₹${seatCharge.toLocaleString("en-IN")}
              </strong>

          </div>


          <div class="d-flex justify-content-between mb-2">

              <span>
                  Taxes & Fees
              </span>

              <strong>
                  ₹${tax.toLocaleString("en-IN")}
              </strong>

          </div>


          <hr>


          <div class="d-flex justify-content-between fs-5">

              <strong>
                  Total
              </strong>

              <strong>
                  ₹${total.toLocaleString("en-IN")}
              </strong>

          </div>

      `;
  }


  // =====================================================
  // UPI AMOUNT
  // =====================================================

  const upiAmount =
      document.getElementById("upiAmount");

  if (upiAmount) {

      upiAmount.textContent =
          "₹" + total.toLocaleString("en-IN");

  }


  // =====================================================
  // PAYMENT TABS
  // =====================================================

  const paymentTabs =
      document.querySelectorAll(".pay-tab");


  const cardFields =
      document.getElementById("cardFields");


  const upiFields =
      document.getElementById("upiFields");


  // Get all card input fields
  const cardInputs =
      cardFields
          ? cardFields.querySelectorAll("input, select")
          : [];


  // =====================================================
  // DISABLE / ENABLE CARD FIELDS
  // =====================================================

  function setCardFieldsEnabled(enabled) {

      cardInputs.forEach(function (input) {

          input.disabled = !enabled;

      });

  }


  // =====================================================
  // GENERATE UPI QR
  // =====================================================

  function generateUPIQR() {

      const qrContainer =
          document.getElementById("upiQr");


      if (!qrContainer) {
          return;
      }


      // Clear old QR
      qrContainer.innerHTML = "";


      const upiID =
          "8105837343@ybl";


      const paymentAmount =
          total.toFixed(2);


      const upiURL =
          "upi://pay" +
          "?pa=" + encodeURIComponent(upiID) +
          "&pn=" + encodeURIComponent("FlightBook") +
          "&am=" + paymentAmount +
          "&cu=INR";


      // Check QR library
      if (typeof QRCode === "undefined") {

          qrContainer.innerHTML = `

              <div class="alert alert-warning">

                  QR generator could not load.

                  <br>

                  UPI ID:
                  <strong>
                      ${upiID}
                  </strong>

              </div>

          `;

          return;
      }


      new QRCode(qrContainer, {

          text: upiURL,

          width: 220,

          height: 220,

          correctLevel:
              QRCode.CorrectLevel.M

      });

  }


  // =====================================================
  // SELECT PAYMENT METHOD
  // =====================================================

  function selectPaymentMethod(method) {


      // Update active tab
      paymentTabs.forEach(function (tab) {

          tab.classList.toggle(
              "active",
              tab.dataset.pay === method
          );

      });


      // CARD
      if (method === "card") {

          if (cardFields) {

              cardFields.classList.remove(
                  "d-none"
              );

          }


          if (upiFields) {

              upiFields.classList.add(
                  "d-none"
              );

          }


          // IMPORTANT
          // Enable card fields
          setCardFieldsEnabled(true);


          setState({
              paymentMethod: "card"
          });

      }


      // UPI
      else if (method === "upi") {

          if (cardFields) {

              cardFields.classList.add(
                  "d-none"
              );

          }


          if (upiFields) {

              upiFields.classList.remove(
                  "d-none"
              );

          }


          // IMPORTANT
          // Disable card fields
          // so their required validation
          // cannot block UPI booking
          setCardFieldsEnabled(false);


          setState({
              paymentMethod: "upi"
          });


          // Generate QR
          generateUPIQR();

      }

  }


  // =====================================================
  // PAYMENT TAB CLICK
  // =====================================================

  paymentTabs.forEach(function (tab) {

      tab.addEventListener(
          "click",
          function () {

              selectPaymentMethod(
                  tab.dataset.pay
              );

          }
      );

  });


  // =====================================================
  // DEFAULT PAYMENT
  // =====================================================

  selectPaymentMethod("card");


  // =====================================================
  // PAYMENT FORM
  // =====================================================

  const paymentForm =
      document.getElementById("paymentForm");


  if (!paymentForm) {

      console.error(
          "paymentForm not found"
      );

      return;
  }


  paymentForm.addEventListener(
      "submit",
      function (event) {

          event.preventDefault();


          const currentState =
              getState();


          const method =
              currentState.paymentMethod ||
              "card";


          // =================================================
          // UPI PAYMENT
          // =================================================

          if (method === "upi") {


              const upiID =
                  "8105837343@ybl";


              // Make sure UPI ID exists
              const upiInput =
                  document.getElementById("upiId");


              if (upiInput) {

                  upiInput.value =
                      upiID;

              }


              // IMPORTANT:
              // Do NOT run checkValidity()
              // against card fields here.


              const confirmPayment =
                  confirm(

                      "Have you completed the UPI payment using the QR code?\n\n" +

                      "UPI ID: " +
                      upiID +
                      "\n\n" +

                      "Amount: ₹" +
                      total.toLocaleString("en-IN")

                  );


              if (!confirmPayment) {

                  return;

              }


              // CREATE TICKET
              createTicket(
                  "UPI Payment Confirmed"
              );


              return;
          }


          // =================================================
          // CARD PAYMENT
          // =================================================

          if (method === "card") {


              // Enable card fields
              setCardFieldsEnabled(true);


              // Validate card fields
              if (!paymentForm.checkValidity()) {

                  paymentForm.reportValidity();

                  return;

              }


              // CREATE TICKET
              createTicket(
                  "Card Payment Confirmed"
              );


              return;
          }

      }
  );


  // =====================================================
  // CREATE TICKET
  // =====================================================

  function createTicket(paymentStatus) {


      const latestState =
          getState();


      // Generate PNR
      const pnr =
          "FB" +
          Math.random()
              .toString(36)
              .substring(2, 8)
              .toUpperCase();


      const booking = {

          ...latestState,

          pnr: pnr,

          bookingDate:
              new Date().toISOString(),

          paymentStatus:
              paymentStatus

      };


      // Save booking
      saveBooking(booking);


      // Save current booking
      setState(booking);


      // =================================================
      // GO TO TICKET
      // =================================================

      window.location.href =
          "confirmation.html";

  }

});