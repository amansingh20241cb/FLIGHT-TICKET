
document.addEventListener("DOMContentLoaded",function(){
  const s=getState(), f=s.flight;
  if(!f){location.href="index.html";return}
  document.getElementById("seatFlightInfo").innerHTML=`<div class="summary-bar mb-4"><strong>${escapeHTML(f.airline)} ${f.id}</strong> • ${f.from} (${f.fromCode}) → ${f.to} (${f.toCode}) • ${s.departure||""}</div>`;
  const map=document.getElementById("seatMap");
  const occupied=new Set(["1B","2C","4A","5F","8D","10B","12E","15C"]);
  const premium=new Set(["1A","1F","2A","2F","3A","3F"]);
  let selected=null;

  for(let r=1;r<=18;r++){
    const row=document.createElement("div"); row.className="seat-row";
    const num=document.createElement("div"); num.className="row-number"; num.textContent=r; row.appendChild(num);
    ["A","B","C","D","E","F"].forEach(letter=>{
      const code=r+letter, btn=document.createElement("button");
      btn.type="button"; btn.className="seat "+(occupied.has(code)?"occupied":premium.has(code)?"premium":"available");
      btn.textContent=letter; btn.title=code;
      if(!occupied.has(code))btn.addEventListener("click",()=>{
        document.querySelectorAll(".seat.selected").forEach(x=>x.classList.remove("selected"));
        btn.classList.add("selected"); selected=code;
        const charge=premium.has(code)?799:199;
        document.getElementById("seatSummary").innerHTML=`<strong>Seat ${code}</strong><br><span class="text-secondary">${premium.has(code)?"Premium seat":"Standard seat"}</span>`;
        document.getElementById("seatPrice").textContent=money(charge);
        document.getElementById("continueSeat").disabled=false;
      });
      row.appendChild(btn);
    });
    map.appendChild(row);
  }

  document.getElementById("continueSeat").addEventListener("click",()=>{
    if(!selected)return;
    const charge=premium.has(selected)?799:199;
    setState({seat:selected,seatCharge:charge});
    location.href="passenger.html";
  });
});
