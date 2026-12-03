// Perhitungan waktu sholat (metode Kemenag RI: Subuh 20°, Isya 18°, Ashar Syafi'i, ihtiyat 2 menit; Dzuhur/Maghrib/Terbit disetel ke jadwal Bimas Islam Cimahi)
// Dipakai oleh layar TV; tidak butuh internet.
(function(g){
  const d2r=d=>d*Math.PI/180,r2d=r=>r*180/Math.PI;
  const sin=d=>Math.sin(d2r(d)),cos=d=>Math.cos(d2r(d)),tan=d=>Math.tan(d2r(d));
  const asin=x=>r2d(Math.asin(x)),acos=x=>r2d(Math.acos(x)),atan2=(y,x)=>r2d(Math.atan2(y,x)),acot=x=>r2d(Math.atan(1/x));
  const fix=(a,b)=>{a=a-b*Math.floor(a/b);return a<0?a+b:a};
  function julian(y,m,d){if(m<=2){y-=1;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
  function sun(jd){const D=jd-2451545,gq=fix(357.529+0.98560028*D,360),q=fix(280.459+0.98564736*D,360),L=fix(q+1.915*sin(gq)+0.020*sin(2*gq),360),e=23.439-0.00000036*D;
    const RA=fix(atan2(cos(e)*sin(L),cos(L))/15,24);return{decl:asin(sin(e)*sin(L)),eqt:q/15-RA}}
  // hasil: menit sejak 00:00 waktu lokal (boleh pecahan)
  g.hitungSholat=function(date,o){
    o=Object.assign({lat:-6.8722,lng:107.5425,tz:7,elev:750,fajr:20,isha:18,ihtiyat:2},o||{});
    const jd=julian(date.getFullYear(),date.getMonth()+1,date.getDate())-o.lng/(15*24);
    const mid=t=>fix(12-sun(jd+t).eqt,24);
    const ang=(a,t,ccw)=>{const de=sun(jd+t).decl,n=mid(t),T=acos((-sin(a)-sin(de)*sin(o.lat))/(cos(de)*cos(o.lat)))/15;return n+(ccw?-T:T)};
    const asr=(f,t)=>{const de=sun(jd+t).decl;return ang(-acot(f+tan(Math.abs(o.lat-de))),t)};
    const rise=0.833+0.0347*Math.sqrt(o.elev);
    let t={fajr:5,sunrise:6,dhuhr:12,asr:13,sunset:18,isha:18};
    for(let i=0;i<2;i++){const p={};for(const k in t)p[k]=t[k]/24;
      t={fajr:ang(o.fajr,p.fajr,true),sunrise:ang(rise,p.sunrise,true),dhuhr:mid(p.dhuhr),asr:asr(1,p.asr),sunset:ang(rise,p.sunset),isha:ang(o.isha,p.isha)}}
    const adj=h=>(h+o.tz-o.lng/15)*60,ih=o.ihtiyat;
    const r={subuh:adj(t.fajr)+ih,syuruq:adj(t.sunrise)-ih-2,dzuhur:adj(t.dhuhr)+ih+1,ashar:adj(t.asr)+ih,maghrib:adj(t.sunset)+ih+1,isya:adj(t.isha)+ih};
    for(const k in r)r[k]=Math.ceil(r[k]-1e-9); // dibulatkan ke menit berikutnya, seperti jadwal Kemenag
    r.imsak=r.subuh-10;return r};
})(typeof window!=='undefined'?window:globalThis);
