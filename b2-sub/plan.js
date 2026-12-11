(function(){
  const PLAN='b2', HOME='../b2-walkthrough-360.html', HOME_M='../b2-walkthrough-360-mobile.html', LOGO='logo_white.png';
  // 상세페이지 → 워크스루의 어느 공간에서 들어왔는지 (돌아갈 공간)
  const ROOM={business:[2,'About'],reference:[2,'About'],shop:[3,'Service'],store:[3,'Service'],tech:[4,'Technology'],news:[6,'Newsroom'],team:[2,'About']};
  const ORDER=[['business','Business','business.html'],['shop','Product','shop.html'],['tech','Tech','tech.html'],['store','Store','store.html'],['news','Newsroom','news.html'],['team','Team','team.html']];
  const page=()=>document.body.dataset.page||'';
  const home=()=>(HOME_M&&matchMedia('(max-width:860px)').matches)?HOME_M:HOME;
  const put=html=>document.currentScript.insertAdjacentHTML('beforebegin',html);
  const on=c=>c?' class="on"':'';
  const ARROW_L='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  const ARROW_R='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  // 헤더: A안 모양 GNB (Main / Business / Shop / Newsroom / Team, KR | EN)
  VISIT.header=function(){
    const p=page(), shop=['shop','tech','store'].includes(p);
    put(`<header class="hdr" id="hdr">
  <div class="wrap">
    <a href="${home()}" class="logo" aria-label="VISIT 홈"><img src="img/${LOGO}" alt="VISIT"></a>
    <nav class="gnb" aria-label="주 메뉴">
      <a href="${home()}">Main</a>
      <a href="business.html"${on(p==='business'||p==='reference')}>Business</a>
      <div class="dd">
        <a href="shop.html"${on(shop)} aria-haspopup="true">Product</a>
        <div class="dd-menu">
          <a href="shop.html"${on(p==='shop')}>RoundPic</a>
          <a href="tech.html"${on(p==='tech')}>Tech</a>
          <a href="store.html"${on(p==='store')}>Store</a>
        </div>
      </div>
      <a href="news.html"${on(p==='news')}>Newsroom</a>
      <a href="team.html"${on(p==='team')}>Team</a>
    </nav>
    <div class="hright"><div class="lang"><b>KR</b>|<span>EN</span></div><a class="hcta" href="https://visitinc.kr/contact" target="_blank" rel="noopener">문의하기</a></div>
    <button class="burger" id="burger" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mnav"><span></span></button>
  </div>
</header>
<nav class="mnav" id="mnav" aria-label="모바일 메뉴">
  <a href="${home()}">Main</a>
  <a href="business.html"${on(p==='business')}>Business</a>
  <div class="mgrp"><a href="shop.html"${on(shop)}>Product</a><div class="msub"><a href="shop.html"${on(p==='shop')}>RoundPic</a><a href="tech.html"${on(p==='tech')}>Tech</a><a href="store.html"${on(p==='store')}>Store</a></div></div>
  <a href="news.html"${on(p==='news')}>Newsroom</a>
  <a href="team.html"${on(p==='team')}>Team</a>
</nav>`);
  };

  const idx=()=>{const k=page()==='reference'?'business':page();return ORDER.findIndex(o=>o[0]===k);};
  const pad=n=>String(n).padStart(2,'0');
  const prevNext=()=>{const i=idx(),n=ORDER.length;return i<0?[null,ORDER[0]]:[i>0?ORDER[i-1]:null,ORDER[(i+1)%n]];};

  function bar(label){
    const i=idx(),[pv,nx]=prevNext();
    document.body.insertAdjacentHTML('beforeend',`<nav class="pbar" aria-label="${label}">
  <div class="cnt" aria-label="현재 페이지"><b>${i<0?'–':pad(i+1)}</b><span>/ ${pad(ORDER.length)}</span></div>
  ${PLAN==='d'?'<span class="t">전시 안내도</span>':''}
  <div class="tabs">${ORDER.map((o,k)=>`<a href="${o[2]}"${on(k===i)}${k===i?' aria-current="page"':''} aria-label="${o[1]}"><b>${pad(k+1)}</b><span>${o[1]}</span></a>`).join('')}</div>
  <div class="arr"><a href="${pv?pv[2]:home()}" aria-label="이전: ${pv?pv[1]:'Main'}">${ARROW_L}</a><a class="next" href="${nx[2]}" aria-label="다음: ${nx[1]}">${ARROW_R}</a></div>
</nav>`);
  }

  function decor(){
    const i=idx(),[pv,nx]=prevNext();
    // 오른쪽 세로 목록
    document.body.insertAdjacentHTML('beforeend',`<nav class="pidx" aria-label="페이지 이동"><a href="${home()}"><span>00</span><span>Main</span><i></i></a>${ORDER.map((o,k)=>`<a href="${o[2]}"${on(k===i)}><span>${pad(k+1)}</span><span>${o[1]}</span><i></i></a>`).join('')}</nav>`);
    // 아래 이전 / 다음
    const ftr=document.querySelector('.ftr');
    if(ftr)ftr.insertAdjacentHTML('beforebegin',`<nav class="pnext" aria-label="이전 다음 페이지"><div class="wrap"><div class="cnt"><b>${i<0?'–':pad(i+1)}</b><span>/ ${pad(ORDER.length)}</span></div><div class="to"><a href="${pv?pv[2]:home()}" aria-label="이전: ${pv?pv[1]:'Main'}">${ARROW_L}</a><span>${nx[1]}</span><a class="next" href="${nx[2]}" aria-label="다음: ${nx[1]}">${ARROW_R}</a></div></div></nav>`);
    const hero=document.querySelector('.phero'); if(!hero)return;
    if(i>=0)hero.insertAdjacentHTML('beforeend',`<span class="pno" aria-hidden="true">${pad(i+1)}</span>`);
    // 히어로 안의 제품 이미지는 히어로 아래 구역으로 내려서 방·문 표지와 겹치지 않게
    const shot=hero.querySelector('.shot');
    if(shot){const sc=document.createElement('section');sc.className='pshot';const w=document.createElement('div');w.className='wrap';w.appendChild(shot);sc.appendChild(w);hero.after(sc);}
    // 돌아가기: 들어온 공간으로
    const room=ROOM[page()];
    const wrap=hero.querySelector('.wrap');
    if(room&&wrap)wrap.insertAdjacentHTML('afterbegin',`<a class="pback" href="${home()}#${room[0]}">${ARROW_L}<b>${pad(room[0])}</b><span>${room[1]} 공간으로 돌아가기</span></a>`);
    // 다음 공간으로 가는 문 표지
    hero.insertAdjacentHTML('beforeend',`<a class="pdoor" href="${nx[2]}"><b>${pad((i<0?0:(i+1)%ORDER.length)+1)}</b><span>${nx[1]}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></a>`);
    const door=hero.querySelector('.pdoor');
    // 와이어프레임 공간: 워크스루와 같은 방 안에 서 있는 배경
    const cv=document.createElement('canvas');cv.className='room';cv.setAttribute('aria-hidden','true');hero.prepend(cv);
    const cx=cv.getContext('2d');let W=0,H=0,mx=.5,my=.5,sx=.5,sy=.5;
    const HW=1100,FLOOR=420,CEIL=-680,S=2200,NEAR=60,DW=280,DH=700;
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    function size(){const r=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);}
    function draw(){
      sx+=(mx-sx)*.08;sy+=(my-sy)*.08;
      const f=Math.max(W,H*1.25)*.6,narrow=W<860,ox=W*(narrow?.5:.64),oy=H*(narrow?.46:.5);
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
      // 바닥·천장 격자
      for(let x=-HW;x<=HW;x+=HW/4){line([x,FLOOR,z0],[x,FLOOR,z1],WH,.2);line([x,CEIL,z0],[x,CEIL,z1],WH,.1);}
      for(let z=z0;z<=z1;z+=S/8){line([-HW,FLOOR,z],[HW,FLOOR,z],WH,.16);line([-HW,CEIL,z],[HW,CEIL,z],WH,.07);}
      // 벽 모서리와 기둥선
      [-HW,HW].forEach(x=>{line([x,FLOOR,z0],[x,FLOOR,z1],WH,.5,1.4);line([x,CEIL,z0],[x,CEIL,z1],WH,.36,1.2);
        for(let z=z0;z<=z1;z+=S/4)line([x,FLOOR,z],[x,CEIL,z],WH,.12);});
      // 방과 방 사이 벽과 문 (문은 포인트 색)
      for(let k=1;k<=3;k++){const z=z0+S*k-200,al=k===1?1:.55;
        line([-HW,FLOOR,z],[-HW,CEIL,z],WH,.5*al,1.3);line([HW,FLOOR,z],[HW,CEIL,z],WH,.5*al,1.3);
        line([-HW,CEIL,z],[HW,CEIL,z],WH,.42*al,1.2);line([-HW,FLOOR,z],[-DW,FLOOR,z],WH,.42*al,1.2);line([DW,FLOOR,z],[HW,FLOOR,z],WH,.42*al,1.2);
        line([-DW,FLOOR,z],[-DW,FLOOR-DH,z],AC,.95*al,2);line([DW,FLOOR,z],[DW,FLOOR-DH,z],AC,.95*al,2);line([-DW,FLOOR-DH,z],[DW,FLOOR-DH,z],AC,.95*al,2);}
      // 바닥 이동 궤적
      for(let z=180;z<z1;z+=110){const c=tc(0,FLOOR,z);if(c[2]<NEAR)continue;const p=pr(c),g=fog(c[2]);
        cx.fillStyle='rgba('+AC+','+(.9*g).toFixed(3)+')';cx.beginPath();cx.arc(p[0],p[1],Math.max(1.2,9*f/c[2]),0,6.2832);cx.fill();}
      // 문 앞 표지 위치
      if(door){const c=tc(0,FLOOR-150,z0+S-200),p=pr(c);door.style.left=p[0].toFixed(1)+'px';door.style.top=p[1].toFixed(1)+'px';}
      if(!still&&(Math.abs(mx-sx)>.001||Math.abs(my-sy)>.001))requestAnimationFrame(draw);else live=false;
    }
    let live=false;const kick=()=>{if(still){sx=mx;sy=my;draw();}else if(!live){live=true;requestAnimationFrame(draw);}};
    size();sx=mx;sy=my;draw();
    addEventListener('resize',()=>{size();sx=mx;sy=my;draw();});
    hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height;kick();});
  }

  document.addEventListener('DOMContentLoaded',()=>{ try{decor();}catch(e){console.error(e);} });
})();
