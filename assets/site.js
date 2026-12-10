{
const days=[null,[510,1080],[510,1080],[510,1080],[510,1080],[510,1080],[510,750]];
const names=["일요일","월요일","화요일","수요일","목요일","금요일","토요일"];
const HOL=["2026-12-25", "2027-01-01", "2027-02-06", "2027-02-07", "2027-02-08", "2027-02-09", "2027-03-01", "2027-05-05", "2027-05-13", "2027-06-06", "2027-08-15", "2027-08-16", "2027-09-14", "2027-09-15", "2027-09-16", "2027-10-03", "2027-10-04", "2027-10-09", "2027-10-11", "2027-12-25", "2027-12-27"];
const fmt=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const ymd=t=>t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0");
const isHol=t=>HOL.includes(ymd(t))||(t.getMonth()===11&&t.getDate()===25);
const hoursOn=t=>{const w=t.getDay(),h=days[w];if(!h||isHol(t))return null;
  if(w===6){const n=Math.ceil(t.getDate()/7);if(n===2||n===4)return null}
  return h};
const now=new Date(),d=now.getDay(),mins=now.getHours()*60+now.getMinutes(),h=hoursOn(now);
document.querySelectorAll(".hrs tr").forEach(r=>{if(+r.dataset.d===d)r.classList.add("now")});
const next=()=>{for(let k=1;k<=21;k++){const t=new Date(now.getFullYear(),now.getMonth(),now.getDate()+k),x=hoursOn(t);if(x)return (k===1?"내일":(t.getMonth()+1)+"월 "+t.getDate()+"일 "+names[t.getDay()])+" "+fmt(x[0])+"에 문을 엽니다."}return""};
const why=()=>isHol(now)?"오늘은 공휴일 휴무입니다. ":(d===6&&!h?"오늘은 둘째·넷째 토요일 휴무입니다. ":"");
document.querySelectorAll("[data-today]").forEach(box=>{
const st=box.querySelector("[data-state]"),sub=box.querySelector("[data-sub]");
if(h&&mins>=h[0]&&mins<h[1]){box.classList.add("open");st.textContent="지금 영업 중";sub.textContent="오늘 "+fmt(h[1])+"까지 문을 엽니다."}
else if(h&&mins<h[0]){st.textContent="곧 문을 엽니다";sub.textContent="오늘 "+fmt(h[0])+"에 문을 엽니다."}
else{st.textContent=h||d===0?"지금은 영업시간이 아닙니다":"오늘은 쉬는 날입니다";sub.textContent=why()+next()}
});
}
