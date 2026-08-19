
document.addEventListener("DOMContentLoaded",function(){
  const s=getState(),f=s.flight;
  if(!f||!s.pnr){location.href="index.html";return}
  const passenger=s.passengers?.[0]||{name:"Passenger",age:""};
  const date=s.departure?new Date(s.departure+"T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}):"—";
  document.getElementById("ticket").innerHTML=`
    <div class="ticket-head"><div class="d-flex justify-content-between align-items-start gap-3"><div><div class="small text-uppercase">FlightBook</div><h2 class="mb-0">E-Ticket</h2></div><div class="text-end"><div class="small">PNR</div><div class="pnr">${escapeHTML(s.pnr)}</div></div></div></div>
    <div class="ticket-body">
      <div class="alert alert-success">✓ ${escapeHTML(s.paymentStatus||"Booking Confirmed")}</div>
      <div class="row g-4">
        <div class="col-md-4"><div class="small text-secondary">Passenger</div><h5>${escapeHTML(passenger.name)}</h5><div>Age: ${escapeHTML(passenger.age)}</div></div>
        <div class="col-md-4"><div class="small text-secondary">Flight</div><h5>${escapeHTML(f.airline)} ${f.id}</h5><div>Seat: <strong>${escapeHTML(s.seat||"—")}</strong></div></div>
        <div class="col-md-4"><div class="small text-secondary">Travel Date</div><h5>${date}</h5><div>${escapeHTML(s.cabin||"Economy")}</div></div>
      </div><hr>
      <div class="row align-items-center">
        <div class="col-5"><div class="small text-secondary">${f.fromCode}</div><h3>${escapeHTML(f.from)}</h3><strong>${f.dep}</strong></div>
        <div class="col-2 text-center fs-2">✈️</div>
        <div class="col-5 text-end"><div class="small text-secondary">${f.toCode}</div><h3>${escapeHTML(f.to)}</h3><strong>${f.arr}</strong></div>
      </div><hr>
      <div class="row g-3">
        <div class="col-md-4"><div class="small text-secondary">Contact</div><div>${escapeHTML(s.email||"—")}<br>${escapeHTML(s.phone||"—")}</div></div>
        <div class="col-md-4"><div class="small text-secondary">Payment</div><div>${String(s.paymentMethod||"").toUpperCase()}</div></div>
        <div class="col-md-4 text-md-end"><div class="small text-secondary">Total Fare</div><div class="fs-4 fw-bold">${money(s.total)}</div></div>
      </div>
      <p class="small text-secondary mt-4 mb-0">This is a frontend academic demonstration. UPI QR creates a payment intent; actual payment verification requires a real payment gateway/backend.</p>
    </div>`;
});
