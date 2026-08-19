# FlightBook — Updated Version

This ZIP contains your existing **FlightBook** project with the requested UPI QR payment added to the final payment step.

## New UPI Payment Feature
- UPI ID: `8105837343@ybl`
- Select **UPI** on `payment.html`
- A QR code is generated automatically for the booking total.
- The QR contains a UPI payment intent using `8105837343@ybl`.
- Click **Pay & Confirm Booking** after completing the demo payment confirmation.
- The project then generates a PNR and opens the e-ticket.
- Booking is saved in browser localStorage and appears in **My Bookings**.

## Run
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open `index.html` with Live Server.
4. Search a route.
5. Select a flight.
6. Select a seat.
7. Enter passenger details.
8. On Payment, choose UPI.
9. Scan/view the generated QR.
10. Click Pay & Confirm Booking.
11. The e-ticket is generated.

## Important
This remains a frontend-only academic project. The QR code launches/encodes a UPI payment intent, but the website does not independently verify a real payment. Real payment verification requires a payment gateway and secure backend.
