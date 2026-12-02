(function(){
  const PLAN='c', HOME='../index.html', HOME_M='', LOGO='logo_white.png';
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
      <a href="${home()}">${PLAN==='c'?'Home':'Main'}</a>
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
  <a href="${home()}">${PLAN==='c'?'Home':'Main'}</a>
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
    const i=idx(),[pv,nx]=prevNext(),HM=PLAN==='c'?1:0;
    document.body.insertAdjacentHTML('beforeend',`<nav class="pbar" aria-label="${label}">
  <div class="cnt" aria-label="현재 페이지"><b>${i<0?'–':pad(i+1+HM)}</b><span>/ ${pad(ORDER.length+HM)}</span></div>
  ${PLAN==='d'?'<span class="t">전시 안내도</span>':''}
  <div class="tabs">${HM?`<a href="${home()}" aria-label="Home"><b>01</b><span>Home</span></a>`:''}${ORDER.map((o,k)=>`<a href="${o[2]}"${on(k===i)}${k===i?' aria-current="page"':''} aria-label="${o[1]}"><b>${pad(k+1+HM)}</b><span>${o[1]}</span></a>`).join('')}</div>
  ${PLAN==='c'?`<span class="nx" aria-hidden="true">Next · ${nx[1]}</span>`:''}
  <div class="arr"><a href="${pv?pv[2]:home()}" aria-label="이전: ${pv?pv[1]:(PLAN==='c'?'Home':'Main')}">${ARROW_L}</a><a class="next" href="${nx[2]}" aria-label="다음: ${nx[1]}">${ARROW_R}</a></div>
</nav>`);
  }

  function decor(){
    bar('페이지 이동');
    const i=Math.max(0,idx());
    const cv=document.createElement('canvas');cv.id='pano';cv.setAttribute('role','img');cv.setAttribute('aria-label','화면 전체를 감싸는 360도 사진');
    const sc=document.createElement('div');sc.className='scrim';document.body.prepend(sc);document.body.prepend(cv);
    const hero=document.querySelector('.phero');
    if(hero){hero.insertAdjacentHTML('beforeend','<div class="look" aria-hidden="true"><svg class="i360" width="56" height="56" viewBox="0 0 56 56" fill="none"><circle cx="28" cy="28" r="19" stroke="currentColor" stroke-width="2"/><ellipse cx="28" cy="28" rx="26" ry="9" stroke="#fff" stroke-width="2"/><text x="28" y="32.5" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="600" font-size="13" fill="currentColor">360</text></svg><span>화면을 드래그해서 360도로 둘러보세요</span></div>');
      const lk=hero.querySelector('.look'),wr=hero.querySelector('.wrap');
      const place=()=>{lk.style.left='';if(innerWidth<=860||!wr)return;const b=lk.getBoundingClientRect();let r=0,t=1e9;
        [...wr.children].forEach(e=>{const rg=document.createRange();rg.selectNodeContents(e);let cs=[...rg.getClientRects()].filter(c=>c.width&&c.height);if(!cs.length)cs=[e.getBoundingClientRect()];cs.forEach(c=>{if(c.width){r=Math.max(r,c.right);t=Math.min(t,c.top);}});});
        if(r+28>innerWidth/2-b.width/2&&t-28<b.bottom)lk.style.left=Math.round((Math.min(r,innerWidth-b.width-80)+innerWidth)/2)+'px';};
      place();addEventListener('resize',place);addEventListener('load',place);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(place);}
    const gl=cv.getContext('webgl',{antialias:false});
    const src=i%2?'../assets/pano-outdoor.jpg':'../assets/pano-indoor.jpg';
    if(!gl){document.documentElement.style.background=`#00060C url(${src}) center/cover fixed`;return;}
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;};
    const pr=gl.createProgram();
    gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D t;uniform float yaw,pitch,tanf,aspect;const float PI=3.14159265;
void main(){vec3 d=normalize(vec3(v.x*tanf*aspect,v.y*tanf,-1.));float cp=cos(pitch),sp=sin(pitch);d=vec3(d.x,d.y*cp-d.z*sp,d.y*sp+d.z*cp);float cy=cos(yaw),sy=sin(yaw);d=vec3(d.x*cy-d.z*sy,d.y,d.x*sy+d.z*cy);
vec2 uv=vec2(atan(d.x,-d.z)/(2.*PI)+.5,.5-asin(clamp(d.y,-1.,1.))/PI);gl_FragColor=texture2D(t,uv);}`));
    gl.linkProgram(pr);gl.useProgram(pr);
    const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
    const U=n=>gl.getUniformLocation(pr,n);
    const tex=gl.createTexture();let ready=false;
    const img=new Image();img.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);ready=true;};
    img.src=src;
    let yaw=[.6,2.4,-1.1,1.6,3.6,-2.2][i]||0,pitch=0,vy=0,drag=null,dirty=true;
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    function size(){const r=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(innerWidth*r);cv.height=Math.round(innerHeight*r);gl.viewport(0,0,cv.width,cv.height);dirty=true;}
    function tick(){
      if(!drag){if(Math.abs(vy)>1e-5){yaw+=vy;vy*=.94;dirty=true;}else if(!still&&scrollY<innerHeight){yaw+=.0006;dirty=true;}}
      const sp=Math.min(1,scrollY/(innerHeight*.9));
      sc.style.setProperty('--dim',(sp*.62).toFixed(3));
      if(ready&&(dirty||sp<1)){
        const asp=cv.width/cv.height,half=(asp<1?52:40)*Math.PI/180;
        gl.uniform1f(U('yaw'),yaw+sp*.25);gl.uniform1f(U('pitch'),pitch-sp*.18);gl.uniform1f(U('tanf'),Math.tan(half));gl.uniform1f(U('aspect'),asp);
        gl.drawArrays(gl.TRIANGLE_STRIP,0,4);dirty=false;
      }
      requestAnimationFrame(tick);
    }
    addEventListener('resize',size);size();tick();
    if(hero){
      hero.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;drag={x:e.clientX,y:e.clientY};hero.classList.add('dragging');hero.setPointerCapture(e.pointerId);});
      hero.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY};vy=-dx*.0035;yaw+=vy;pitch=Math.max(-.6,Math.min(.6,pitch+dy*.0025));dirty=true;});
      const up=()=>{drag=null;hero.classList.remove('dragging');};
      hero.addEventListener('pointerup',up);hero.addEventListener('pointercancel',up);
    }
  }

  document.addEventListener('DOMContentLoaded',()=>{ try{decor();}catch(e){console.error(e);} });
})();
