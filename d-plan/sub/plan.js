(function(){
  const PLAN='d', HOME='../index.html', HOME_M='', LOGO='logo.png';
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
    bar('전시 안내도');
    const i=idx(),hero=document.querySelector('.phero'); if(!hero)return;
    const name=i<0?'REFERENCE':ORDER[i][1].toUpperCase();
    [22,52,82].forEach(x=>hero.insertAdjacentHTML('beforeend',`<span class="lamp" style="left:${x}%" aria-hidden="true"></span>`));
    hero.insertAdjacentHTML('beforeend',`<span class="plinth" style="--orb:url(../assets/${i%2?'camping':'gym'}.jpg)" aria-hidden="true"></span>`);
    const w=hero.querySelector('.wrap');
    if(w)w.insertAdjacentHTML('afterbegin',`<p class="sign" aria-hidden="true"><i></i><b>${i<0?'–':pad(i+1)}</b><span>${name} ROOM</span></p>`);
  }

  document.addEventListener('DOMContentLoaded',()=>{ try{decor();}catch(e){console.error(e);} });
})();
