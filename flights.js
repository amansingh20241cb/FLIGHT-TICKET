const AIRPORTS = [
  ["Delhi", "DEL"],
  ["Mumbai", "BOM"],
  ["Bengaluru", "BLR"],
  ["Hyderabad", "HYD"],
  ["Kolkata", "CCU"],
  ["Chennai", "MAA"],
  ["Pune", "PNQ"],
  ["Goa", "GOI"],
  ["Ahmedabad", "AMD"],
  ["Jaipur", "JAI"],
  ["Kochi", "COK"],
  ["Lucknow", "LKO"],
  ["Patna", "PAT"],
  ["Guwahati", "GAU"],
  ["Bhubaneswar", "BBI"],
  ["Chandigarh", "IXC"],
  ["Indore", "IDR"],
  ["Nagpur", "NAG"],
  ["Varanasi", "VNS"],
  ["Srinagar", "SXR"],
  ["Amritsar", "ATQ"],
  ["Bhopal", "BHO"],
  ["Coimbatore", "CJB"],
  ["Visakhapatnam", "VTZ"],
  ["Ranchi", "IXR"],
  ["Surat", "STV"],
  ["Bagdogra", "IXB"],
  ["Mangalore", "IXE"]
];

const AIRLINES = [
  {
      name: "Air India",
      code: "AI",
      basePrice: 5200
  },
  {
      name: "IndiGo",
      code: "6E",
      basePrice: 4500
  },
  {
      name: "Vistara",
      code: "UK",
      basePrice: 5900
  },
  {
      name: "SpiceJet",
      code: "SG",
      basePrice: 4100
  },
  {
      name: "Akasa Air",
      code: "QP",
      basePrice: 4300
  },
  {
      name: "Air India Express",
      code: "IX",
      basePrice: 3900
  }
];


// ======================================================
// CHECK CITY / AIRPORT CODE
// ======================================================

function cityMatch(value, city, code) {

  const search = (value || "").trim().toLowerCase();

  return (
      city.toLowerCase() === search ||
      code.toLowerCase() === search ||
      city.toLowerCase().includes(search)
  );
}


// ======================================================
// UPDATE AIRPORT CODES
// ======================================================

function updateAirportCodes() {

  const from = document.getElementById("from");
  const to = document.getElementById("to");

  if (!from || !to) {
      return;
  }

  const fromAirport = AIRPORTS.find(
      airport => cityMatch(
          from.value,
          airport[0],
          airport[1]
      )
  );

  const toAirport = AIRPORTS.find(
      airport => cityMatch(
          to.value,
          airport[0],
          airport[1]
      )
  );

  const fromCode = document.getElementById("fromCode");
  const toCode = document.getElementById("toCode");

  if (fromCode) {
      fromCode.textContent =
          fromAirport ? fromAirport[1] : "";
  }

  if (toCode) {
      toCode.textContent =
          toAirport ? toAirport[1] : "";
  }
}


// ======================================================
// GENERATE FLIGHTS FOR ALL AIRPORTS
// ======================================================

function generateFlights() {

  const flights = [];

  let flightNumber = 100;

  for (let i = 0; i < AIRPORTS.length; i++) {

      for (let j = 0; j < AIRPORTS.length; j++) {

          // Don't create Delhi → Delhi
          if (i === j) {
              continue;
          }

          const fromAirport = AIRPORTS[i];
          const toAirport = AIRPORTS[j];

          const fromCity = fromAirport[0];
          const fromCode = fromAirport[1];

          const toCity = toAirport[0];
          const toCode = toAirport[1];


          // Create 3 flights for every route
          for (let k = 0; k < 3; k++) {

              const airline =
                  AIRLINES[(i + j + k) % AIRLINES.length];


              // Create different prices
              const price =
                  airline.basePrice +
                  Math.floor(
                      ((i + 1) * (j + 2) * 137) % 1800
                  ) +
                  (k * 600);


              // Create different departure times
              const departureMinutes =
                  360 +
                  (
                      (
                          i * 83 +
                          j * 47 +
                          k * 170
                      ) % 900
                  );


              const duration =
                  70 +
                  (
                      Math.abs(i - j) * 7 +
                      ((i + j) % 90)
                  );


              const arrivalMinutes =
                  departureMinutes + duration;


              function formatTime(minutes) {

                  minutes = minutes % 1440;

                  const hours =
                      Math.floor(minutes / 60);

                  const mins =
                      minutes % 60;

                  return (
                      String(hours).padStart(2, "0") +
                      ":" +
                      String(mins).padStart(2, "0")
                  );
              }


              flights.push({

                  id:
                      airline.code +
                      String(flightNumber++),

                  airline:
                      airline.name,

                  from:
                      fromCity,

                  fromCode:
                      fromCode,

                  to:
                      toCity,

                  toCode:
                      toCode,

                  dep:
                      formatTime(departureMinutes),

                  arr:
                      formatTime(arrivalMinutes),

                  duration:
                      duration,

                  stops:
                      k === 2 ? 1 : 0,

                  price:
                      Math.round(price / 100) * 100

              });

          }

      }

  }

  return flights;
}


