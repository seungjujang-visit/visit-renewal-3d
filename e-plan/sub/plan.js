(function(){
  const PLAN='e', HOME='../index.html', HOME_M='', LOGO='logo.png';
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
        <a href="shop.html"${on(shop)} aria-haspopup="true">Shop</a>
        <div class="dd-menu">
          <a href="shop.html"${on(p==='shop')}>Product</a>
          <a href="tech.html"${on(p==='tech')}>Tech</a>
          <a href="store.html"${on(p==='store')}>Store</a>
        </div>
      </div>
      <a href="news.html"${on(p==='news')}>Newsroom</a>
      <a href="team.html"${on(p==='team')}>Team</a>
    </nav>
    <div class="lang"><b>KR</b>|<span>EN</span></div>
    <button class="burger" id="burger" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mnav"><span></span></button>
  </div>
</header>
<nav class="mnav" id="mnav" aria-label="모바일 메뉴">
  <a href="${home()}">Main</a>
  <a href="business.html"${on(p==='business')}>Business</a>
  <div class="mgrp"><a href="shop.html"${on(shop)}>Shop</a><div class="msub"><a href="shop.html"${on(p==='shop')}>Product</a><a href="tech.html"${on(p==='tech')}>Tech</a><a href="store.html"${on(p==='store')}>Store</a></div></div>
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

  const E_MENU=[['business','회사','Business','business.html'],['shop','제품','RoundPic','shop.html'],['tech','기술','Tech','tech.html'],['store','스토어','Store','store.html'],['news','뉴스','Newsroom','news.html'],['team','채용','Team','team.html']];
  const E_IR='https://visitinc.kr/assets/2025_VISIT_Service_Introduction.pdf';
  // 헤더: 내용 그대로의 메뉴 이름 + 항상 보이는 문의하기
  VISIT.header=function(){
    const p=page()==='reference'?'business':page();
    put(`<header class="hdr" id="hdr">
  <div class="wrap">
    <a href="${HOME}" class="logo" aria-label="VISIT 홈"><img src="img/${LOGO}" alt="VISIT"></a>
    <nav class="gnb" aria-label="주 메뉴">${E_MENU.map(m=>`<a href="${m[3]}"${on(p===m[0])}${p===m[0]?' aria-current="page"':''}>${m[1]}<small>${m[2]}</small></a>`).join('')}</nav>
    <div class="hact">
      <span class="lang"><b>KR</b>|<span>EN</span></span>
      <a class="hb line" href="${E_IR}" target="_blank" rel="noopener">회사 소개서</a>
      <a class="hb pri" href="${HOME}#contact">문의하기</a>
    </div>
    <button class="burger" id="burger" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mnav"><span></span></button>
  </div>
</header>
<nav class="mnav" id="mnav" aria-label="모바일 메뉴">
  <a href="${HOME}">홈 <small>Main</small></a>
  ${E_MENU.map(m=>`<a href="${m[3]}"${on(p===m[0])}>${m[1]} <small>${m[2]}</small></a>`).join('')}
  <a class="hb pri" href="${HOME}#contact">문의하기</a>
</nav>`);
  };
  function decor(){
    const p=page()==='reference'?'business':page(), k=E_MENU.findIndex(m=>m[0]===p);
    const w=document.querySelector('.phero .wrap');
    if(w)w.insertAdjacentHTML('afterbegin',`<nav class="crumb" aria-label="현재 위치"><a href="${HOME}">홈</a><span aria-hidden="true">/</span><span>${k<0?document.title.split(' ')[0]:E_MENU[k][1]}</span></nav>`);
    const nx=E_MENU[(k+1)%E_MENU.length], ftr=document.querySelector('.ftr');
    if(ftr&&k>=0)ftr.insertAdjacentHTML('beforebegin',`<nav class="pnext" aria-label="다음 페이지"><div class="wrap"><a href="${nx[3]}"><span><small>다음 · ${nx[2]}</small><b>${nx[1]} 보기</b></span><i aria-hidden="true">${ARROW_R}</i></a></div></nav>`);
    document.body.insertAdjacentHTML('beforeend',`<div class="dock"><a class="hb line" href="${E_IR}" target="_blank" rel="noopener">소개서</a><a class="hb pri" href="${HOME}#contact">문의하기</a></div>`);
  }

  document.addEventListener('DOMContentLoaded',()=>{ try{decor();}catch(e){console.error(e);} });
})();
