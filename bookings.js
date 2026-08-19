
document.addEventListener("DOMContentLoaded",function(){
  const box=document.getElementById("bookingsList");
  function render(){
    const list=getBookings();
    if(!list.length){box.innerHTML='<div class="empty-state"><h4>No bookings yet</h4><p>Your confirmed bookings will appear here.</p></div>';return}
    box.innerHTML=list.map(b=>{
      const f=b.flight;
      return `<div class="flight-card"><div class="row align-items-center g-3">
        <div class="col-md-2"><strong>${escapeHTML(b.pnr)}</strong><div class="small text-secondary">PNR</div></div>
        <div class="col-md-4"><strong>${escapeHTML(f.airline)} ${f.id}</strong><div>${escapeHTML(f.from)} → ${escapeHTML(f.to)}</div></div>
        <div class="col-md-2"><div>${escapeHTML(b.seat||"—")}</div><small>Seat</small></div>
        <div class="col-md-2"><strong>${money(b.total)}</strong><div class="small">${escapeHTML(b.paymentStatus||"")}</div></div>
        <div class="col-md-2 text-md-end"><button class="btn btn-outline-primary btn-sm" onclick="viewBooking('${b.pnr}')">View</button></div>
      </div></div>`;
    }).join("");
  }
  window.viewBooking=function(pnr){
    const b=getBookings().find(x=>x.pnr===pnr);
    if(b){setState(b);location.href="confirmation.html";}
  };
  document.getElementById("clearBookings").addEventListener("click",()=>{
    if(confirm("Clear all saved bookings?")){localStorage.removeItem("flightbookBookings");render();}
  });
  render();
});