// ======================================================
// ALL FLIGHTS
// ======================================================

const FLIGHTS = generateFlights();


// ======================================================
// FORMAT DURATION
// ======================================================

function formatDuration(minutes) {

  const hours =
      Math.floor(minutes / 60);

  const mins =
      minutes % 60;

  if (mins === 0) {
      return `${hours}h`;
  }

  return `${hours}h ${mins}m`;
}


// ======================================================
// DISPLAY FLIGHTS
// ======================================================

function showFlights(flights) {

  const container =
      document.getElementById("flightList");

  if (!container) {
      return;
  }


  const resultCount =
      document.getElementById("resultCount");

  if (resultCount) {

      resultCount.textContent =
          flights.length + " flights found";
  }


  if (flights.length === 0) {

      container.innerHTML = `

          <div class="col-12">

              <div class="alert alert-warning">

                  <h5>No flights found</h5>

                  <p>
                      Try another route or remove
                      some filters.
                  </p>

              </div>

          </div>

      `;

      return;
  }


  container.innerHTML = flights.map(flight => {

      return `

      <div class="col-12">

          <div class="flight-card">

              <div class="row align-items-center g-3">


                  <!-- AIRLINE -->

                  <div class="col-md-3">

                      <div class="d-flex align-items-center gap-2">

                          <div class="airline-logo">
                              ✈️
                          </div>

                          <div>

                              <strong>
                                  ${flight.airline}
                              </strong>

                              <div class="small text-muted">

                                  ${flight.id}

                              </div>

                          </div>

                      </div>

                  </div>


                  <!-- ROUTE -->

                  <div class="col-md-5">

                      <div class="row align-items-center">


                          <div class="col-4">

                              <div class="flight-time">

                                  ${flight.dep}

                              </div>

                              <strong>

                                  ${flight.fromCode}

                              </strong>

                              <div class="small">

                                  ${flight.from}

                              </div>

                          </div>


                          <div class="col-4 text-center">

                              <small>

                                  ${formatDuration(
                                      flight.duration
                                  )}

                              </small>

                              <div class="duration-line">

                                  ✈

                              </div>

                              <small>

                                  ${
                                      flight.stops === 0
                                          ? "Non-stop"
                                          : "1 Stop"
                                  }

                              </small>

                          </div>


                          <div class="col-4 text-end">

                              <div class="flight-time">

                                  ${flight.arr}

                              </div>

                              <strong>

                                  ${flight.toCode}

                              </strong>

                              <div class="small">

                                  ${flight.to}

                              </div>

                          </div>


                      </div>

                  </div>


                  <!-- PRICE -->

                  <div class="col-md-2">

                      <div class="small text-muted">

                          Starting from

                      </div>

                      <div class="fs-5 fw-bold">

                          ₹${flight.price.toLocaleString("en-IN")}

                      </div>

                      <small>

                          per passenger

                      </small>

                  </div>


                  <!-- BOOK -->

                  <div class="col-md-2 text-md-end">

                      <button
                          class="btn btn-primary"
                          onclick="selectFlight('${flight.id}')">

                          Select

                      </button>

                  </div>


              </div>

          </div>

      </div>

      `;

  }).join("");

}


