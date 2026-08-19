
document.addEventListener("DOMContentLoaded",function(){
  const s=getState(),f=s.flight;
  if(!f){location.href="index.html";return}
  const count=Number(s.passengerCount||1);
  document.getElementById("passengerFields").innerHTML=Array.from({length:count},(_,i)=>`
    <div class="row g-3 mb-3">
      <div class="col-md-2"><label>Passenger</label><input class="form-control" value="${i+1}" readonly></div>
      <div class="col-md-5"><label>Full Name</label><input class="form-control passenger-name" required minlength="2" placeholder="Passenger ${i+1} name"></div>
      <div class="col-md-5"><label>Age</label><input type="number" class="form-control passenger-age" min="1" max="120" required placeholder="Age"></div>
    </div>`).join("");
  document.getElementById("passengerSummary").innerHTML=`<h5>${escapeHTML(f.airline)} ${f.id}</h5><p>${f.from} → ${f.to}</p><hr><div class="d-flex justify-content-between"><span>Passengers</span><strong>${count}</strong></div><div class="d-flex justify-content-between"><span>Seat</span><strong>${s.seat||"—"}</strong></div><div class="d-flex justify-content-between mt-2"><span>Seat charge</span><strong>${money(s.seatCharge||0)}</strong></div>`;
  document.getElementById("passengerForm").addEventListener("submit",e=>{
    e.preventDefault();
    const names=[...document.querySelectorAll(".passenger-name")].map(x=>x.value.trim());
    const ages=[...document.querySelectorAll(".passenger-age")].map(x=>x.value);
    if(names.some(x=>!x)||ages.some(x=>!x)){alert("Please complete all passenger details.");return}
    setState({passengers:names.map((name,i)=>({name,age:ages[i]})),email:document.getElementById("email").value.trim(),phone:document.getElementById("phone").value.trim()});
    location.href="payment.html";
  });
});
