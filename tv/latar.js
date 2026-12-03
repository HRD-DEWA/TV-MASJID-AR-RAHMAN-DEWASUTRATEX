// Latar bergambar bertema islami untuk layar TV (gambar vektor buatan sendiri, tanpa internet).
// Adegan: Ka'bah, Masjid, Al-Qur'an, Lentera. Berganti otomatis dengan efek memudar.
(function(){
  const W=1600,H=900;
  function rnd(seed){return()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646}}
  function stars(n,seed,maxY){const r=rnd(seed);let s='';for(let i=0;i<n;i++){const x=r()*W,y=r()*maxY,z=r();s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(0.6+z*1.6).toFixed(1)}" fill="#fff" opacity="${(0.25+z*0.6).toFixed(2)}"/>`}return s}
  function moon(cx,cy,r,id){return `<mask id="${id}"><rect width="${W}" height="${H}" fill="#fff"/><circle cx="${cx+r*0.42}" cy="${cy-r*0.22}" r="${r*0.86}" fill="#000"/></mask><circle cx="${cx}" cy="${cy}" r="${r*2.2}" fill="#f3d27a" opacity=".06"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#f3d27a" mask="url(#${id})"/>`}
  function minaret(x,top,base,c,w){w=w||26;return `<g fill="${c}"><rect x="${x-w/2}" y="${top+40}" width="${w}" height="${base-top-40}"/><rect x="${x-w/2-7}" y="${top+90}" width="${w+14}" height="9"/><rect x="${x-w/2-7}" y="${top+170}" width="${w+14}" height="9"/><path d="M${x-w/2-2} ${top+42} Q${x} ${top-30} ${x+w/2+2} ${top+42}Z"/><rect x="${x-1.5}" y="${top-48}" width="3" height="24"/></g>`}
  function onion(cx,base,r,c){return `<path d="M${cx-r} ${base} C${cx-r} ${base-r*0.9} ${cx-r*0.35} ${base-r*1.25} ${cx} ${base-r*1.75} C${cx+r*0.35} ${base-r*1.25} ${cx+r} ${base-r*0.9} ${cx+r} ${base}Z" fill="${c}"/><rect x="${cx-2}" y="${base-r*1.75-30}" width="4" height="30" fill="${c}"/>`}

  // 1. Ka'bah di Masjidil Haram, malam hari
  function kabah(){const r=rnd(7);let back='',front='';
    for(let k=0;k<5;k++){const rx=360+k*70,ry=70+k*16,n=70+k*22;for(let i=0;i<n;i++){const a=i/n*Math.PI*2+r()*0.05,x=800+Math.cos(a)*rx,y=735+Math.sin(a)*ry,c=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2+r()*1.4).toFixed(1)}" fill="#fff" opacity="${(0.25+r()*0.35).toFixed(2)}"/>`;if(Math.sin(a)<0)back+=c;else front+=c}}
    let arc='';for(let i=0;i<24;i++){const x=i*70-10;arc+=`<path d="M${x} 700 V615 A28 28 0 0 1 ${x+56} 615 V700Z" fill="#f3d27a" opacity=".22"/><circle cx="${x+28}" cy="560" r="20" fill="#14224a"/>`}
    return `<defs><linearGradient id="ka" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050d24"/><stop offset=".55" stop-color="#1a2c5e"/><stop offset="1" stop-color="#5a4566"/></linearGradient>
      <linearGradient id="kf" x1="0" x2="1"><stop offset="0" stop-color="#18181e"/><stop offset="1" stop-color="#08080b"/></linearGradient>
      <radialGradient id="kc" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#e9e2d0" stop-opacity=".45"/><stop offset="1" stop-color="#e9e2d0" stop-opacity="0"/></radialGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#ka)"/>${stars(110,3,520)}${moon(1380,140,46,'mk')}
      ${minaret(150,250,700,'#14224a',30)}${minaret(1450,250,700,'#14224a',30)}${minaret(420,330,700,'#162650',22)}${minaret(1180,330,700,'#162650',22)}
      <rect x="0" y="560" width="${W}" height="140" fill="#14224a"/>${arc}
      <rect x="0" y="700" width="${W}" height="400" fill="#2a2a36"/><ellipse cx="800" cy="770" rx="820" ry="190" fill="url(#kc)"/>
      ${back}
      <polygon points="650,388 905,410 905,772 650,748" fill="url(#kf)"/><polygon points="905,410 1045,384 1045,742 905,772" fill="#1d1d24"/>
      <polygon points="650,448 905,472 905,502 650,478" fill="#c9a24a"/><polygon points="905,472 1045,444 1045,474 905,502" fill="#a8842f"/>
      <path d="M660 463 L895 486 M915 486 L1035 460" stroke="#6e5418" stroke-width="3" stroke-dasharray="10 6"/>
      <polygon points="818,560 872,565 872,702 818,698" fill="#c9a24a"/><polygon points="826,572 864,576 864,692 826,689" fill="none" stroke="#7a5f1c" stroke-width="3"/>
      <polygon points="650,748 905,772 905,786 650,762" fill="#cfc8b6"/><polygon points="905,772 1045,742 1045,756 905,786" fill="#b6ae9c"/>
      ${front}`}

  // 2. Masjid berkubah saat senja
  function masjid(){const c='#071433';let win='';for(let i=0;i<13;i++){const x=300+i*80;win+=`<path d="M${x} 760 V700 A18 18 0 0 1 ${x+36} 700 V760Z" fill="#f6c96b" opacity=".75"/>`}
    return `<defs><linearGradient id="ma" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#061026"/><stop offset=".5" stop-color="#16346e"/><stop offset=".82" stop-color="#7a5a6a"/><stop offset="1" stop-color="#d79a52"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#ma)"/>${stars(90,11,420)}${moon(1260,170,52,'mm')}
      ${minaret(250,150,900,c,34)}${minaret(1350,150,900,c,34)}
      ${onion(800,560,190,c)}${onion(520,610,95,c)}${onion(1080,610,95,c)}
      <rect x="560" y="545" width="480" height="30" fill="${c}"/><rect x="300" y="600" width="1000" height="300" fill="${c}"/>
      <rect x="420" y="595" width="200" height="20" fill="${c}"/><rect x="980" y="595" width="200" height="20" fill="${c}"/>
      ${win}<path d="M760 900 V800 A40 40 0 0 1 840 800 V900Z" fill="#f6c96b" opacity=".85"/>
      <rect x="0" y="860" width="${W}" height="40" fill="#040b1e"/>`}

  // 3. Mushaf Al-Qur'an terbuka di atas rehal
  function quran(){let lines='';for(let i=0;i<9;i++){const y=575+i*15;lines+=`<path d="M590 ${y+8} C650 ${y-6} 720 ${y-4} 780 ${y+14}" stroke="#a8956a" stroke-width="3.2" fill="none" opacity=".75"/><path d="M820 ${y+14} C880 ${y-4} 950 ${y-6} 1010 ${y+8}" stroke="#a8956a" stroke-width="3.2" fill="none" opacity=".75"/>`}
    let rays='';for(let i=0;i<11;i++){const a=-Math.PI/2+(i-5)*0.2;rays+=`<polygon points="800,620 ${(800+Math.cos(a-0.05)*900).toFixed(0)},${(620+Math.sin(a-0.05)*900).toFixed(0)} ${(800+Math.cos(a+0.05)*900).toFixed(0)},${(620+Math.sin(a+0.05)*900).toFixed(0)}" fill="#f3d27a" opacity=".05"/>`}
    return `<defs><radialGradient id="qa" cx=".5" cy=".68" r=".75"><stop offset="0" stop-color="#4a3814"/><stop offset=".45" stop-color="#1b2446"/><stop offset="1" stop-color="#0a142c"/></radialGradient>
      <radialGradient id="qg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f7dc8f" stop-opacity=".55"/><stop offset="1" stop-color="#f7dc8f" stop-opacity="0"/></radialGradient>
      <linearGradient id="qp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf4df"/><stop offset="1" stop-color="#e6d8b2"/></linearGradient></defs>
      <rect width="${W}" height="${H+300}" fill="url(#qa)"/>${rays}${stars(50,21,300)}
      <ellipse cx="800" cy="640" rx="420" ry="230" fill="url(#qg)"/>
      <polygon points="560,1060 615,1060 1010,690 960,690" fill="#6e4524"/><polygon points="985,1060 1040,1060 640,690 590,690" fill="#8a5a2e"/>
      <path d="M800 560 C720 515 610 515 545 535 L545 742 C610 722 720 722 800 768Z" fill="#0f5a4a"/><path d="M800 560 C880 515 990 515 1055 535 L1055 742 C990 722 880 722 800 768Z" fill="#0f5a4a"/>
      <path d="M800 570 C722 527 620 528 560 545 L560 728 C620 712 722 712 800 755Z" fill="url(#qp)"/><path d="M800 570 C878 527 980 528 1040 545 L1040 728 C980 712 878 712 800 755Z" fill="url(#qp)"/>
      <rect x="575" y="550" width="210" height="160" fill="none" stroke="#c9a24a" stroke-width="2" opacity=".5" transform="skewY(4) translate(0 -40)"/>
      ${lines}<path d="M800 570 V755" stroke="#b49a5c" stroke-width="3"/>
      <path d="M800 755 L790 830 L800 815 L810 830Z" fill="#b3261e" opacity=".9"/>`}

  // 4. Lentera bergantung dan siluet masjid
  function lentera(){const c='#0a1636';const L=(x,h,s)=>`<g><line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="#c9a24a" stroke-width="${2*s}" opacity=".7"/><circle cx="${x}" cy="${h+70*s}" r="${120*s}" fill="url(#lg)"/>
      <path d="M${x-30*s} ${h+20*s} L${x} ${h} L${x+30*s} ${h+20*s}Z" fill="#c9a24a"/><path d="M${x-36*s} ${h+24*s} H${x+36*s} L${x+28*s} ${h+120*s} H${x-28*s}Z" fill="#f7d77e" opacity=".95"/>
      <path d="M${x-36*s} ${h+24*s} H${x+36*s} L${x+28*s} ${h+120*s} H${x-28*s}Z" fill="none" stroke="#8a6a22" stroke-width="${4*s}"/><path d="M${x} ${h+24*s} V${h+120*s} M${x-32*s} ${h+70*s} H${x+32*s}" stroke="#8a6a22" stroke-width="${3*s}"/>
      <path d="M${x-28*s} ${h+120*s} H${x+28*s} L${x} ${h+150*s}Z" fill="#c9a24a"/></g>`;
    let dome='';for(let i=0;i<9;i++){const x=90+i*180;dome+=onion(x,800,40+(i%3)*14,c)}
    return `<defs><linearGradient id="la" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070f28"/><stop offset=".7" stop-color="#1c2f66"/><stop offset="1" stop-color="#3b3a6a"/></linearGradient>
      <radialGradient id="lg"><stop offset="0" stop-color="#ffd978" stop-opacity=".45"/><stop offset="1" stop-color="#ffd978" stop-opacity="0"/></radialGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#la)"/>${stars(120,31,650)}${moon(800,150,40,'ml')}
      ${L(110,160,1.1)}${L(300,60,0.8)}${L(1300,90,0.85)}${L(1490,190,1.1)}${L(620,30,0.6)}${L(990,40,0.6)}
      ${minaret(470,520,900,c,24)}${minaret(1130,520,900,c,24)}${dome}<rect x="0" y="798" width="${W}" height="102" fill="${c}"/>`}


  // 5. Menara putih bertingkat saat senja keemasan (gaya Masjid Nabawi)
  function nabawi(){const tower=(x,top,w,sc)=>{const c='#f2eadb',d='#d9cbb2',L='#ffe9a8';let g='';
      g+=`<rect x="${x-w*0.62}" y="${top+330*sc}" width="${w*1.24}" height="${900-top-330*sc}" fill="${c}"/><rect x="${x}" y="${top+330*sc}" width="${w*0.62}" height="${900-top-330*sc}" fill="${d}"/>`;
      g+=`<rect x="${x-w/2}" y="${top+150*sc}" width="${w}" height="${180*sc}" fill="${c}"/><rect x="${x}" y="${top+150*sc}" width="${w/2}" height="${180*sc}" fill="${d}"/>`;
      g+=`<rect x="${x-w*0.72}" y="${top+140*sc}" width="${w*1.44}" height="${14*sc}" fill="${c}"/><rect x="${x-w*0.8}" y="${top+322*sc}" width="${w*1.6}" height="${14*sc}" fill="${c}"/>`;
      g+=`<rect x="${x-w*0.38}" y="${top+60*sc}" width="${w*0.76}" height="${82*sc}" fill="${c}"/><rect x="${x}" y="${top+60*sc}" width="${w*0.38}" height="${82*sc}" fill="${d}"/><rect x="${x-w*0.52}" y="${top+52*sc}" width="${w*1.04}" height="${10*sc}" fill="${c}"/>`;
      g+=`<path d="M${x-w*0.34} ${top+54*sc} L${x} ${top-30*sc} L${x+w*0.34} ${top+54*sc}Z" fill="${c}"/><path d="M${x} ${top-30*sc} L${x+w*0.34} ${top+54*sc} H${x}Z" fill="${d}"/><rect x="${x-1.5}" y="${top-75*sc}" width="3" height="${48*sc}" fill="#b8963e"/><circle cx="${x}" cy="${top-78*sc}" r="${5*sc}" fill="#b8963e"/>`;
      for(let k=0;k<3;k++)g+=`<path d="M${x-w*0.3+k*w*0.22} ${top+300*sc} V${top+190*sc} a${w*0.07} ${w*0.07} 0 0 1 ${w*0.14} 0 V${top+300*sc}Z" fill="${L}" opacity=".9"/>`;
      g+=`<path d="M${x-w*0.2} ${top+130*sc} V${top+80*sc} a${w*0.1} ${w*0.1} 0 0 1 ${w*0.2} 0 V${top+130*sc}Z" fill="${L}"/>`;return g};
    const dome=(cx,b,r)=>`<path d="M${cx-r} ${b} A${r} ${r*0.85} 0 0 1 ${cx+r} ${b}Z" fill="#efe6d6"/><path d="M${cx} ${b-r*0.85} A${r} ${r*0.85} 0 0 1 ${cx+r} ${b} H${cx}Z" fill="#dacdb6"/><rect x="${cx-2}" y="${b-r*0.85-26}" width="4" height="26" fill="#b8963e"/>`;
    const palm=(x,b,h)=>{let f='';for(let a=-150;a<=-30;a+=24){const r=a*Math.PI/180;f+=`<path d="M${x} ${b-h} Q${x+Math.cos(r)*60} ${b-h+Math.sin(r)*40-10} ${x+Math.cos(r)*110} ${b-h+Math.sin(r)*20+50}" stroke="#2b2a1c" stroke-width="9" fill="none" stroke-linecap="round"/>`}return `<path d="M${x-5} ${b} Q${x+10} ${b-h/2} ${x} ${b-h}" stroke="#3b3322" stroke-width="10" fill="none"/>${f}`};
    let arch='';for(let i=0;i<16;i++){const x=40+i*100;arch+=`<path d="M${x} 860 V790 a30 30 0 0 1 60 0 V860Z" fill="#ffe2a0" opacity=".55"/>`}
    return `<defs><linearGradient id="na" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f5b86"/><stop offset=".45" stop-color="#c79a74"/><stop offset=".8" stop-color="#efc58a"/><stop offset="1" stop-color="#f6dcb0"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#na)"/><circle cx="1180" cy="560" r="160" fill="#fff3d0" opacity=".25"/>
      ${tower(330,130,120,1.25)}${tower(560,250,90,0.95)}${dome(900,720,150)}${dome(1220,740,110)}${dome(1450,750,90)}
      <rect x="0" y="720" width="${W}" height="180" fill="#ece2d0"/><rect x="0" y="720" width="${W}" height="14" fill="#d9cbb2"/>${arch}
      ${palm(760,860,170)}${palm(1340,870,150)}`}

  // 6. Ka'bah dan menara jam saat senja dengan bulan purnama
  function kabahSenja(){const r=rnd(5);let lamp='';for(let i=0;i<40;i++){lamp+=`<circle cx="${(r()*W).toFixed(0)}" cy="${(600+r()*90).toFixed(0)}" r="${(2+r()*2).toFixed(1)}" fill="#ffd98a" opacity="${(0.4+r()*0.5).toFixed(2)}"/>`}
    return `<defs><linearGradient id="ks" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1440"/><stop offset=".45" stop-color="#7a3a4e"/><stop offset=".75" stop-color="#e0844a"/><stop offset="1" stop-color="#f3b866"/></linearGradient>
      <radialGradient id="km"><stop offset="0" stop-color="#ffd7a1"/><stop offset=".7" stop-color="#f0a960"/><stop offset="1" stop-color="#f0a960" stop-opacity="0"/></radialGradient>
      <linearGradient id="kl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7d8c0" stop-opacity=".55"/><stop offset="1" stop-color="#2a1c24"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#ks)"/>${stars(40,9,250)}<circle cx="1240" cy="230" r="120" fill="url(#km)"/><circle cx="1240" cy="230" r="78" fill="#ffd6a0"/>
      <g fill="#20142a"><rect x="740" y="210" width="120" height="420"/><rect x="760" y="120" width="80" height="100"/><path d="M770 120 L800 20 L830 120Z"/><rect x="798" y="-10" width="4" height="34"/><rect x="560" y="420" width="480" height="210"/><rect x="420" y="500" width="160" height="130"/><rect x="1020" y="480" width="190" height="150"/></g>
      <circle cx="800" cy="168" r="34" fill="#f3e3b5"/><circle cx="800" cy="168" r="34" fill="none" stroke="#c9a24a" stroke-width="5"/><path d="M800 168 V146 M800 168 L815 176" stroke="#3a2a10" stroke-width="4" stroke-linecap="round"/>
      <rect x="0" y="600" width="${W}" height="110" fill="#2b1d2e"/>${lamp}<rect x="0" y="700" width="${W}" height="200" fill="url(#kl)"/>
      <polygon points="690,520 880,536 880,800 690,782" fill="#0c0b0f"/><polygon points="880,536 985,516 985,775 880,800" fill="#18161c"/>
      <polygon points="690,566 880,584 880,606 690,588" fill="#d0a74c"/><polygon points="880,584 985,562 985,584 880,606" fill="#a8842f"/>
      <polygon points="822,655 862,659 862,760 822,757" fill="#d0a74c"/><polygon points="690,782 880,800 880,810 690,792" fill="#e9dcc4"/>`}

  // 7. Gurun pasir saat matahari terbenam
  function gurun(){return `<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23305e"/><stop offset=".5" stop-color="#b8675a"/><stop offset=".78" stop-color="#f0a65b"/><stop offset="1" stop-color="#f6cf8a"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#ga)"/>${stars(30,17,200)}${moon(1300,140,36,'mg')}<circle cx="560" cy="610" r="90" fill="#ffe3a6" opacity=".9"/><circle cx="560" cy="610" r="170" fill="#ffe3a6" opacity=".15"/>
      <path d="M0 640 Q300 560 620 640 T1250 610 T1600 630 V900 H0Z" fill="#c98448"/>
      <path d="M0 720 Q380 620 820 715 T1600 690 V900 H0Z" fill="#a9652f"/><path d="M820 715 Q1100 660 1600 690 V900 H820Z" fill="#8c4f25" opacity=".55"/>
      <path d="M0 820 Q500 740 1000 820 T1600 800 V900 H0Z" fill="#7a421d"/>
      <g fill="#3a2010">${[1040,1080,1120].map((x,i)=>`<ellipse cx="${x}" cy="${650-i*4}" rx="16" ry="9"/><rect x="${x-12}" y="${652-i*4}" width="3" height="16"/><rect x="${x+9}" y="${652-i*4}" width="3" height="16"/><path d="M${x+12} ${646-i*4} q10 -14 14 -16 v8 z"/>`).join('')}</g>`}

  const UP={kabah:-110,quran:-150};const SC=[kabah,masjid,nabawi,quran,kabahSenja,lentera,gurun];
  // detik: lama tiap latar. Foto dari folder latar/1.jpg, 2.jpg, ... dicari otomatis.
  // Mengembalikan pengendali: setOpsi(detik,bawaan) dan setFoto([{id,url}]) untuk wallpaper dari Firebase.
  window.pasangLatar=function(el,detik,o){o=o||{};
    el.innerHTML=SC.map(f=>`<div class="sc"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" width="100%" height="100%" aria-hidden="true"><g transform="translate(0 ${UP[f.name]||0})">${f()}</g></svg></div>`).join('');
    const vek=[...el.querySelectorAll('.sc')],folder=[],fb=new Map();let opt={detik:detik,bawaan:o.gambarBawaan!==false},cur=null;
    const list=()=>{const f=[...folder,...fb.values()].map(x=>x.d||x);return (opt.bawaan||!f.length?vek:[]).concat(f)};
    const show=()=>{const L=list();if(!L.length)return;const n=Math.floor(Date.now()/(opt.detik*1000))%L.length;if(L[n]===cur&&cur.classList.contains('on'))return;
      el.querySelectorAll('.sc.on').forEach(x=>x.classList.remove('on'));cur=L[n];cur.classList.add('on')};
    const mk=url=>{const d=document.createElement('div');d.className='sc foto';d.style.backgroundImage=`url("${String(url).replace(/"/g,'%22')}")`;el.appendChild(d);return d};
    const coba=src=>new Promise(ok=>{const im=new Image();im.onload=()=>ok(true);im.onerror=()=>ok(false);im.src=src});
    (async()=>{for(const f of o.foto||[])if(await coba(f))folder.push(mk(f));
      for(let k=1;k<=40;k++){let hit=false;for(const ext of['jpg','jpeg','png','webp']){const f='latar/'+k+'.'+ext;if(await coba(f)){folder.push(mk(f));hit=true;break}}if(!hit)break}show()})();
    show();setInterval(show,15000);
    return{setOpsi(d,b){opt={detik:Math.max(60,+d||300),bawaan:b!==false};show()},
      setFoto(arr){const ids=new Set(arr.map(x=>x.id));for(const[id,x]of fb)if(!ids.has(id)){if(x.d===cur)cur=null;x.d.remove();try{URL.revokeObjectURL(x.url)}catch(e){}fb.delete(id)}
        for(const x of arr)if(!fb.has(x.id))fb.set(x.id,{d:mk(x.url),url:x.url});show()}}};
})();
