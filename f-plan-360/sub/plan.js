(function(){
  const PLAN='ds', HOME='../index.html', HOME_M='../mobile.html', LOGO='logo_white.png';
  // 상세페이지 → 워크스루의 어느 공간에서 들어왔는지 (돌아갈 공간)
  const ROOM={business:[2,'About'],reference:[2,'About'],shop:[3,'Service'],store:[3,'Service'],tech:[4,'Technology'],news:[6,'Newsroom'],team:[5,'Team'],contact:[7,'Contact'],coffeechat:[5,'Team']};
  const ORDER=[['business','About','business.html'],['shop','Service','shop.html'],['tech','Technology','tech.html'],['store','Store','store.html'],['team','Team','team.html'],['news','Newsroom','news.html']];
  const page=()=>document.body.dataset.page||'';
  const home=()=>(HOME_M&&matchMedia('(max-width:500px),(max-width:860px) and (min-height:500px)').matches)?HOME_M:HOME;
  const put=html=>document.currentScript.insertAdjacentHTML('beforebegin',html);
  const on=c=>c?' class="on" aria-current="page"':'';
  const onp=c=>c?' class="on" aria-current="true"':'';
  const ARROW_L='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  const ARROW_R='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  // 헤더: A안 모양 GNB (Main / About / Service / Team / Newsroom / Contact, KR | EN)
  VISIT.header=function(){
    const p=page(), shop=['shop','tech','store'].includes(p);
    put(`<header class="hdr" id="hdr">
  <div class="wrap">
    <a href="${home()}" class="logo" aria-label="VISIT 홈"><img src="img/${LOGO}" alt="VISIT"><img class="lg-b" src="../visit-logo-black.png" alt=""></a>
    <nav class="gnb" aria-label="주 메뉴">
      <a href="${home()}">Main</a>
      <a href="business.html"${on(p==='business'||p==='reference')}>About</a>
      <div class="dd${shop?' auto':''}">
        <a href="shop.html"${onp(shop)} aria-haspopup="true">Service</a>
        <div class="dd-menu">
          <a href="shop.html"${on(p==='shop')}>RoundPic</a>
          <a href="tech.html"${on(p==='tech')}>Technology</a>
          <a href="store.html"${on(p==='store')}>Store</a>
        </div>
      </div>
      <a href="team.html"${p==='coffeechat'?onp(1):on(p==='team')}>Team</a>
      <a href="news.html"${on(p==='news')}>Newsroom</a>
      <a href="${home()}#7"${onp(p==='contact')}>Contact</a>
    </nav>
    <div class="hright"><div class="lang"><b aria-current="true">KR</b><i aria-hidden="true">|</i><span>EN</span></div></div>
    <button class="burger" id="burger" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mnav"><span></span></button>
  </div>
</header>
<nav class="mnav" id="mnav" aria-label="모바일 메뉴">
  <a href="${home()}">Main</a>
  <a href="business.html"${on(p==='business'||p==='reference')}>About</a>
  <div class="mgrp"><a href="shop.html"${onp(shop)}>Service</a><div class="msub"><a href="shop.html"${on(p==='shop')}>RoundPic</a><a href="tech.html"${on(p==='tech')}>Technology</a><a href="store.html"${on(p==='store')}>Store</a></div></div>
  <a href="team.html"${p==='coffeechat'?onp(1):on(p==='team')}>Team</a>
  <a href="news.html"${on(p==='news')}>Newsroom</a>
  <a href="${home()}#7"${onp(p==='contact')}>Contact</a>
  <div class="lang"><b aria-current="true">KR</b><i aria-hidden="true">|</i><span>EN</span></div>
</nav>`);
    if(shop){const dd=document.querySelector('.hdr .gnb .dd.auto');if(dd){const sc=()=>{if(scrollY>40)off();},off=()=>{dd.classList.remove('auto');removeEventListener('scroll',sc);};addEventListener('scroll',sc,{passive:true});dd.addEventListener('mouseleave',off);}}
  };

  const idx=()=>{const k=page()==='reference'?'business':page();return ORDER.findIndex(o=>o[0]===k);};
  const pad=n=>String(n).padStart(2,'0');
  // 헤더 메뉴와 같은 묶음: [이름, 주소, 속한 페이지]
  const GNB=[['About','business.html',['business','reference']],['Service','shop.html',['shop','tech','store']],['Team','team.html',['team']],['Newsroom','news.html',['news']]];
  const SUBS=[['shop','RoundPic','shop.html'],['tech','Technology','tech.html'],['store','Store','store.html']];
  const gof=k=>GNB.findIndex(g=>g[2].includes(k)), gi=()=>gof(page()), gno=k=>gof(ORDER[k][0])+2, GN=GNB.length+2;
  const prevNext=()=>{const i=idx(),n=ORDER.length;return i<0?[null,ORDER[0]]:[i>0?ORDER[i-1]:null,ORDER[(i+1)%n]];};

  function bar(label){
    const i=idx(),[pv,nx]=prevNext();
    document.body.insertAdjacentHTML('beforeend',`<nav class="pbar" aria-label="${label}">
  <div class="cnt" aria-label="현재 페이지"><b>${i<0?'–':pad(gi()+2)}</b><span>/ ${pad(GN)}</span></div>
  ${PLAN==='d'?'<span class="t">전시 안내도</span>':''}
  <div class="tabs">${ORDER.map((o,k)=>`<a href="${o[2]}"${on(k===i)}${k===i?' aria-current="page"':''} aria-label="${o[1]}"><b>${pad(gno(k))}</b><span>${o[1]}</span></a>`).join('')}</div>
  <div class="arr"><a href="${pv?pv[2]:home()}" aria-label="이전: ${pv?pv[1]:'Main'}">${ARROW_L}</a><a class="next" href="${nx[2]}" aria-label="다음: ${nx[1]}">${ARROW_R}</a></div>
</nav>`);
  }

  function decor(){
    if(page()==='privacy'||page()==='contact'||page()==='coffeechat')return; // 문서·문의·커피챗 화면: 히어로 장식·페이지 이동 없이
    const i=idx(),[pv,nx]=prevNext();
    // 아래 이전 / 다음
    const ftr=document.querySelector('.ftr');
    if(ftr)ftr.insertAdjacentHTML('beforebegin',`<nav class="pnext" aria-label="이전 다음 페이지"><div class="wrap"><div class="cnt"><b>${i<0?'–':pad(gi()+2)}</b><span>/ ${pad(GN)}</span></div><div class="to"><a href="${pv?pv[2]:home()}" aria-label="이전: ${pv?pv[1]:'Main'}">${ARROW_L}</a><span>${nx[1]}</span><a class="next" href="${nx[2]}" aria-label="다음: ${nx[1]}">${ARROW_R}</a></div></div></nav>`);
    const hero=document.querySelector('.phero'); if(!hero)return;
    if(i>=0)hero.insertAdjacentHTML('beforeend',`<span class="pno" aria-hidden="true">${pad(gi()+2)}</span>`);
    // 히어로 안의 제품 이미지는 히어로 아래 구역으로 내려서 방·문 표지와 겹치지 않게
    const shot=hero.querySelector('.shot,.shero');
    // 제품 사진(.media)은 혼자 띄우지 않고 바로 다음 구역의 소개 문단 옆에 둔다. 영상·배너는 히어로 아래 한 구역으로.
    const nh=shot&&shot.matches('.media')&&hero.nextElementSibling&&hero.nextElementSibling.querySelector('.sec-head');
    if(nh&&PLAN==='ds'){shot.classList.add('pin');nh.after(shot);}
    else if(nh){const sp=document.createElement('div');sp.className='split pintro';nh.before(sp);sp.appendChild(nh);sp.appendChild(shot);}
    else if(shot){const sc=document.createElement('section');sc.className='pshot';const w=document.createElement('div');w.className='wrap';w.appendChild(shot);sc.appendChild(w);hero.after(sc);}
    // 돌아가기: 들어온 공간으로
    const room=ROOM[page()];
    const wrap=hero.querySelector('.wrap');
    // 다음 공간으로 가는 문 표지
    hero.insertAdjacentHTML('beforeend',`<a class="pdoor" href="${nx[2]}" aria-label="다음 페이지 ${nx[1]}(으)로 이동"><b>${pad(gno(i<0?0:(i+1)%ORDER.length))}</b><span>${nx[1]}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></a>`);
    const door=hero.querySelector('.pdoor');
    // 와이어프레임 공간: 워크스루와 같은 방 안에 서 있는 배경
    const cv=document.createElement('canvas');cv.className='room';cv.setAttribute('aria-hidden','true');hero.prepend(cv);
    const cx=cv.getContext('2d');let W=0,H=0,mx=.5,my=.5,sx=.5,sy=.5;
    const HW=1100,FLOOR=420,CEIL=-680,S=2200,NEAR=60,DW=280,DH=700;
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    function size(){const r=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);}
    function draw(){
      sx+=(mx-sx)*.08;sy+=(my-sy)*.08;
      const f=Math.max(W,H*1.25)*.6,narrow=W<860,ox=W*(narrow?.5:.64),oy=H*(narrow?.36:.5);
      const yaw=(sx-.5)*.1,pit=(sy-.5)*.05,cy=Math.cos(yaw),sn=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
      const tc=(x,y,z)=>{const x1=x*cy-z*sn,z1=x*sn+z*cy;return [x1,y*cp-z1*sp,y*sp+z1*cp];};
      const pr=c=>[ox+c[0]*f/c[2],oy+c[1]*f/c[2]];
      const fog=z=>Math.max(0,Math.min(1,1-(z-400)/6200));
      function line(a,b,col,al,lw){
        let A=tc(a[0],a[1],a[2]),B=tc(b[0],b[1],b[2]);
        if(A[2]<NEAR&&B[2]<NEAR)return;
        if(A[2]<NEAR){const k=(NEAR-A[2])/(B[2]-A[2]);A=[A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k,NEAR];}
        if(B[2]<NEAR){const k=(NEAR-B[2])/(A[2]-B[2]);B=[B[0]+(A[0]-B[0])*k,B[1]+(A[1]-B[1])*k,NEAR];}
        const p=pr(A),q=pr(B),g=fog((A[2]+B[2])/2);if(g<=0)return;
        cx.strokeStyle='rgba('+col+','+(al*g).toFixed(3)+')';cx.lineWidth=lw||1;cx.beginPath();cx.moveTo(p[0],p[1]);cx.lineTo(q[0],q[1]);cx.stroke();
      }
      const WH='255,255,255',AC='255,0,77';
      cx.clearRect(0,0,W,H);
      const z0=-300,z1=z0+S*3;
      const seg=(a,b,col,al,lw)=>{const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/520));
        for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n;line([a[0]+(b[0]-a[0])*t0,a[1]+(b[1]-a[1])*t0,a[2]+(b[2]-a[2])*t0],[a[0]+(b[0]-a[0])*t1,a[1]+(b[1]-a[1])*t1,a[2]+(b[2]-a[2])*t1],col,al,lw);}};
      const poly=(pts,col,al)=>{const c=pts.map(q=>tc(q[0],q[1],q[2]));if(c.some(q=>q[2]<NEAR))return;
        const g=fog(c.reduce((m,q)=>m+q[2],0)/c.length*.8);if(g<=0)return;
        cx.fillStyle='rgba('+col+','+(al*g).toFixed(4)+')';cx.beginPath();c.forEach((q,k)=>{const o=pr(q);if(k)cx.lineTo(o[0],o[1]);else cx.moveTo(o[0],o[1]);});cx.closePath();cx.fill();};
      const zs=NEAR+40,walls=[z0+S-200,z0+S*2-200,z0+S*3-200];
      // 방마다: 바닥과 천장은 면, 격자는 바닥에만 (워크스루와 같은 규칙)
      let za=zs;
      walls.forEach(zb=>{
        poly([[-HW,FLOOR,za],[HW,FLOOR,za],[HW,FLOOR,zb],[-HW,FLOOR,zb]],WH,.065);
        poly([[-HW,CEIL,za],[HW,CEIL,za],[HW,CEIL,zb],[-HW,CEIL,zb]],WH,.05);
        [-HW,HW].forEach(x=>poly([[x,FLOOR,za],[x,FLOOR,zb],[x,CEIL,zb],[x,CEIL,za]],WH,.055));
        za=zb;});
      for(let x=-HW;x<=HW+1;x+=HW/4)seg([x,FLOOR,zs],[x,FLOOR,z1-200],WH,.07);
      for(let z=Math.ceil(zs/275)*275;z<=z1-200;z+=275)line([-HW,FLOOR,z],[HW,FLOOR,z],WH,.07);
      // 방 윤곽선
      [-HW,HW].forEach(x=>{seg([x,FLOOR,zs],[x,FLOOR,z1-200],WH,.24);seg([x,CEIL,zs],[x,CEIL,z1-200],WH,.24);});
      // 방과 방 사이 벽: 면으로 읽히고, 문은 포인트 색 + 다음 방에서 새어 나오는 빛
      walls.forEach((z,k)=>{const dt=FLOOR-DH;
        poly([[-HW,FLOOR,z],[-DW,FLOOR,z],[-DW,CEIL,z],[-HW,CEIL,z]],WH,.1);poly([[DW,FLOOR,z],[HW,FLOOR,z],[HW,CEIL,z],[DW,CEIL,z]],WH,.1);poly([[-DW,dt,z],[DW,dt,z],[DW,CEIL,z],[-DW,CEIL,z]],WH,.1);
        poly([[-DW,FLOOR,z],[DW,FLOOR,z],[DW,dt,z],[-DW,dt,z]],AC,.13);
        poly([[-DW,FLOOR-1,z],[DW,FLOOR-1,z],[DW+260,FLOOR-1,z-1000],[-DW-260,FLOOR-1,z-1000]],AC,.08);
        line([-HW,FLOOR,z],[-HW,CEIL,z],WH,.24);line([HW,FLOOR,z],[HW,CEIL,z],WH,.24);line([-HW,CEIL,z],[HW,CEIL,z],WH,.24);
        line([-HW,FLOOR,z],[-DW,FLOOR,z],WH,.24);line([DW,FLOOR,z],[HW,FLOOR,z],WH,.24);
        line([-DW,FLOOR,z],[-DW,dt,z],AC,1,2.2);line([DW,FLOOR,z],[DW,dt,z],AC,1,2.2);line([-DW,dt,z],[DW,dt,z],AC,1,2.2);});
      // 바닥 이동 궤적과 360 촬영 지점
      for(let z=180;z<z1-200;z+=110){const c=tc(0,FLOOR-2,z);if(c[2]<NEAR)continue;const o=pr(c),g=fog(c[2]);
        cx.fillStyle='rgba('+AC+','+(.7*g).toFixed(3)+')';cx.beginPath();cx.arc(o[0],o[1],Math.max(.8,9*f/c[2]),0,6.2832);cx.fill();}
      [760,760+S,760+S*2].forEach(zc=>{let pv=null;for(let k=0;k<=28;k++){const an=k/28*6.2832,q=[Math.cos(an)*95,FLOOR-2,zc+Math.sin(an)*95];if(pv)line(pv,q,AC,.9,2);pv=q;}});
      // 문 앞 표지 위치
      if(door){const c=tc(0,FLOOR-150,z0+S-200),p=pr(c);door.style.left=p[0].toFixed(1)+'px';door.style.top=p[1].toFixed(1)+'px';}
      if(!still&&(Math.abs(mx-sx)>.001||Math.abs(my-sy)>.001))requestAnimationFrame(draw);else live=false;
    }
    let live=false;const kick=()=>{if(still){sx=mx;sy=my;draw();}else if(!live){live=true;requestAnimationFrame(draw);}};
    size();sx=mx;sy=my;draw();
    addEventListener('resize',()=>{size();sx=mx;sy=my;draw();});
    hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height;kick();});
    // 작은 도면: 이 상세가 속한 방. 누르면 메인의 도면으로
    if(room){hero.insertAdjacentHTML('beforeend',`<a class="pmini" href="${home()}"><canvas aria-hidden="true"></canvas><span>Top view</span></a>`);
      const mc=hero.querySelector('.pmini canvas'),dm=()=>PlanView.mini(mc,room[0]-1,0);dm();addEventListener('resize',dm);}
    hero.insertAdjacentHTML('beforeend','<span class="pcue" aria-hidden="true">Scroll<i></i></span>');
    // 헤더 글자색: 어두운 히어로 위에 있는 동안만 밝게
    const dk=()=>document.body.classList.toggle('on-dark',hero.getBoundingClientRect().bottom>48);dk();addEventListener('scroll',dk,{passive:true});addEventListener('resize',dk);
    // 오른쪽 눈금: 지금 보고 있는 구역
    const secs=[...document.querySelectorAll('main>section')];
    const tk=document.createElement('div');tk.className='pticks';tk.setAttribute('aria-hidden','true');tk.innerHTML=secs.map(()=>'<i></i>').join('');document.body.appendChild(tk);
    // 큰 문장: 스크롤에 따라 낱말이 차례로 켜집니다
    const qs=[...document.querySelectorAll('.quote')];
    qs.forEach(q=>{const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return;}const sp=document.createElement('span');sp.className='qw';sp.textContent=w;f.appendChild(sp);});c.replaceWith(f);}else if(c.nodeType===1&&c.tagName!=='BR')walk(c);});};walk(q);});
    const onScroll=()=>{
      const m=innerHeight*.5;let c=0;secs.forEach((sc,k)=>{if(sc.getBoundingClientRect().top<=m)c=k;});
      [...tk.children].forEach((e,k)=>e.classList.toggle('on',k===c));
      qs.forEach(q=>{const r=q.getBoundingClientRect(),ws=q.querySelectorAll('.qw'),pr=still?1:Math.max(0,Math.min(1,(innerHeight*.86-r.top)/(innerHeight*.42)));ws.forEach((w,k)=>w.classList.toggle('on',k<Math.round(pr*ws.length)));});
    };
    addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
  }

  function ux(){
    const SR='<span class="sr"> (새 창에서 열림)</span>';
    // 사이트 밖으로 나가는 링크는 새 창으로 열고, 그 사실을 표시
    document.querySelectorAll('main a[href^="http"]').forEach(a=>{
      let out=true;try{out=new URL(a.href).host!==location.host;}catch(e){}
      if(!out)return;
      a.target='_blank';a.rel='noopener';
      const arr=a.querySelector('.arr');if(arr&&arr.textContent.trim()==='→')arr.textContent='↗';
      if(!a.querySelector('.sr'))a.insertAdjacentHTML('beforeend',SR);
    });
    // 메일 주소 한 번에 복사
    const mail=document.querySelector('.contact .mail');
    if(mail){
      const MAIL=(mail.getAttribute('href')||'').replace('mailto:','')||mail.textContent.trim();
      mail.insertAdjacentHTML('afterend','<button type="button" class="pcopy"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15V6a2 2 0 0 1 2-2h9"></path></svg><span aria-live="polite">메일 주소 복사</span></button>');
      const btn=mail.nextElementSibling,lab=btn.querySelector('span');let tm;
      const done=ok=>{lab.textContent=ok?'복사됨':'복사하지 못했어요';clearTimeout(tm);tm=setTimeout(()=>{lab.textContent='메일 주소 복사';},2200);};
      const older=()=>{try{const ta=document.createElement('textarea');ta.value=MAIL;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;left:-999px;top:0';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();done(ok);}catch(e){done(false);}};
      btn.addEventListener('click',()=>{try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(MAIL).then(()=>done(true),older);else older();}catch(e){older();}});
    }
    // 돌아가는 로고 띠: 같은 로고가 여러 번 읽히지 않게
    document.querySelectorAll('.marq .row img').forEach(im=>{im.alt='';});
    // 목차는 히어로 안에만 (본문 위를 따라다니며 가리지 않게)
    const hero=document.querySelector('.phero'),pidx=document.querySelector('.pidx');
    if(hero&&pidx)hero.appendChild(pidx);
  }
  document.addEventListener('DOMContentLoaded',()=>{ try{decor();}catch(e){console.error(e);} try{ux();}catch(e){console.error(e);} });
})();
