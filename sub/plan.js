(function(){
  const PLAN='b', HOME='../a-space-tour.html', HOME_M='../a-space-tour-mobile.html', LOGO='logo_white.png';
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
    // 폴리곤 구 안쪽: 다면체 면이 천천히 움직이는 배경
    const cv=document.createElement('canvas');cv.className='poly';cv.setAttribute('aria-hidden','true');hero.prepend(cv);
    const cx=cv.getContext('2d');let W=0,H=0,pts=[],tris=[],mx=.5,my=.5,seed=7+i*13;
    const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
    function build(){
      const r=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);
      const cell=Math.max(120,Math.min(210,W/8)),cols=Math.ceil(W/cell)+2,rows=Math.ceil(H/cell)+2;pts=[];tris=[];
      for(let y=0;y<=rows;y++)for(let x=0;x<=cols;x++)pts.push({x:(x-1)*cell+(rnd()-.5)*cell*.8,y:(y-1)*cell+(rnd()-.5)*cell*.8,p:rnd()*6.28,d:.4+rnd()});
      const at=(x,y)=>y*(cols+1)+x;
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
        const a=at(x,y),b=at(x+1,y),c=at(x,y+1),d=at(x+1,y+1),f=rnd()>.5;
        (f?[[a,b,c],[b,d,c]]:[[a,b,d],[a,d,c]]).forEach(t=>tris.push({t,l:rnd(),red:rnd()>.955}));
      }
    }
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    function draw(ts){
      const t=still?0:ts/1000;cx.clearRect(0,0,W,H);
      const P=pts.map(p=>({x:p.x+Math.sin(t*.25+p.p)*14*p.d+(mx-.5)*-36*p.d,y:p.y+Math.cos(t*.2+p.p)*12*p.d+(my-.5)*-24*p.d}));
      for(const k of tris){const a=P[k.t[0]],b=P[k.t[1]],c=P[k.t[2]];
        cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.lineTo(c.x,c.y);cx.closePath();
        const l=k.l;cx.fillStyle=k.red?`rgba(255,${Math.round(40*l)},${77+Math.round(30*l)},${.55+.25*l})`:`rgb(${Math.round(14+34*l)},${Math.round(18+36*l)},${Math.round(24+40*l)})`;cx.fill();
        cx.strokeStyle='rgba(255,255,255,.09)';cx.lineWidth=1;cx.stroke();}
      if(!still)requestAnimationFrame(draw);
    }
    build();requestAnimationFrame(draw);
    addEventListener('resize',()=>{seed=7+i*13;build();if(still)draw(0);});
    hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height;if(still)draw(0);});
  }

  document.addEventListener('DOMContentLoaded',()=>{ try{decor();}catch(e){console.error(e);} });
})();
