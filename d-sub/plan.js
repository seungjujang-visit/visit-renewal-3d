(function(){
  const PLAN='ds', HOME='../d-plan-to-space.html', HOME_M='', LOGO='logo.png';
  // 상세페이지 → 도면의 어느 방에서 들어왔는지 (돌아갈 공간)
  const ROOM={business:[2,'About'],reference:[2,'About'],shop:[3,'Service'],store:[3,'Service'],tech:[4,'Technology'],news:[6,'Newsroom'],team:[2,'About'],contact:[7,'Contact'],coffeechat:[2,'About']};
  const ORDER=[['business','About','business.html'],['shop','Service','shop.html'],['tech','Technology','tech.html'],['store','Store','store.html'],['news','Newsroom','news.html'],['team','Team','team.html']];
  const page=()=>document.body.dataset.page||'';
  const home=()=>(HOME_M&&matchMedia('(max-width:860px)').matches)?HOME_M:HOME;
  const put=html=>document.currentScript.insertAdjacentHTML('beforebegin',html);
  const on=c=>c?' class="on" aria-current="page"':'';
  const onp=c=>c?' class="on" aria-current="true"':'';
  const ARROW_L='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  const ARROW_R='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  // 헤더: A안 모양 GNB (Main / About / Service / Newsroom / Team, KR | EN)
  VISIT.header=function(){
    const p=page(), shop=['shop','tech','store'].includes(p);
    put(`<header class="hdr" id="hdr">
  <div class="wrap">
    <a href="${home()}" class="logo" aria-label="VISIT 홈"><img src="img/${LOGO}" alt="VISIT"></a>
    <nav class="gnb" aria-label="주 메뉴">
      <a href="${home()}">Main</a>
      <a href="business.html"${on(p==='business'||p==='reference')}>About</a>
      <div class="dd">
        <a href="shop.html"${onp(shop)} aria-haspopup="true">Service</a>
        <div class="dd-menu">
          <a href="shop.html"${on(p==='shop')}>RoundPic</a>
          <a href="tech.html"${on(p==='tech')}>Technology</a>
          <a href="store.html"${on(p==='store')}>Store</a>
        </div>
      </div>
      <a href="news.html"${on(p==='news')}>Newsroom</a>
      <a href="team.html"${on(p==='team')}>Team</a>
      <a href="${home()}#7">Contact</a>
    </nav>
    <div class="hright"><div class="lang"><b aria-current="true">KR</b><i aria-hidden="true">|</i><span>EN</span></div></div>
    <button class="burger" id="burger" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mnav"><span></span></button>
  </div>
</header>
<nav class="mnav" id="mnav" aria-label="모바일 메뉴">
  <a href="${home()}">Main</a>
  <a href="business.html"${on(p==='business')}>About</a>
  <div class="mgrp"><a href="shop.html"${onp(shop)}>Service</a><div class="msub"><a href="shop.html"${on(p==='shop')}>RoundPic</a><a href="tech.html"${on(p==='tech')}>Technology</a><a href="store.html"${on(p==='store')}>Store</a></div></div>
  <a href="news.html"${on(p==='news')}>Newsroom</a>
  <a href="team.html"${on(p==='team')}>Team</a>
  <a href="${home()}#7">Contact</a>
</nav>`);
  };

  const idx=()=>{const k=page()==='reference'?'business':page();return ORDER.findIndex(o=>o[0]===k);};
  const pad=n=>String(n).padStart(2,'0');
  // 헤더 메뉴와 같은 묶음: [이름, 주소, 속한 페이지]
  const GNB=[['About','business.html',['business','reference']],['Service','shop.html',['shop','tech','store']],['Newsroom','news.html',['news']],['Team','team.html',['team']]];
  const SUBS=[['shop','RoundPic','shop.html'],['tech','Technology','tech.html'],['store','Store','store.html']];
  const gof=k=>GNB.findIndex(g=>g[2].includes(k)), gi=()=>gof(page()), gno=k=>gof(ORDER[k][0])+1, GN=GNB.length+1;
  const prevNext=()=>{const i=idx(),n=ORDER.length;return i<0?[null,ORDER[0]]:[i>0?ORDER[i-1]:null,ORDER[(i+1)%n]];};

  function bar(label){
    const i=idx(),[pv,nx]=prevNext();
    document.body.insertAdjacentHTML('beforeend',`<nav class="pbar" aria-label="${label}">
  <div class="cnt" aria-label="현재 페이지"><b>${i<0?'–':pad(gi()+1)}</b><span>/ ${pad(GN)}</span></div>
  ${PLAN==='d'?'<span class="t">전시 안내도</span>':''}
  <div class="tabs">${ORDER.map((o,k)=>`<a href="${o[2]}"${on(k===i)}${k===i?' aria-current="page"':''} aria-label="${o[1]}"><b>${pad(gno(k))}</b><span>${o[1]}</span></a>`).join('')}</div>
  <div class="arr"><a href="${pv?pv[2]:home()}" aria-label="이전: ${pv?pv[1]:'Main'}">${ARROW_L}</a><a class="next" href="${nx[2]}" aria-label="다음: ${nx[1]}">${ARROW_R}</a></div>
</nav>`);
  }

  function decor(){
    if(page()==='privacy'||page()==='contact'||page()==='coffeechat')return; // 문서·문의·커피챗 화면: 히어로 장식·페이지 이동 없이
    const i=idx(),[pv,nx]=prevNext();
    // 오른쪽 세로 목록
    document.body.insertAdjacentHTML('beforeend',`<nav class="pidx" aria-label="페이지 이동"><a href="${home()}"><span>00</span><span>Main</span><i></i></a>${GNB.map((g,k)=>(g[0]==='Service'?`<div class="pacc${k===gi()?' open':''}"><div class="pacc-h"><a href="${g[1]}"${on(k===gi())}><span>${pad(k+1)}</span><span>${g[0]}</span><i></i></a><button type="button" class="pacc-t" aria-label="Service" aria-expanded="${k===gi()}"></button></div><div class="pacc-b"><div>${SUBS.map(u=>`<a class="sub${u[0]===page()?' on':''}" href="${u[2]}"><span></span><span>${u[1]}</span><i></i></a>`).join('')}</div></div></div>`:`<a href="${g[1]}"${on(k===gi())}><span>${pad(k+1)}</span><span>${g[0]}</span><i></i></a>`)).join('')}<a href="${home()}#7"><span>${pad(GN)}</span><span>Contact</span><i></i></a></nav>`);
    // 아래 이전 / 다음
    const ftr=document.querySelector('.ftr');
    if(ftr)ftr.insertAdjacentHTML('beforebegin',`<nav class="pnext" aria-label="이전 다음 페이지"><div class="wrap"><div class="cnt"><b>${i<0?'–':pad(gi()+1)}</b><span>/ ${pad(GN)}</span></div><div class="to"><a href="${pv?pv[2]:home()}" aria-label="이전: ${pv?pv[1]:'Main'}">${ARROW_L}</a><span>${nx[1]}</span><a class="next" href="${nx[2]}" aria-label="다음: ${nx[1]}">${ARROW_R}</a></div></div></nav>`);
    const hero=document.querySelector('.phero'); if(!hero)return;
    if(i>=0)hero.insertAdjacentHTML('beforeend',`<span class="pno" aria-hidden="true">${pad(gi()+1)}</span>`);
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
    // 화면을 채우는 큰 글자: 페이지 이름
    hero.insertAdjacentHTML('beforeend',`<div class="pmeta"><div class="wrap"><div><b>${room?pad(room[0]):'–'}</b><span>${room?room[1]+' 공간에서 들어옴':'Main'}</span></div><div><b>${i<0?'–':pad(gi()+1)}<small>/ ${pad(GN)}</small></b><span>${i<0?'VISIT':ORDER[i][1]}</span></div><div><b>${pad(document.querySelectorAll('main>section').length)}</b><span>이 페이지의 구역</span></div><div><a href="${nx[2]}"><b>${nx[1]}</b><span>다음 페이지</span></a></div></div></div>`);
    // 히어로 오른쪽: D안 메인과 같은 건물 모형. 들어온 방이 켜져 있고, 누르면 그 방으로 돌아갑니다.
    const cv=document.createElement('canvas');cv.className='room';cv.setAttribute('aria-hidden','true');hero.prepend(cv);
    const cx=cv.getContext('2d');let W=0,H=0,mx=.5,sx=.5;
    const ROOMS=[[0,0,6,3],[0,3,3,6],[3,3,6,6],[6,2,10,6],[6,6,10,9],[3,6,6,9],[0,6,3,9]];
    const NAMES=['MAIN','ABOUT','SERVICE','TECHNOLOGY','GROWTH','NEWSROOM','CONTACT'];
    const STOPS=[[3.5,1.5],[1.5,4.5],[4.5,4.5],[8.5,4.5],[8.5,7.5],[4.5,7.5],[1.5,7.5]];
    const DOORS=['z:3:0','z:1:3','x:3:4','x:6:4','z:8:6','x:6:7','x:3:7'];
    const segs={};
    ROOMS.forEach(r=>{for(let x=r[0];x<r[2];x++){segs['z:'+x+':'+r[1]]=1;segs['z:'+x+':'+r[3]]=1;}for(let z=r[1];z<r[3];z++){segs['x:'+r[0]+':'+z]=1;segs['x:'+r[2]+':'+z]=1;}});
    DOORS.forEach(d=>{delete segs[d];});
    const SEG=Object.keys(segs).map(k=>{const p=k.split(':'),x=+p[1],z=+p[2];return p[0]==='z'?{a:[x,z],b:[x+1,z],ax:'z'}:{a:[x,z],b:[x,z+1],ax:'x'};});
    const cur=room?room[0]-1:0;
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    function size(){const r=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0);}
    function draw(){
      sx+=(mx-sx)*.08;
      const narrow=W<860,f=H*1.6,ox=W*(narrow?.5:.71),oy=H*(narrow?.56:.52);
      const D=Math.max(1250*f/(H*(narrow?.9:.62)),1250*f/(W*(narrow?.92:.5)));
      const yaw=(-32+(sx-.5)*14)*Math.PI/180,el=40*Math.PI/180,cy=Math.cos(yaw),sn=Math.sin(yaw),ce=Math.cos(el),se=Math.sin(el),WH=110;
      const S=(ux,uz,y)=>{y=y||0;const dx=(ux-5)*100,dz=(uz-4.5)*100,x1=dx*cy-dz*sn,z1=dx*sn+dz*cy,Z=-y*se+z1*ce+D;return [ox+x1*f/Z,oy-(y*ce+z1*se)*f/Z,Z];};
      const fill=(p,st)=>{cx.beginPath();p.forEach((q,k)=>k?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]));cx.closePath();cx.fillStyle=st;cx.fill();};
      const ln=(a,b,st,lw)=>{cx.beginPath();cx.moveTo(a[0],a[1]);cx.lineTo(b[0],b[1]);cx.strokeStyle=st;cx.lineWidth=lw||1;cx.stroke();};
      cx.clearRect(0,0,W,H);
      const floors=ROOMS.map(r=>[S(r[0],r[1]),S(r[2],r[1]),S(r[2],r[3]),S(r[0],r[3])]);
      cx.save();cx.shadowColor='rgba(20,24,28,.2)';cx.shadowBlur=50*(devicePixelRatio||1);cx.shadowOffsetY=26*(devicePixelRatio||1);floors.forEach(q=>fill(q,'#fff'));cx.restore();
      floors.forEach((q,k)=>{fill(q,'#fff');if(k===cur)fill(q,'rgba(255,0,77,.13)');});
      hits=floors;
      // 촬영 동선
      cx.beginPath();[[3.5,-1.3],[3.5,0],[3.5,1.5],[1.5,1.5],[1.5,4.5],[8.5,4.5],[8.5,7.5],[1.5,7.5]].forEach((p,k)=>{const q=S(p[0],p[1],1);k?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]);});
      cx.strokeStyle='rgba(255,0,77,.9)';cx.lineWidth=1.8;cx.stroke();
      // 벽: 먼 것부터
      SEG.map(s=>{const p=[S(s.a[0],s.a[1]),S(s.b[0],s.b[1]),S(s.b[0],s.b[1],WH),S(s.a[0],s.a[1],WH)];return {s,p,z:(p[0][2]+p[1][2])/2};}).sort((a,b)=>b.z-a.z).forEach(o=>{
        const gh=.2+.8*Math.max(0,Math.min(1,(o.z-(D-190))/150));
        fill(o.p,'rgba('+(o.s.ax==='z'?'252,252,251':'228,228,226')+','+gh.toFixed(3)+')');
        ln(o.p[3],o.p[2],'rgba(11,13,15,'+(.25+.65*gh).toFixed(3)+')',1.4);ln(o.p[0],o.p[1],'rgba(11,13,15,'+(.3*gh).toFixed(3)+')',1);
        ln(o.p[0],o.p[3],'rgba(11,13,15,'+(.18+.3*gh).toFixed(3)+')',1);
      });
      // 방 표시
      cx.textBaseline='middle';cx.textAlign='left';
      const QS=STOPS.map(st=>S(st[0],st[1],WH*.5+30));
      QS.forEach((q,k)=>{if(k===cur)return;
        cx.beginPath();cx.arc(q[0],q[1],19,0,6.2832);cx.fillStyle='rgba(11,13,15,.08)';cx.fill();
        cx.beginPath();cx.arc(q[0],q[1],12,0,6.2832);cx.fillStyle='rgba(38,41,44,.94)';cx.fill();
        cx.strokeStyle='#fff';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(q[0]-5,q[1]);cx.lineTo(q[0]+5,q[1]);cx.moveTo(q[0],q[1]-5);cx.lineTo(q[0],q[1]+5);cx.stroke();
      });
      // 지금 방의 이름표: 다른 방의 + 표시를 가리지 않는 자리를 골라 맨 위에 그립니다
      {const q=QS[cur],label='0'+(cur+1)+'  '+NAMES[cur];cx.font='600 12px Poppins, sans-serif';
        const bw=cx.measureText(label).width+16,bh=24,c=[];
        [34,48,62].forEach(d=>{c.push([q[0]+8,q[1]-d],[q[0]-8-bw,q[1]-d],[q[0]-bw/2,q[1]-d]);});
        [10,24,38].forEach(d=>{c.push([q[0]+8,q[1]+d],[q[0]-8-bw,q[1]+d],[q[0]-bw/2,q[1]+d]);});
        c.push([q[0]+16,q[1]-bh/2],[q[0]-16-bw,q[1]-bh/2]);
        [78,96,116,140].forEach(d=>{c.push([q[0]-bw/2,q[1]-d],[q[0]+8,q[1]-d],[q[0]-8-bw,q[1]-d]);});
        [54,72,92].forEach(d=>{c.push([q[0]-bw/2,q[1]+d],[q[0]+8,q[1]+d],[q[0]-8-bw,q[1]+d]);});
        const n=(p,m)=>(p[0]<4||p[1]<4||p[0]+bw>W-4||p[1]+bh>H-4?9:0)+QS.filter((o,k)=>k!==cur&&o[0]>p[0]-m&&o[0]<p[0]+bw+m&&o[1]>p[1]-m&&o[1]<p[1]+bh+m).length;
        const p=c.find(v=>!n(v,22))||c.find(v=>!n(v,15))||c.slice().sort((u,v)=>n(u,13)-n(v,13))[0];
        {const ex=Math.max(p[0]+6,Math.min(p[0]+bw-6,q[0])),ey=p[1]+bh<q[1]?p[1]+bh:p[1];if(Math.abs(ey-q[1])>14)ln([q[0],q[1]],[ex,ey],'#0B0D0F',1.4);}
        cx.fillStyle='#0B0D0F';cx.fillRect(p[0],p[1],bw,bh);cx.fillStyle='#fff';cx.fillText(label,p[0]+8,p[1]+12);
        cx.beginPath();cx.arc(q[0],q[1],7,0,6.2832);cx.fillStyle='#FF004D';cx.fill();cx.lineWidth=2;cx.strokeStyle='#fff';cx.stroke();}
      if(!still&&Math.abs(mx-sx)>.001)requestAnimationFrame(draw);else live=false;
    }
    let live=false,hits=[];const kick=()=>{if(still){sx=mx;draw();}else if(!live){live=true;requestAnimationFrame(draw);}};
    size();sx=mx;draw();
    addEventListener('resize',()=>{size();sx=mx;draw();});
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{sx=mx;draw();});
    hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;kick();});
    // 모형의 방을 누르면 메인의 그 방으로
    const inside=(pt,poly)=>{let c=false;for(let a=0,b=poly.length-1;a<poly.length;b=a++){const p=poly[a],q=poly[b];if((p[1]>pt[1])!==(q[1]>pt[1])&&pt[0]<(q[0]-p[0])*(pt[1]-p[1])/(q[1]-p[1])+p[0])c=!c;}return c;};
    const hitAt=e=>{const r=cv.getBoundingClientRect(),pt=[e.clientX-r.left,e.clientY-r.top];for(let k=0;k<hits.length;k++)if(inside(pt,hits[k]))return k;return -1;};
    cv.addEventListener('click',e=>{const k=hitAt(e);if(k>=0)location.href=home()+'#'+(k+1);});
    cv.addEventListener('pointermove',e=>{cv.style.cursor=hitAt(e)>=0?'pointer':'default';});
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
    document.querySelectorAll('.pacc-t').forEach(b=>b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',String(o));b.closest('.pacc').classList.toggle('open',o);}));
    const hero=document.querySelector('.phero'),pidx=document.querySelector('.pidx');
    if(hero&&pidx)hero.appendChild(pidx);
  }
  document.addEventListener('DOMContentLoaded',()=>{ try{decor();}catch(e){console.error(e);} try{ux();}catch(e){console.error(e);} });
})();
