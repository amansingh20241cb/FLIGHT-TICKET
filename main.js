
(function(){
  const KEY="flightbookState";
  const BOOKINGS="flightbookBookings";

  window.getState=function(){
    try{return JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){return {}}
  };
  window.setState=function(patch){
    const s=Object.assign(getState(),patch);
    localStorage.setItem(KEY,JSON.stringify(s));
    return s;
  };
  window.clearState=function(){localStorage.removeItem(KEY)};
  window.getBookings=function(){
    try{return JSON.parse(localStorage.getItem(BOOKINGS)||"[]")}catch(e){return []}
  };
  window.saveBooking=function(b){
    const list=getBookings(); list.unshift(b);
    localStorage.setItem(BOOKINGS,JSON.stringify(list));
  };
  window.money=function(n){return "₹"+Number(n||0).toLocaleString("en-IN")};
  window.escapeHTML=function(v){
    return String(v??"").replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#039;",'"':"&quot;"}[c]));
  };

  document.addEventListener("DOMContentLoaded",function(){
    const theme=document.getElementById("themeBtn");
    if(localStorage.getItem("flightbookTheme")==="dark"){
      document.body.classList.add("dark-mode");
      if(theme) theme.textContent="☀️";
    }
    if(theme) theme.addEventListener("click",function(){
      document.body.classList.toggle("dark-mode");
      const dark=document.body.classList.contains("dark-mode");
      localStorage.setItem("flightbookTheme",dark?"dark":"light");
      theme.textContent=dark?"☀️":"🌙";
    });

    const departure=document.getElementById("departure");
    if(departure && !departure.value){
      const d=new Date(); d.setDate(d.getDate()+1);
      departure.value=d.toISOString().slice(0,10);
      departure.min=new Date().toISOString().slice(0,10);
    }

    document.querySelectorAll(".trip-btn").forEach(btn=>{
      btn.addEventListener("click",()=>{
        document.querySelectorAll(".trip-btn").forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");
        const wrap=document.getElementById("returnWrap");
        if(wrap) wrap.style.display=btn.dataset.trip==="oneway"?"none":"block";
        setState({tripType:btn.dataset.trip});
      });
    });

    const swap=document.getElementById("swapBtn");
    if(swap) swap.addEventListener("click",()=>{
      const a=document.getElementById("from"),b=document.getElementById("to");
      [a.value,b.value]=[b.value,a.value];
      if(window.updateAirportCodes){updateAirportCodes()}
    });
  });
})();