// ======================================================
// SELECT FLIGHT
// ======================================================

function selectFlight(flightId) {

  const flight =
      FLIGHTS.find(
          flight => flight.id === flightId
      );

  if (!flight) {

      alert("Flight not found.");

      return;
  }


  const state =
      getState();


  setState({

      flight: flight,

      passengerCount:
          Number(
              state.passengerCount || 1
          ),

      cabin:
          state.cabin || "Economy"

  });


  window.location.href =
      "seats.html";
}


// ======================================================
// AIRPORT DROPDOWN
// ======================================================

function setupAirports() {

  const list =
      document.getElementById("airports");

  if (!list) {
      return;
  }


  list.innerHTML =
      AIRPORTS.map(
          airport => {

              return `
                  <option value="${airport[0]}">
                      ${airport[1]}
                  </option>
              `;

          }
      ).join("");
}


// ======================================================
// PAGE LOAD
// ======================================================

document.addEventListener(
  "DOMContentLoaded",
  function () {


      // Airport list
      setupAirports();


      // Update airport codes
      const from =
          document.getElementById("from");

      const to =
          document.getElementById("to");


      if (from) {

          from.addEventListener(
              "input",
              updateAirportCodes
          );

      }


      if (to) {

          to.addEventListener(
              "input",
              updateAirportCodes
          );

      }


      // ==================================================
      // HOME SEARCH
      // ==================================================

      const searchForm =
          document.getElementById("searchForm");


      if (searchForm) {

          searchForm.addEventListener(
              "submit",
              function (event) {

                  event.preventDefault();


                  const fromValue =
                      from.value.trim();

                  const toValue =
                      to.value.trim();


                  const departure =
                      document.getElementById(
                          "departure"
                      ).value;


                  if (
                      !fromValue ||
                      !toValue ||
                      !departure
                  ) {

                      alert(
                          "Please enter From, To and Date."
                      );

                      return;
                  }


                  const fromAirport =
                      AIRPORTS.find(
                          airport =>
                              cityMatch(
                                  fromValue,
                                  airport[0],
                                  airport[1]
                              )
                      );


                  const toAirport =
                      AIRPORTS.find(
                          airport =>
                              cityMatch(
                                  toValue,
                                  airport[0],
                                  airport[1]
                              )
                      );


                  if (
                      !fromAirport ||
                      !toAirport
                  ) {

                      alert(
                          "Please select a valid airport."
                      );

                      return;
                  }


                  if (
                      fromAirport[1] ===
                      toAirport[1]
                  ) {

                      alert(
                          "From and To airports cannot be the same."
                      );

                      return;
                  }


                  const passengers =
                      Number(
                          document.getElementById(
                              "passengers"
                          ).value || 1
                      );


                  const cabin =
                      document.getElementById(
                          "cabin"
                      ).value;


                  setState({

                      from:
                          fromAirport[0],

                      fromCode:
                          fromAirport[1],

                      to:
                          toAirport[0],

                      toCode:
                          toAirport[1],

                      departure:
                          departure,

                      passengerCount:
                          passengers,

                      cabin:
                          cabin

                  });


                  window.location.href =
                      "flights.html";

              }
          );

      }


      // ==================================================
      // FLIGHT RESULT PAGE
      // ==================================================

      const flightList =
          document.getElementById(
              "flightList"
          );


      if (flightList) {


          const state =
              getState();


          const routeFlights =
              FLIGHTS.filter(
                  flight =>

                      flight.fromCode ===
                          state.fromCode &&

                      flight.toCode ===
                          state.toCode
              );


          const summary =
              document.getElementById(
                  "searchSummary"
              );


          if (summary) {

              summary.innerHTML = `

                  <strong>

                      ${state.from}
                      (${state.fromCode})

                      →

                      ${state.to}
                      (${state.toCode})

                  </strong>

                  <br>

                  <small>

                      ${state.departure}

                      •

                      ${state.passengerCount || 1}
                      Passenger(s)

                      •

                      ${state.cabin || "Economy"}

                  </small>

              `;

          }


          // ==================================================
          // PRICE FILTER
          // ==================================================

          const priceFilter =
              document.getElementById(
                  "priceFilter"
              );


          if (priceFilter) {

              const maxPrice =
                  Math.max(
                      ...routeFlights.map(
                          flight =>
                              flight.price
                      ),
                      10000
                  );


              priceFilter.max =
                  Math.ceil(
                      maxPrice / 100
                  ) * 100;


              priceFilter.value =
                  priceFilter.max;


              const priceValue =
                  document.getElementById(
                      "priceValue"
                  );


              if (priceValue) {

                  priceValue.textContent =
                      "₹" +
                      Number(
                          priceFilter.value
                      ).toLocaleString(
                          "en-IN"
                      );

              }

          }


          // ==================================================
          // AIRLINE FILTER
          // ==================================================

          const airlineFilter =
              document.getElementById(
                  "airlineFilter"
              );


          if (airlineFilter) {

              const airlines =
                  [
                      ...new Set(
                          routeFlights.map(
                              flight =>
                                  flight.airline
                          )
                      )
                  ];


              airlineFilter.innerHTML =
                  airlines.map(
                      airline => {

                          return `

                              <div class="form-check">

                                  <input
                                      class="form-check-input airline-check"
                                      type="checkbox"
                                      value="${airline}"
                                      checked
                                  >

                                  <label
                                      class="form-check-label">

                                      ${airline}

                                  </label>

                              </div>

                          `;

                      }
                  ).join("");

          }


          // ==================================================
          // FILTER FUNCTION
          // ==================================================

          function applyFilters() {


              let filtered =
                  [...routeFlights];


              // Price
              if (priceFilter) {

                  filtered =
                      filtered.filter(
                          flight =>
                              flight.price <=
                              Number(
                                  priceFilter.value
                              )
                      );

              }


              // Stops
              const stopsFilter =
                  document.getElementById(
                      "stopsFilter"
                  );


              if (
                  stopsFilter &&
                  stopsFilter.value !==
                      "all"
              ) {

                  filtered =
                      filtered.filter(
                          flight =>
                              String(
                                  flight.stops
                              ) ===
                              stopsFilter.value
                      );

              }


              // Airline
              const checkedAirlines =
                  [
                      ...document.querySelectorAll(
                          ".airline-check:checked"
                      )
                  ].map(
                      checkbox =>
                          checkbox.value
                  );


              if (checkedAirlines.length) {

                  filtered =
                      filtered.filter(
                          flight =>
                              checkedAirlines.includes(
                                  flight.airline
                              )
                      );

              }


              // Sort
              const sortSelect =
                  document.getElementById(
                      "sortSelect"
                  );


              if (sortSelect) {

                  if (
                      sortSelect.value ===
                      "price"
                  ) {

                      filtered.sort(
                          (a, b) =>
                              a.price -
                              b.price
                      );

                  }


                  if (
                      sortSelect.value ===
                      "duration"
                  ) {

                      filtered.sort(
                          (a, b) =>
                              a.duration -
                              b.duration
                      );

                  }


                  if (
                      sortSelect.value ===
                      "departure"
                  ) {

                      filtered.sort(
                          (a, b) =>
                              a.dep.localeCompare(
                                  b.dep
                              )
                      );

                  }

              }


              showFlights(
                  filtered
              );

          }


          // Price event
          if (priceFilter) {

              priceFilter.addEventListener(
                  "input",
                  function () {

                      const priceValue =
                          document.getElementById(
                              "priceValue"
                          );


                      if (priceValue) {

                          priceValue.textContent =
                              "₹" +
                              Number(
                                  this.value
                              ).toLocaleString(
                                  "en-IN"
                              );

                      }


                      applyFilters();

                  }
              );

          }


          // Other filters
          document
              .getElementById("stopsFilter")
              ?.addEventListener(
                  "change",
                  applyFilters
              );


          document
              .getElementById("sortSelect")
              ?.addEventListener(
                  "change",
                  applyFilters
              );


          document
              .getElementById("airlineFilter")
              ?.addEventListener(
                  "change",
                  applyFilters
              );


          // Show flights
          applyFilters();

      }

  }
);