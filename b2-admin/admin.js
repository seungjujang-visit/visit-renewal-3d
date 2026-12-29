/* VISIT 관리자 시안 (F안). 서버 없이 화면에서만 동작합니다. */
(function(){
  const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const host=u=>{try{return new URL(u).host.replace(/^www\./,'');}catch(e){return '';}};
  let uid=1000;

  // ---------- 데이터: 뉴스는 홈페이지 시안과 같은 목록, 채용은 Team 페이지와 같은 공고 ----------
  const news=(typeof NEWS!=='undefined'?NEWS:[]).map((n,k)=>({id:++uid,date:n[0],title:n[1],url:n[2],thumb:n[3],main:k===0||k===1||k===4,open:true}));
  const jobs=[
    {id:++uid,title:'PM Lead',place:'서울',career:'경력',type:'정규직',team:'기업부설연구소',note:'5년 이상 · 포트폴리오',url:'https://visit-inc.notion.site/BE-33dfa1abe2508097804ad9849f289477',open:true},
    {id:++uid,title:'FE/React Native 하이브리드 앱 개발자',place:'서울',career:'경력',type:'정규직·계약직',team:'기업부설연구소',note:'3년 이상',url:'',open:false},
    {id:++uid,title:'CTO',place:'서울',career:'경력',type:'정규직·계약직',team:'기업부설연구소',note:'1년 이상',url:'',open:false},
    {id:++uid,title:'AI 엔지니어 인턴',place:'서울',career:'신입',type:'인턴',team:'기업부설연구소',note:'',url:'',open:false}
  ];
  // 문의 내역: 이름·연락처·회사는 모두 지어낸 예시
  const inbox=[
    {id:++uid,kind:'contact',date:'2026.12.15 16:42',name:'예시 김OO',phone:'010-0000-0001',email:'sample1@example.com',company:'예시 호텔앤리조트',types:['국내 제휴 및 협력 문의'],body:'객실과 부대시설을 360 VR로 촬영해 예약 페이지에 넣고 싶습니다.\n촬영 범위와 일정, 비용을 안내받을 수 있을까요?',mkt:true,status:'new',memo:''},
    {id:++uid,kind:'contact',date:'2026.12.14 11:05',name:'예시 이OO',phone:'010-0000-0002',email:'sample2@example.com',company:'Sample Ventures',types:['투자 문의'],body:'시리즈A 이후 후속 투자 일정이 있는지 궁금합니다. IR 자료를 받아볼 수 있을까요?',mkt:false,status:'new',memo:''},
    {id:++uid,kind:'contact',date:'2026.12.11 09:30',name:'예시 박OO',phone:'010-0000-0003',email:'sample3@example.com',company:'예시 전시디자인',types:['글로벌 제휴 및 협력 문의','기타 문의'],body:'싱가포르 전시 부스에 라운드픽 체험존을 함께 운영하는 방안을 논의하고 싶습니다.',mkt:true,status:'ing',memo:'12/12 담당자 배정, 화상 미팅 일정 조율 중'},
    {id:++uid,kind:'contact',date:'2026.12.03 14:18',name:'예시 최OO',phone:'010-0000-0004',email:'sample4@example.com',company:'예시 공유오피스',types:['국내 제휴 및 협력 문의'],body:'지점 3곳의 Virtual Tour 제작 견적을 요청드립니다.',mkt:false,status:'done',memo:'12/05 견적서 메일 발송 완료'},
    {id:++uid,kind:'coffee',date:'2026.12.15 10:12',name:'예시 정OO',phone:'010-0000-0005',email:'sample5@example.com',found:'링크드인',profile:'https://example.com/profile/sample5',when:'평일 오후 2시~5시',status:'new',memo:''},
    {id:++uid,kind:'coffee',date:'2026.12.09 19:40',name:'예시 한OO',phone:'010-0000-0006',email:'sample6@example.com',found:'원티드',profile:'https://example.com/profile/sample6',when:'화·목 저녁 7시 이후',status:'ing',memo:'12/18(목) 19:30 온라인 진행 확정'},
    {id:++uid,kind:'coffee',date:'2026.11.28 13:02',name:'예시 오OO',phone:'010-0000-0007',email:'sample7@example.com',found:'지인 소개',profile:'https://example.com/profile/sample7',when:'주말 오전',status:'done',memo:'12/02 진행 완료'}
  ];
  const ST={new:['신규','new'],ing:['처리 중','ing'],done:['완료','on']};
  const ui={news:{q:'',year:'',show:''},jobs:{show:''},inbox:{tab:'contact',status:'',q:''},refs:{tab:'case'},privacy:{lead:'',text:'',dirty:false}};

  // ---------- 공통 ----------
  let toastT;
  // 안내 띠. see=[메뉴, 화면]을 주면 "화면에서 보기" 버튼이 붙어, 방금 바꾼 위치의 미리보기를 바로 연다
  const PVDATA={news:()=>news,jobs:()=>jobs,refs:()=>({refs,logos}),stats:()=>stats,privacy:()=>{const c=polCur();return {lead:c.lead,text:c.text};}};
  function toast(t,see){
    const e=$('#toast');e.textContent='';
    const sp=document.createElement('span');sp.textContent=t;e.appendChild(sp);
    if(see){const b=document.createElement('button');b.type='button';b.textContent='화면에서 보기';
      b.addEventListener('click',()=>{toastOff();openPv(see[0],PVDATA[see[0]](),'저장한 내용을 반영한 화면입니다.',see[1]);});e.appendChild(b);}
    e.classList.add('on');toastHold(see?7000:2600);
  }
  let toastMs=2600;
  function toastHold(ms){toastMs=ms||toastMs;clearTimeout(toastT);toastT=setTimeout(toastOff,toastMs);}
  function toastOff(){clearTimeout(toastT);$('#toast').classList.remove('on');}
  ['mouseenter','focusin'].forEach(k=>$('#toast').addEventListener(k,()=>clearTimeout(toastT)));
  ['mouseleave','focusout'].forEach(k=>$('#toast').addEventListener(k,()=>toastHold()));
  const dlg=$('#dlg');
  function openDlg(html,onSubmit){
    dlg.innerHTML=html;
    const f=$('form',dlg);
    f.addEventListener('submit',e=>{e.preventDefault();if(onSubmit(f)!==false)dlg.close();});
    $$('[data-close]',dlg).forEach(b=>b.addEventListener('click',()=>dlg.close()));
    dlg.showModal();
    const first=$('input:not([type=hidden]),textarea,select',dlg);if(first)first.focus();
    return f;
  }
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
  function confirmDel(what,yes){
    openDlg(`<form novalidate><div class="dh"><h2 id="dlg-t">삭제할까요?</h2></div>
      <div class="db"><p style="margin:0">${esc(what)}</p><p style="margin:0;color:var(--t3);font-size:14px">삭제하면 목록에서 사라집니다.</p></div>
      <div class="df"><button type="button" class="btn" data-close>취소</button><button type="submit" class="btn danger">삭제</button></div></form>`,()=>{yes();});
  }
  // 필수 항목 검사: 빈 칸이면 그 아래에 안내를 띄우고 첫 칸으로 이동
  function check(f,rules){
    let bad=null;
    rules.forEach(([name,msg,test])=>{
      const el=f.elements[name],er=$('#e-'+name,f),v=el.value.trim();
      const ok=test?test(v):!!v;
      el.setAttribute('aria-invalid',ok?'false':'true');er.textContent=ok?'':msg;
      if(!ok&&!bad)bad=el;
    });
    if(bad){bad.focus();return false;}
    return true;
  }
  const row=(name,label,ctl,o)=>{o=o||{};return `<div class="row"><label for="f-${name}">${label}${o.req?'<span class="req" aria-hidden="true">*</span>':''}</label>${ctl}${o.hint?`<p class="hint" id="h-${name}">${o.hint}</p>`:''}<p class="err" id="e-${name}" role="alert"></p></div>`;};
  const inp=(name,val,o)=>{o=o||{};return `<input class="field" id="f-${name}" name="${name}" type="${o.type||'text'}" value="${esc(val)}"${o.ph?` placeholder="${esc(o.ph)}"`:''}${o.req?' aria-required="true"':''} aria-describedby="e-${name}${o.hint?' h-'+name:''}" autocomplete="off">`;};
  const sw=(name,on,label,dis)=>`<label class="sw"><input type="checkbox" name="${name}"${on?' checked':''}${dis?' disabled':''}><i aria-hidden="true"></i><span>${label}</span></label>`;

  // ---------- 뉴스 ----------
  function viewNews(){
    const u=ui.news,years=[...new Set(news.map(n=>n.date.slice(0,4)))].sort().reverse();
    const rows=news.filter(n=>(!u.year||n.date.startsWith(u.year))&&(!u.q||n.title.toLowerCase().includes(u.q.toLowerCase()))&&(!u.show||(u.show==='main'?n.main:u.show==='open'?n.open:!n.open)));
    const mainN=news.filter(n=>n.main).length;
    return `<div class="head"><div><h1>뉴스</h1><p>Newsroom 페이지와 메인 05 Newsroom 공간에 나오는 기사입니다. 메인에는 최대 3건이 나오고, 화면이 낮은 휴대폰에서는 앞의 2건만 나옵니다.</p></div>
      <div class="acts"><button type="button" class="btn" data-act="news-pv">화면 미리보기</button><button type="button" class="btn pri" data-act="news-new">뉴스 등록</button></div></div>
    <div class="bar">
      <div class="grow"><label class="sr" for="q-news">제목 검색</label><input class="field" id="q-news" type="search" placeholder="제목으로 검색" value="${esc(u.q)}"></div>
      <label class="sr" for="y-news">연도</label><select id="y-news"><option value="">전체 연도</option>${years.map(y=>`<option${u.year===y?' selected':''}>${y}</option>`).join('')}</select>
      <label class="sr" for="s-news">노출 상태</label><select id="s-news"><option value="">전체 상태</option><option value="main"${u.show==='main'?' selected':''}>메인 노출</option><option value="open"${u.show==='open'?' selected':''}>공개</option><option value="hide"${u.show==='hide'?' selected':''}>비공개</option></select>
      <span class="cnt" aria-live="polite">${rows.length}건 · 메인 노출 ${mainN}/3</span>
    </div>
    <div class="card">${rows.length?`<table><thead><tr><th scope="col">날짜</th><th scope="col">제목</th><th scope="col">메인 노출</th><th scope="col">상태</th><th scope="col"><span class="sr">관리</span></th></tr></thead><tbody>
      ${rows.map(n=>`<tr><td class="date">${esc(n.date)}</td>
        <td><a class="tt" href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.title)}<span class="sr"> (새 창에서 열림)</span><small>${esc(host(n.url))}</small></a></td>
        <td data-l="메인 노출"><label class="sw"><input type="checkbox" data-act="news-main" data-id="${n.id}"${n.main?' checked':''} aria-label="${esc(n.title)} 메인 노출"><i aria-hidden="true"></i></label></td>
        <td data-l="상태"><span class="chip${n.open?' on':''}">${n.open?'공개':'비공개'}</span></td>
        <td class="act"><button type="button" class="btn sm" data-act="news-edit" data-id="${n.id}">수정<span class="sr">: ${esc(n.title)}</span></button><button type="button" class="btn sm danger" data-act="news-del" data-id="${n.id}">삭제<span class="sr">: ${esc(n.title)}</span></button></td></tr>`).join('')}
      </tbody></table>`:'<p class="empty">조건에 맞는 뉴스가 없습니다.</p>'}</div>`;
  }
  function newsForm(n){
    const isNew=!n;n=n||{date:today(),title:'',url:'',thumb:'',main:false,open:true};
    const full=news.filter(x=>x.main&&x.id!==n.id).length>=3;
    openDlg(`<form novalidate><div class="dh"><h2 id="dlg-t">${isNew?'뉴스 등록':'뉴스 수정'}</h2></div><div class="db">
      ${row('title','제목',inp('title',n.title,{req:1}),{req:1})}
      <div class="two">${row('date','보도 날짜',inp('date',n.date,{req:1,ph:'2026.12.16',hint:1}),{req:1,hint:'예) 2026.12.16'})}
      ${row('thumb','썸네일 이미지 주소',inp('thumb',n.thumb,{ph:'https://'}))}</div>
      ${row('url','기사 링크',inp('url',n.url,{req:1,ph:'https://',type:'url'}),{req:1})}
      <div class="row"><span class="lb">노출</span>${sw('open',n.open,'홈페이지에 공개')}${sw('main',n.main,'메인 Newsroom 공간에 노출',full&&!n.main)}${full&&!n.main?'<p class="hint">메인 노출이 이미 3건입니다. 다른 기사의 메인 노출을 끄면 켤 수 있습니다.</p>':''}</div>
    </div><div class="df"><button type="button" class="btn left" data-draft>미리보기</button><button type="button" class="btn" data-close>취소</button><button type="submit" class="btn pri">${isNew?'등록':'저장'}</button></div></form>`,f=>{
      if(!check(f,[['title','제목을 입력해 주세요.'],['date','날짜를 2026.12.16 형식으로 입력해 주세요.',v=>/^\d{4}\.\d{2}\.\d{2}$/.test(v)],['url','https:// 로 시작하는 기사 링크를 입력해 주세요.',v=>/^https?:\/\/.+/.test(v)]]))return false;
      const d={title:f.title.value.trim(),date:f.date.value.trim(),url:f.url.value.trim(),thumb:f.thumb.value.trim(),open:f.open.checked,main:f.main.checked&&f.open.checked};
      if(isNew)news.push(Object.assign({id:++uid},d));else Object.assign(n,d);
      news.sort((a,b)=>b.date.localeCompare(a.date));
      render();toast(isNew?'뉴스를 등록했습니다.':'뉴스를 저장했습니다.',d.open?['news',d.main?'main':'list']:null);
    });
    $('[data-draft]',dlg).addEventListener('click',()=>{
      const f=$('form',dlg),d={id:n.id||-1,title:f.title.value.trim()||'(제목 없음)',date:f.date.value.trim(),url:f.url.value.trim()||'#',thumb:f.thumb.value.trim(),open:f.open.checked,main:f.main.checked&&f.open.checked};
      const list=news.filter(x=>x.id!==d.id).concat([d]).sort((a,b)=>b.date.localeCompare(a.date));
      openPv('news',list,'저장하지 않은 입력 내용을 반영한 화면입니다.',d.main?'main':'list');
    });
  }

  // ---------- 채용 공고 ----------
  const jobMeta=j=>[j.place,j.career,j.type,j.team,j.note].filter(Boolean).join(' · ');
  function viewJobs(){
    const u=ui.jobs,rows=jobs.filter(j=>!u.show||(u.show==='open'?j.open:!j.open));
    return `<div class="head"><div><h1>채용 공고</h1><p>Team 페이지의 채용 목록에 나오는 공고입니다. 마감한 공고는 목록에 남고 링크만 닫힙니다.</p></div>
      <div class="acts"><button type="button" class="btn" data-act="job-pv">화면 미리보기</button><button type="button" class="btn pri" data-act="job-new">공고 등록</button></div></div>
    <div class="bar"><label class="sr" for="s-jobs">채용 상태</label><select id="s-jobs"><option value="">전체 상태</option><option value="open"${u.show==='open'?' selected':''}>채용 중</option><option value="closed"${u.show==='closed'?' selected':''}>마감</option></select>
      <span class="cnt" aria-live="polite">${rows.length}건 · 채용 중 ${jobs.filter(j=>j.open).length}건</span></div>
    <div class="card">${rows.length?`<table><thead><tr><th scope="col">포지션</th><th scope="col">상태</th><th scope="col">채용 중</th><th scope="col">공고 링크</th><th scope="col"><span class="sr">관리</span></th></tr></thead><tbody>
      ${rows.map(j=>`<tr><td><span class="tt">${esc(j.title)}<small>${esc(jobMeta(j))}</small></span></td>
        <td data-l="상태"><span class="chip${j.open?' on':''}">${j.open?'채용 중':'마감'}</span></td>
        <td data-l="채용 중"><label class="sw"><input type="checkbox" data-act="job-open" data-id="${j.id}"${j.open?' checked':''} aria-label="${esc(j.title)} 채용 중"><i aria-hidden="true"></i></label></td>
        <td data-l="공고 링크">${j.url?`<a href="${esc(j.url)}" target="_blank" rel="noopener" style="text-decoration:underline;text-underline-offset:3px">${esc(host(j.url))}<span class="sr"> (새 창에서 열림)</span></a>`:'<span class="sub">없음</span>'}</td>
        <td class="act"><button type="button" class="btn sm" data-act="job-edit" data-id="${j.id}">수정<span class="sr">: ${esc(j.title)}</span></button><button type="button" class="btn sm danger" data-act="job-del" data-id="${j.id}">삭제<span class="sr">: ${esc(j.title)}</span></button></td></tr>`).join('')}
      </tbody></table>`:'<p class="empty">조건에 맞는 공고가 없습니다.</p>'}</div>`;
  }
  function jobForm(j){
    const isNew=!j;j=j||{title:'',place:'서울',career:'경력',type:'정규직',team:'기업부설연구소',note:'',url:'',open:true};
    const sel=(name,val,opts)=>`<select class="field" id="f-${name}" name="${name}">${opts.map(o=>`<option${o===val?' selected':''}>${o}</option>`).join('')}</select>`;
    openDlg(`<form novalidate><div class="dh"><h2 id="dlg-t">${isNew?'공고 등록':'공고 수정'}</h2></div><div class="db">
      ${row('title','포지션',inp('title',j.title,{req:1,ph:'예) 백엔드 개발자'}),{req:1})}
      <div class="two">${row('place','근무지',inp('place',j.place))}${row('team','소속',inp('team',j.team))}</div>
      <div class="two">${row('career','경력 구분',sel('career',j.career,['신입','경력','신입·경력']))}${row('type','고용 형태',sel('type',j.type,['정규직','계약직','정규직·계약직','인턴']))}</div>
      ${row('note','추가 조건',inp('note',j.note,{ph:'예) 3년 이상 · 포트폴리오'}))}
      ${row('url','공고 링크',inp('url',j.url,{ph:'https://',type:'url',hint:1}),{hint:'노션 등 공고 상세 페이지 주소입니다. 채용 중인 공고는 꼭 필요합니다.'})}
      <div class="row"><span class="lb">상태</span>${sw('open',j.open,'채용 중')}</div>
    </div><div class="df"><button type="button" class="btn left" data-draft>미리보기</button><button type="button" class="btn" data-close>취소</button><button type="submit" class="btn pri">${isNew?'등록':'저장'}</button></div></form>`,f=>{
      const open=f.open.checked;
      if(!check(f,[['title','포지션 이름을 입력해 주세요.'],['url',open?'채용 중인 공고는 https:// 로 시작하는 공고 링크가 필요합니다.':'https:// 로 시작하는 주소를 입력해 주세요.',v=>open?/^https?:\/\/.+/.test(v):(!v||/^https?:\/\/.+/.test(v))]]))return false;
      const d={};['title','place','team','career','type','note','url'].forEach(k=>d[k]=f.elements[k].value.trim());d.open=open;
      if(isNew)jobs.unshift(Object.assign({id:++uid},d));else Object.assign(j,d);
      render();toast(isNew?'공고를 등록했습니다.':'공고를 저장했습니다.',['jobs','team']);
    });
    $('[data-draft]',dlg).addEventListener('click',()=>{
      const f=$('form',dlg),d={id:j.id||-1};['title','place','team','career','type','note','url'].forEach(k=>d[k]=f.elements[k].value.trim());d.title=d.title||'(포지션 없음)';d.open=f.open.checked;
      const list=isNew?[d].concat(jobs):jobs.map(x=>x.id===d.id?d:x);
      openPv('jobs',list,'저장하지 않은 입력 내용을 반영한 화면입니다.');
    });
  }

  // ---------- 문의 내역 ----------
  function viewInbox(){
    const u=ui.inbox,all=inbox.filter(m=>m.kind===u.tab);
    const rows=all.filter(m=>(!u.status||m.status===u.status)&&(!u.q||(m.name+' '+(m.company||'')+' '+m.email).toLowerCase().includes(u.q.toLowerCase())));
    const nNew=k=>inbox.filter(m=>m.kind===k&&m.status==='new').length;
    const c=u.tab==='contact';
    return `<div class="head"><div><h1>문의 내역</h1><p>홈페이지의 1:1 문의하기와 커피챗 신청 폼으로 들어온 내용입니다.</p></div></div>
    <div class="bar">
      <div class="tabs" role="tablist" aria-label="문의 종류">
        <button type="button" role="tab" data-tab="contact" aria-selected="${c}">1:1 문의${nNew('contact')?` · 신규 ${nNew('contact')}`:''}</button>
        <button type="button" role="tab" data-tab="coffee" aria-selected="${!c}">커피챗 신청${nNew('coffee')?` · 신규 ${nNew('coffee')}`:''}</button>
      </div>
      <div class="grow"><label class="sr" for="q-inbox">이름·회사·이메일 검색</label><input class="field" id="q-inbox" type="search" placeholder="${c?'이름, 회사, 이메일로 검색':'이름, 이메일로 검색'}" value="${esc(u.q)}"></div>
      <label class="sr" for="s-inbox">처리 상태</label><select id="s-inbox"><option value="">전체 상태</option>${Object.keys(ST).map(k=>`<option value="${k}"${u.status===k?' selected':''}>${ST[k][0]}</option>`).join('')}</select>
      <span class="cnt" aria-live="polite">${rows.length}건</span>
    </div>
    <div class="card">${rows.length?`<table><thead><tr><th scope="col">접수</th><th scope="col">${c?'이름 · 회사':'이름'}</th><th scope="col">${c?'문의 종류':'알게 된 경로'}</th><th scope="col">상태</th><th scope="col"><span class="sr">관리</span></th></tr></thead><tbody>
      ${rows.map(m=>`<tr><td class="date">${esc(m.date)}</td>
        <td><button type="button" class="tt" data-act="msg-open" data-id="${m.id}">${esc(m.name)}<small>${esc(c?m.company:m.email)}</small></button></td>
        <td data-l="${c?'문의 종류':'경로'}">${esc(c?m.types.map(t=>t.replace(' 문의','')).join(', '):m.found)}</td>
        <td data-l="상태"><span class="chip ${ST[m.status][1]}">${ST[m.status][0]}</span></td>
        <td class="act"><button type="button" class="btn sm" data-act="msg-open" data-id="${m.id}">자세히<span class="sr">: ${esc(m.name)}</span></button></td></tr>`).join('')}
      </tbody></table>`:'<p class="empty">조건에 맞는 내역이 없습니다.</p>'}</div>`;
  }
  function msgForm(m){
    const c=m.kind==='contact';
    openDlg(`<form novalidate><div class="dh"><h2 id="dlg-t">${c?'1:1 문의':'커피챗 신청'} · ${esc(m.name)}</h2><span class="chip ${ST[m.status][1]}">${ST[m.status][0]}</span></div><div class="db">
      <dl class="info"><dt>접수</dt><dd>${esc(m.date)}</dd>
        ${c?`<dt>회사/브랜드</dt><dd>${esc(m.company)}</dd>`:''}
        <dt>휴대폰</dt><dd>${esc(m.phone)}</dd><dt>이메일</dt><dd>${esc(m.email)}</dd>
        ${c?`<dt>문의 종류</dt><dd>${esc(m.types.join(', '))}</dd><dt>마케팅 수신</dt><dd>${m.mkt?'동의':'동의 안 함'}</dd>`
           :`<dt>알게 된 경로</dt><dd>${esc(m.found)}</dd><dt>프로필 링크</dt><dd>${esc(m.profile)}</dd><dt>가능한 시간</dt><dd>${esc(m.when)}</dd>`}
      </dl>
      ${c?`<div class="row"><span class="lb">내용</span><p class="msg">${esc(m.body)}</p></div>`:''}
      <div class="row"><span class="lb" id="st-l">처리 상태</span><div class="seg" role="radiogroup" aria-labelledby="st-l">${Object.keys(ST).map(k=>`<label><input type="radio" name="status" value="${k}"${m.status===k?' checked':''}><span>${ST[k][0]}</span></label>`).join('')}</div></div>
      <div class="row"><label for="f-memo">처리 메모</label><textarea class="field" id="f-memo" name="memo" placeholder="담당자, 답변 내용, 다음 일정 등을 적어 두세요.">${esc(m.memo)}</textarea><p class="hint">관리자만 보는 메모입니다.</p></div>
    </div><div class="df"><button type="button" class="btn danger left" data-del>삭제</button><button type="button" class="btn" data-close>닫기</button><button type="submit" class="btn pri">저장</button></div></form>`,f=>{
      m.status=f.status.value;m.memo=f.memo.value.trim();render();toast('처리 상태와 메모를 저장했습니다.');
    });
    $('[data-del]',dlg).addEventListener('click',()=>{dlg.close();confirmDel(`${m.name} 님의 ${c?'1:1 문의':'커피챗 신청'}`,()=>{inbox.splice(inbox.indexOf(m),1);render();toast('내역을 삭제했습니다.');});});
  }

  // ---------- 레퍼런스: 고객 사례와 고객사 로고 (Reference 페이지와 같은 내용) ----------
  const refs=(typeof REFS!=='undefined'?REFS:[]).map(r=>({id:++uid,title:r[0],sub:r[1],date:r[2],thumb:r[3],open:true}));
  // 로고 이름은 시안 데이터에 없어 번호로 채운 임시 이름
  const logos=(typeof LOGOS!=='undefined'?LOGOS:[]).map((s,k)=>({id:++uid,src:s,name:'고객사 '+(k+1)}));
  const logoSrc=s=>/^(https?:)?\/\//.test(s)?s:'../f-plan-360/sub/'+s;
  function viewRefs(){
    const c=ui.refs.tab==='case';
    return `<div class="head"><div><h1>레퍼런스</h1><p>Reference 페이지에 나오는 고객 사례와 고객사 로고입니다. 목록 순서대로 화면에 나옵니다.</p></div>
      <div class="acts"><button type="button" class="btn" data-act="ref-pv">화면 미리보기</button><button type="button" class="btn pri" data-act="${c?'ref-new':'logo-new'}">${c?'사례 등록':'로고 등록'}</button></div></div>
    <div class="bar"><div class="tabs" role="tablist" aria-label="레퍼런스 종류">
        <button type="button" role="tab" data-rtab="case" aria-selected="${c}">고객 사례 · ${refs.length}</button>
        <button type="button" role="tab" data-rtab="logo" aria-selected="${!c}">고객사 로고 · ${logos.length}</button></div>
      <span class="cnt" aria-live="polite">${c?`공개 ${refs.filter(r=>r.open).length}건`:`${logos.length}개`}</span></div>
    ${c?`<div class="card">${refs.length?`<table><thead><tr><th scope="col">사례</th><th scope="col">시기</th><th scope="col">공개</th><th scope="col"><span class="sr">관리</span></th></tr></thead><tbody>
      ${refs.map((r,k)=>`<tr><td><span class="withthumb">${r.thumb?`<img class="thumb" src="${esc(r.thumb)}" alt="" loading="lazy">`:'<span class="thumb"></span>'}<span class="tt">${esc(r.title)}<small>${esc(r.sub)}</small></span></span></td>
        <td class="date" data-l="시기">${esc(r.date)||'<span class="sub">없음</span>'}</td>
        <td data-l="공개"><label class="sw"><input type="checkbox" data-act="ref-open" data-id="${r.id}"${r.open?' checked':''} aria-label="${esc(r.title)} 공개"><i aria-hidden="true"></i></label></td>
        <td class="act"><button type="button" class="btn sm" data-act="ref-up" data-id="${r.id}"${k===0?' disabled':''}>위로<span class="sr">: ${esc(r.title)}</span></button><button type="button" class="btn sm" data-act="ref-down" data-id="${r.id}"${k===refs.length-1?' disabled':''}>아래로<span class="sr">: ${esc(r.title)}</span></button><button type="button" class="btn sm" data-act="ref-edit" data-id="${r.id}">수정<span class="sr">: ${esc(r.title)}</span></button><button type="button" class="btn sm danger" data-act="ref-del" data-id="${r.id}">삭제<span class="sr">: ${esc(r.title)}</span></button></td></tr>`).join('')}
      </tbody></table>`:'<p class="empty">등록된 사례가 없습니다.</p>'}</div>`
    :(logos.length?`<ul class="logos">${logos.map((l,k)=>`<li><span class="lchip"><img src="${esc(logoSrc(l.src))}" alt=""></span><b>${esc(l.name)}</b>
        <span class="lact"><button type="button" class="btn sm" data-act="logo-up" data-id="${l.id}"${k===0?' disabled':''}>앞으로<span class="sr">: ${esc(l.name)}</span></button><button type="button" class="btn sm" data-act="logo-down" data-id="${l.id}"${k===logos.length-1?' disabled':''}>뒤로<span class="sr">: ${esc(l.name)}</span></button><button type="button" class="btn sm danger" data-act="logo-del" data-id="${l.id}">삭제<span class="sr">: ${esc(l.name)}</span></button></span></li>`).join('')}</ul>`
      :'<div class="card"><p class="empty">등록된 로고가 없습니다.</p></div>')}`;
  }
  function refForm(r){
    const isNew=!r;r=r||{title:'',sub:'',date:'',thumb:'',open:true};
    openDlg(`<form novalidate><div class="dh"><h2 id="dlg-t">${isNew?'사례 등록':'사례 수정'}</h2></div><div class="db">
      ${row('title','제목',inp('title',r.title,{req:1}),{req:1})}
      ${row('sub','한 줄 소개',inp('sub',r.sub,{req:1}),{req:1})}
      <div class="two">${row('date','시기',inp('date',r.date,{ph:'2024.08',hint:1}),{hint:'예) 2024.08 또는 2021. 비워 둘 수 있습니다.'})}
      ${row('thumb','대표 이미지 주소',inp('thumb',r.thumb,{ph:'https://'}))}</div>
      <div class="row"><span class="lb">노출</span>${sw('open',r.open,'Reference 페이지에 공개')}</div>
    </div><div class="df"><button type="button" class="btn left" data-draft>미리보기</button><button type="button" class="btn" data-close>취소</button><button type="submit" class="btn pri">${isNew?'등록':'저장'}</button></div></form>`,f=>{
      if(!check(f,[['title','제목을 입력해 주세요.'],['sub','한 줄 소개를 입력해 주세요.'],['date','2024.08 또는 2024 형식으로 입력해 주세요.',v=>!v||/^\d{4}(\.\d{2}){0,2}$/.test(v)]]))return false;
      const d={title:f.title.value.trim(),sub:f.sub.value.trim(),date:f.date.value.trim(),thumb:f.thumb.value.trim(),open:f.open.checked};
      if(isNew)refs.unshift(Object.assign({id:++uid},d));else Object.assign(r,d);
      render();toast(isNew?'사례를 등록했습니다.':'사례를 저장했습니다.',d.open?['refs','case']:null);
    });
    $('[data-draft]',dlg).addEventListener('click',()=>{
      const f=$('form',dlg),d={id:r.id||-1,title:f.title.value.trim()||'(제목 없음)',sub:f.sub.value.trim(),date:f.date.value.trim(),thumb:f.thumb.value.trim(),open:f.open.checked};
      openPv('refs',{refs:isNew?[d].concat(refs):refs.map(x=>x.id===d.id?d:x),logos},'저장하지 않은 입력 내용을 반영한 화면입니다.','case');
    });
  }
  function logoForm(){
    openDlg(`<form novalidate><div class="dh"><h2 id="dlg-t">로고 등록</h2></div><div class="db">
      ${row('name','고객사 이름',inp('name','',{req:1}),{req:1,hint:'화면에는 나오지 않고, 관리와 대체 텍스트에 씁니다.'})}
      ${row('src','로고 이미지 주소',inp('src','',{req:1,ph:'https://'}),{req:1,hint:'어두운 바탕 위에 놓이므로 밝은 색 로고를 권합니다.'})}
    </div><div class="df"><button type="button" class="btn" data-close>취소</button><button type="submit" class="btn pri">등록</button></div></form>`,f=>{
      if(!check(f,[['name','고객사 이름을 입력해 주세요.'],['src','https:// 로 시작하는 이미지 주소를 입력해 주세요.',v=>/^https?:\/\/.+/.test(v)]]))return false;
      logos.push({id:++uid,name:f.elements.name.value.trim(),src:f.src.value.trim()});render();toast('로고를 등록했습니다.',['refs','logo']);
    });
  }
  function move(arr,id,by,act){
    const k=arr.findIndex(x=>x.id===+id),t=k+by;if(t<0||t>=arr.length)return;
    arr.splice(t,0,arr.splice(k,1)[0]);render();toast('순서를 바꿨습니다.',['refs',act.indexOf('logo')===0?'logo':'case']);
    const b=$('[data-act="'+act+'"][data-id="'+id+'"]');if(b&&!b.disabled)b.focus();
  }

  // ---------- 메인 수치: 메인 04 Team 공간의 숫자 4개 ----------
  const stats=[{label:'누적 콘텐츠 · 2026 Q1',value:'1,219',unit:'만건'},{label:'누적 투자금액',value:'11',unit:'억+'},{label:'작년도 대비 성장률',value:'130',unit:'%'},{label:'국내 민간 지도 공급',value:'최초',unit:''}];
  function viewStats(){
    return `<form id="stats-form" novalidate><div class="head"><div><h1>메인 수치</h1><p>메인 04 Team 공간에 나오는 숫자 4개입니다. 항목 이름에 기준 시점을 함께 적을 수 있습니다.</p></div>
      <div class="acts"><button type="button" class="btn" data-act="stat-pv">화면 미리보기</button><button type="submit" class="btn pri">저장</button></div></div>
    <div class="sgrid">${stats.map((s,k)=>`<fieldset class="card scard"><legend class="sr">수치 ${k+1}</legend>
      <p class="sbig" aria-hidden="true"><b data-sv="${k}">${esc(s.value)}</b><span data-su="${k}">${esc(s.unit)}</span><small data-sl="${k}">${esc(s.label)}</small></p>
      ${row('label'+k,'항목 이름',inp('label'+k,s.label,{req:1}),{req:1})}
      <div class="two">${row('value'+k,'값',inp('value'+k,s.value,{req:1}),{req:1})}${row('unit'+k,'단위',inp('unit'+k,s.unit,{ph:'없으면 비워 두기'}))}</div>
    </fieldset>`).join('')}</div></form>`;
  }
  const statsFromForm=f=>stats.map((s,k)=>({label:f.elements['label'+k].value.trim(),value:f.elements['value'+k].value.trim(),unit:f.elements['unit'+k].value.trim()}));

  // ---------- 개인정보 처리방침: 본문은 시안의 처리방침 페이지에서 읽어 옴 ----------
  const policy={ready:false,versions:[]};
  const polCur=()=>policy.versions.find(v=>v.current);
  function polHtml(text){
    let prev='';
    return text.split('\n').map(l=>{
      if(!l.trim())return '';
      let h;
      if(l.startsWith('### ')){const t=l.slice(4).trim();h='<h3'+(t.startsWith('개인정보 보호 책임자')?' class="strong"':(prev==='p'&&/^(가\.|①)/.test(t)?' class="gap"':''))+'>'+esc(t)+'</h3>';prev='h';}
      else if(l.startsWith('## ')){h='<h2>'+esc(l.slice(3).trim())+'</h2>';prev='h';}
      else{h=/^\s+- /.test(l)?'<p class="li2">'+esc(l.replace(/^\s+- /,''))+'</p>':l.startsWith('- ')?'<p class="li">'+esc(l.slice(2))+'</p>':'<p>'+esc(l.trim())+'</p>';prev='p';}
      return h;
    }).join('\n');
  }
  fetch('../f-plan-360/sub/privacy.html').then(r=>r.ok?r.text():Promise.reject()).then(t=>{
    const d=new DOMParser().parseFromString(t,'text/html'),lead=d.querySelector('.phero .lead');
    const lines=[...d.querySelectorAll('article.prose > *')].map(e=>{
      const x=e.textContent.trim();
      return e.tagName==='H2'?'\n## '+x:e.tagName==='H3'?'### '+x:e.classList.contains('li2')?'  - '+x:e.classList.contains('li')?'- '+x:x;
    });
    const text=lines.join('\n').trim(),m=text.match(/시행일자\s*:\s*(\d{4})년\s*(\d{2})월\s*(\d{2})일/);
    policy.versions=[{id:++uid,date:m?m[1]+'.'+m[2]+'.'+m[3]:'',note:'홈페이지 시안에 실린 내용',lead:lead?lead.textContent.trim():'',text,current:true}];
  }).catch(()=>{policy.versions=[{id:++uid,date:'',note:'',lead:'',text:'',current:true}];policy.failed=true;})
    .then(()=>{policy.ready=true;const c=polCur();ui.privacy={lead:c.lead,text:c.text,dirty:false};if(route()==='privacy')render();});
  function viewPrivacy(){
    if(!policy.ready)return `<div class="head"><div><h1>개인정보 처리방침</h1></div></div><div class="card"><p class="empty">본문을 불러오는 중입니다.</p></div>`;
    const u=ui.privacy,cur=polCur(),old=policy.versions.filter(v=>!v.current);
    return `<div class="head"><div><h1>개인정보 처리방침</h1><p>홈페이지 하단의 개인정보 처리방침 페이지 본문입니다. 내용이 바뀌면 새 버전으로 등록해 이전 내용을 남겨 두세요.</p></div>
      <div class="acts"><button type="button" class="btn" data-act="pol-pv">화면 미리보기</button><button type="button" class="btn" data-act="pol-save">현재 버전에 저장</button><button type="button" class="btn pri" data-act="pol-new">새 버전으로 등록</button></div>
      <p class="acthint"><b>현재 버전에 저장</b>은 시행 중인 내용을 그 자리에서 고치고, <b>새 버전으로 등록</b>은 지금 내용을 이전 버전으로 남긴 뒤 새 시행본으로 올립니다.</p></div>
    ${policy.failed?'<p class="notice" role="alert">시안의 처리방침 본문을 불러오지 못했습니다. 빈 상태에서 시작합니다.</p>':''}
    <div class="pol"><div class="card pad">
        <div class="row"><label for="pol-lead">첫 안내문</label><textarea class="field" id="pol-lead" style="min-height:96px">${esc(u.lead)}</textarea></div>
        <div class="row"><label for="pol-text">본문</label><textarea class="field mono" id="pol-text" aria-describedby="pol-h" spellcheck="false">${esc(u.text)}</textarea>
          <p class="hint" id="pol-h">줄 맨 앞에 <code>## </code>은 큰 제목, <code>### </code>은 작은 제목, <code>- </code>은 글머리표입니다. 두 칸 띄운 <code>- </code>은 들여쓴 항목이고, 그 밖의 줄은 일반 문단입니다.</p></div>
        <p class="state" aria-live="polite" id="pol-state">${u.dirty?'저장하지 않은 수정이 있습니다.':'저장된 내용과 같습니다.'}</p>
      </div>
      <div class="card pad"><h2 class="h2">버전 기록</h2>
        <ul class="vlist">${policy.versions.map(v=>{const st=v.base?polStat(polOps(v.base,v)):null;return `<li><span><b>${esc(v.date||'시행일자 없음')}</b><small>${esc(v.note||'')}</small>${st?`<small class="vstat">추가 ${st.add}줄 · 삭제 ${st.del}줄 · ${esc(v.base.date)} 대비</small>`:''}</span><span class="chip${v.current?' on':''}">${v.current?'시행 중':'이전'}</span>
          ${v.base||!v.current?`<span class="lact">${v.base?`<button type="button" class="btn sm" data-act="pol-diff" data-id="${v.id}">변경 내용 보기<span class="sr">: ${esc(v.date)} 버전</span></button>`:''}${v.current?'':`<button type="button" class="btn sm" data-act="pol-load" data-id="${v.id}">불러오기<span class="sr">: ${esc(v.date)} 버전</span></button><button type="button" class="btn sm danger" data-act="pol-del" data-id="${v.id}">삭제<span class="sr">: ${esc(v.date)} 버전</span></button>`}</span>`:''}</li>`;}).join('')}</ul>
        ${old.length?'':'<p class="hint" style="margin-top:12px">이전 버전이 없습니다. 새 버전으로 등록하면 지금 시행 중인 내용이 이전 버전으로 남고, 무엇이 바뀌었는지 함께 기록됩니다.</p>'}
      </div></div>`;
  }
  // --- 버전 비교: 줄 단위로 이전 시행본과 달라진 곳을 찾는다 (규칙 계산, AI 아님) ---
  const polDoc=v=>['첫 안내문: '+(v.lead||'').trim()].concat((v.text||'').split('\n').map(l=>l.replace(/\s+$/,'')).filter(l=>l.trim()));
  function polOps(a,b){
    a=polDoc(a);b=polDoc(b);
    const n=a.length,m=b.length,dp=Array.from({length:n+1},()=>new Uint16Array(m+1));
    for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=a[i]===b[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
    const out=[];let i=0,j=0;
    while(i<n&&j<m){if(a[i]===b[j]){out.push(['=',a[i]]);i++;j++;}else if(dp[i+1][j]>=dp[i][j+1])out.push(['-',a[i++]]);else out.push(['+',b[j++]]);}
    while(i<n)out.push(['-',a[i++]]);while(j<m)out.push(['+',b[j++]]);
    return out;
  }
  const polStat=ops=>({add:ops.filter(o=>o[0]==='+').length,del:ops.filter(o=>o[0]==='-').length});
  // 변경 요약 초안: "2번 항목 1줄 수정" 식으로 항목별로 센다
  function polSummary(ops){
    const secs=[],by={};let sec='첫 안내문',d=0,a=0;
    const flush=()=>{if(!d&&!a)return;if(!by[sec]){by[sec]={mod:0,add:0,del:0};secs.push(sec);}const k=Math.min(d,a);by[sec].mod+=k;by[sec].add+=a-k;by[sec].del+=d-k;d=0;a=0;};
    ops.forEach(o=>{
      const h=o[1].match(/^## (\d+)\./),isLead=o[1].indexOf('첫 안내문: ')===0;
      if(o[0]==='='){flush();if(h)sec=h[1]+'번 항목';else if(!isLead&&sec==='첫 안내문')sec='본문';return;}
      if(h){if(sec!==h[1]+'번 항목'){flush();sec=h[1]+'번 항목';}}
      else if(!isLead&&sec==='첫 안내문'){flush();sec='본문';}
      if(o[0]==='-')d++;else a++;
    });flush();
    return secs.map(k=>{const v=by[k],p=[];if(v.mod)p.push(v.mod+'줄 수정');if(v.add)p.push(v.add+'줄 추가');if(v.del)p.push(v.del+'줄 삭제');return k+' '+p.join('·');}).join(', ');
  }
  function diffHtml(ops){
    const show=new Set();
    ops.forEach((o,k)=>{if(o[0]!=='='){show.add(k);if(k>0)show.add(k-1);if(k<ops.length-1)show.add(k+1);}});
    let h='',last=-1;
    ops.forEach((o,k)=>{
      if(!show.has(k))return;
      if(last>=0&&k>last+1)h+='<li class="skip" aria-hidden="true">⋯</li>';
      last=k;
      h+=o[0]==='='?`<li class="same"><span>${esc(o[1])}</span></li>`:`<li class="${o[0]==='+'?'add':'del'}"><b>${o[0]==='+'?'추가':'삭제'}</b><span>${esc(o[1])}</span></li>`;
    });
    return h?`<ul class="diff">${h}</ul>`:'<p class="hint">달라진 곳이 없습니다.</p>';
  }
  function polNew(){
    const cur=polCur(),draft={lead:ui.privacy.lead,text:ui.privacy.text};
    if(!draft.text.trim()){toast('본문이 비어 있어 등록할 수 없습니다.');return;}
    const ops=polOps(cur,draft),st=polStat(ops);
    if(!st.add&&!st.del){toast('시행 중인 내용과 달라진 곳이 없어 새 버전으로 등록할 수 없습니다.');return;}
    openDlg(`<form novalidate><div class="dh"><h2 id="dlg-t">새 버전으로 등록</h2></div><div class="db">
      <p style="margin:0;font-size:14px;color:var(--t2)">지금 편집 창의 내용이 새 시행본이 되고, 시행 중이던 내용은 이전 버전으로 남습니다.</p>
      ${row('date','시행일자',inp('date',today(),{req:1,ph:'2026.12.16',hint:1}),{req:1,hint:`예) 2026.12.16 · 시행 중인 버전(${esc(cur.date)})보다 이후 날짜`})}
      ${row('note','변경 요약',inp('note',polSummary(ops),{hint:1}),{hint:'달라진 곳을 세어 자동으로 채운 초안입니다. 읽어 보고 고쳐 주세요. 실제 구현에서는 이 칸을 AI가 문장으로 요약해 채웁니다.'})}
      <div class="row"><span class="lb">${esc(cur.date||'이전')} 시행본과 달라진 곳 · 추가 ${st.add}줄, 삭제 ${st.del}줄</span>${diffHtml(ops)}</div>
    </div><div class="df"><button type="button" class="btn" data-close>취소</button><button type="submit" class="btn pri">등록</button></div></form>`,f=>{
      const dOk=/^\d{4}\.\d{2}\.\d{2}$/.test(f.date.value.trim()),dCur=/^\d{4}\.\d{2}\.\d{2}$/.test(cur.date||'');
      if(!check(f,[['date',dOk?`시행 중인 버전(${cur.date})보다 이후 날짜로 입력해 주세요.`:'시행일자를 2026.12.16 형식으로 입력해 주세요.',v=>dOk&&(!dCur||v>cur.date)]]))return false;
      cur.current=false;
      policy.versions.unshift({id:++uid,date:f.date.value.trim(),note:f.note.value.trim(),lead:draft.lead,text:draft.text,current:true,base:{date:cur.date,lead:cur.lead,text:cur.text}});
      policy.versions.sort((a,b)=>(b.current-a.current)||b.date.localeCompare(a.date));
      ui.privacy.dirty=false;render();toast('새 버전을 등록했습니다.',['privacy','privacy']);
    });
  }
  function polDiff(v){
    const ops=polOps(v.base,v),st=polStat(ops);
    openDlg(`<form novalidate><div class="dh"><h2 id="dlg-t">${esc(v.date)} 시행본에서 바뀐 내용</h2><span class="chip${v.current?' on':''}">${v.current?'시행 중':'이전'}</span></div><div class="db">
      <dl class="info"><dt>비교 대상</dt><dd>${esc(v.base.date||'이전')} 시행본</dd><dt>변경 요약</dt><dd>${esc(v.note||'없음')}</dd><dt>달라진 줄</dt><dd>추가 ${st.add}줄, 삭제 ${st.del}줄</dd></dl>
      ${diffHtml(ops)}
    </div><div class="df"><button type="button" class="btn pri" data-close>닫기</button></div></form>`,()=>{});
  }

  // ---------- 화면 미리보기: 같은 저장소의 시안 페이지를 띄우고 어드민 내용을 그 위에 반영 ----------
  const pv=$('#pv');
  const PV={news:[['main','메인 Newsroom 공간'],['list','Newsroom 페이지']],jobs:[['team','Team 페이지 채용 목록']],refs:[['case','Reference 페이지 · 고객 사례'],['logo','Reference 페이지 · 고객사 로고']],stats:[['stat','메인 Team 공간']],privacy:[['privacy','개인정보 처리방침 페이지']]};
  const SIZE={pc:[1360,800],mo:[375,740]};
  let pvS=null;
  function openPv(kind,data,note,view){
    pvS={kind,data,note:note||'',view:view||PV[kind][0][0],dev:innerWidth<700?'mo':'pc'};
    drawPv();if(!pv.open)pv.showModal();pvFit();
  }
  function pvSrc(){
    const s=pvS;
    if(s.view==='main')return (s.dev==='mo'?'../f-plan-360/mobile.html':'../f-plan-360/index.html')+'#6';
    if(s.view==='stat')return (s.dev==='mo'?'../f-plan-360/mobile.html':'../f-plan-360/index.html')+'#5';
    return {list:'../f-plan-360/sub/news.html',team:'../f-plan-360/sub/team.html',case:'../f-plan-360/sub/reference.html',logo:'../f-plan-360/sub/reference.html',privacy:'../f-plan-360/sub/privacy.html'}[s.view];
  }
  function drawPv(){
    const s=pvS,views=PV[s.kind];
    pv.innerHTML=`<div class="pvh"><h2 id="pv-t">화면 미리보기</h2>
      ${views.length>1?`<div class="tabs" role="tablist" aria-label="미리볼 화면">${views.map(v=>`<button type="button" role="tab" data-pview="${v[0]}" aria-selected="${s.view===v[0]}">${v[1]}</button>`).join('')}</div>`:`<span class="chip">${views[0][1]}</span>`}
      <div class="tabs" role="tablist" aria-label="화면 폭"><button type="button" role="tab" data-pdev="pc" aria-selected="${s.dev==='pc'}">데스크톱</button><button type="button" role="tab" data-pdev="mo" aria-selected="${s.dev==='mo'}">모바일</button></div>
      <button type="button" class="btn sm sp" data-pclose>닫기</button></div>
      <p class="pvn">${s.note?esc(s.note)+' ':''}이 창 안에서만 바뀌어 보이고, 실제 공개 페이지는 바뀌지 않습니다.</p>
      <div class="pvb"><div class="pvf"><iframe title="${esc(views.find(v=>v[0]===s.view)[1])} 미리보기" src="${pvSrc()}"></iframe></div></div>`;
    const fr=$('iframe',pv);
    fr.addEventListener('load',()=>{try{pvPatch(fr);}catch(e){console.error(e);}});
    pvFit();
  }
  function pvFit(){
    if(!pvS||!pv.open&&!pv.isConnected)return;
    const box=$('.pvb',pv),wrap=$('.pvf',pv),fr=$('iframe',pv);if(!box)return;
    if(box.clientWidth<40)return;
    const [W,H]=SIZE[pvS.dev],k=Math.min(1,(box.clientWidth-32)/W,(box.clientHeight-32)/H);
    fr.style.width=W+'px';fr.style.height=H+'px';fr.style.transform='scale('+k+')';
    wrap.style.width=Math.floor(W*k)+'px';wrap.style.height=Math.floor(H*k)+'px';
  }
  function pvPatch(fr){
    const s=pvS,d=fr.contentDocument,w=fr.contentWindow;
    if(s.view==='main'){
      const mains=s.data.filter(n=>n.open&&n.main).slice(0,3);
      const cards=[...d.querySelectorAll('.w-flat[data-st="5"] a')].filter(a=>/^\s*\d{4}\.\d\d\.\d\d/.test(a.textContent));
      cards.forEach((a,k)=>{
        const n=mains[k];
        if(!n){a.style.display='none';return;}
        const sp=a.querySelectorAll(':scope > span');
        a.href=n.url;sp[0].firstChild.nodeValue=n.date;sp[1].textContent=n.title;
      });
      w.dispatchEvent(new w.Event('visit-refit'));  // 제목 길이가 바뀌었으니 모바일 글자 크기를 다시 맞춤
    }else if(s.view==='list'){
      w.__pv=s.data.filter(n=>n.open).map(n=>[n.date,n.title,n.url,n.thumb]);
      w.eval("NEWS.length=0;NEWS.push(...window.__pv);year='전체';shown=STEP;"
        +"yb.innerHTML=['전체',...new Set(NEWS.map(n=>n[0].slice(0,4)))].map(y=>'<button type=\"button\" aria-pressed=\"'+(y==='전체')+'\">'+y+'</button>').join('');"
        +"list.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.style.visibility='hidden';},true);render();");
      d.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));
      const y=d.getElementById('years');if(y)w.scrollTo(0,y.getBoundingClientRect().top+w.scrollY-110);
    }else if(s.view==='stat'){
      const dl=[...d.querySelectorAll('dl')].find(x=>x.querySelectorAll('dt').length>=4);if(!dl)return;
      [...dl.children].forEach((div,k)=>{
        const v=s.data[k],dt=div.querySelector('dt'),dd=div.querySelector('dd');if(!v||!dt||!dd)return;
        let sp=dd.querySelector('span');
        dt.textContent=v.label;
        if(dd.firstChild&&dd.firstChild.nodeType===3)dd.firstChild.nodeValue=v.value;else dd.insertBefore(d.createTextNode(v.value),dd.firstChild);
        if(sp){sp.textContent=v.unit;sp.style.display=v.unit?'':'none';}
        else if(v.unit){const ref=dl.querySelector('dd span');sp=d.createElement('span');if(ref)sp.style.cssText=ref.style.cssText;sp.textContent=v.unit;dd.appendChild(sp);}
      });
    }else if(s.view==='case'||s.view==='logo'){
      w.__pr=s.data.refs.filter(r=>r.open).map(r=>[r.title,r.sub,r.date,r.thumb]);
      w.__pl=s.data.logos.map(l=>l.src);
      w.eval("REFS.length=0;REFS.push(...window.__pr);LOGOS.length=0;LOGOS.push(...window.__pl);"
        +"document.getElementById('refs').innerHTML=REFS.map(refCard).join('');"
        +"var h=Math.ceil(LOGOS.length/2);fillLogos('row1',LOGOS);fillLogos('row2',LOGOS.slice(h).concat(LOGOS.slice(0,h)));");
      d.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));
      d.getElementById('refs').addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.style.visibility='hidden';},true);
      const t=d.getElementById(s.view==='logo'?'row1':'refs');if(t)w.scrollTo(0,t.getBoundingClientRect().top+w.scrollY-(s.view==='logo'?260:130));
    }else if(s.view==='privacy'){
      const lead=d.querySelector('.phero .lead'),art=d.querySelector('article.prose');
      if(lead)lead.textContent=s.data.lead;
      if(art)art.innerHTML=polHtml(s.data.text);
    }else{
      const ul=d.querySelector('ul.jobs');if(!ul)return;
      ul.innerHTML=s.data.map(j=>j.open
        ?`<li><a href="${esc(j.url||'#')}" target="_blank" rel="noopener"><span class="st">채용 중</span><span class="tt">${esc(j.title)}<small>${esc(jobMeta(j))}</small></span><span class="ar">→</span></a></li>`
        :`<li><div class="closed"><span class="st off">마감</span><span class="tt">${esc(j.title)}<small>${esc(jobMeta(j))}</small></span><span class="ar"></span></div></li>`).join('');
      d.querySelectorAll('.rv').forEach(e=>e.classList.add('in'));
      w.scrollTo(0,ul.getBoundingClientRect().top+w.scrollY-(pvS.dev==='mo'?200:260));
    }
  }
  pv.addEventListener('click',e=>{
    if(e.target===pv||e.target.closest('[data-pclose]')){pv.close();return;}
    const v=e.target.closest('[data-pview]'),dv=e.target.closest('[data-pdev]');
    if(v){pvS.view=v.dataset.pview;drawPv();$('[data-pview="'+pvS.view+'"]',pv).focus();}
    else if(dv){pvS.dev=dv.dataset.pdev;drawPv();$('[data-pdev="'+pvS.dev+'"]',pv).focus();}
  });
  pv.addEventListener('close',()=>{if(pv.open)return;pv.innerHTML='';pvS=null;});  // 닫자마자 다시 연 경우에는 비우지 않음
  addEventListener('resize',()=>{if(pvS)pvFit();});

  // ---------- 화면 그리기와 동작 ----------
  function today(){const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'.'+p(d.getMonth()+1)+'.'+p(d.getDate());}
  const VIEWS={news:viewNews,jobs:viewJobs,inbox:viewInbox,refs:viewRefs,stats:viewStats,privacy:viewPrivacy},TITLES={news:'뉴스',jobs:'채용 공고',inbox:'문의 내역',refs:'레퍼런스',stats:'메인 수치',privacy:'개인정보 처리방침'};
  const route=()=>{const h=location.hash.slice(1);return VIEWS[h]?h:'news';};
  function render(keep){
    const r=route(),main=$('#main');
    const act=document.activeElement,fid=keep&&act&&act.id,pos=fid&&act.selectionStart;
    main.innerHTML=VIEWS[r]();
    document.title=TITLES[r]+' · VISIT 관리자 — F안 시안';
    $$('[data-nav]').forEach(a=>a.dataset.nav===r?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    const curNav=$('[data-nav][aria-current="page"]'),side=$('.side');if(curNav&&side.scrollWidth>side.clientWidth)side.scrollLeft=curNav.offsetLeft-(side.clientWidth-curNav.offsetWidth)/2;
    $('[data-count="news"]').textContent=news.length;$('[data-count="jobs"]').textContent=jobs.filter(j=>j.open).length||'';
    const nn=inbox.filter(m=>m.status==='new').length;$('[data-count="inbox"]').textContent=nn||'';
    $('[data-count="inbox"]').setAttribute('aria-label',nn?'신규 '+nn+'건':'');
    if(fid){const e=document.getElementById(fid);if(e){e.focus();try{e.setSelectionRange(pos,pos);}catch(x){}}}
  }
  const byId=(arr,id)=>arr.find(x=>x.id===+id);
  $('#main').addEventListener('click',e=>{
    const rt=e.target.closest('[data-rtab]');if(rt){ui.refs.tab=rt.dataset.rtab;render();$('[data-rtab="'+ui.refs.tab+'"]').focus();return;}
    const tab=e.target.closest('[data-tab]');if(tab){ui.inbox.tab=tab.dataset.tab;ui.inbox.q='';ui.inbox.status='';render();$('[data-tab="'+ui.inbox.tab+'"]').focus();return;}
    const b=e.target.closest('button[data-act]');if(!b)return;
    const a=b.dataset.act,id=b.dataset.id;
    if(a==='news-pv')openPv('news',news);
    else if(a==='job-pv')openPv('jobs',jobs);
    else if(a==='news-new')newsForm();
    else if(a==='news-edit')newsForm(byId(news,id));
    else if(a==='news-del'){const n=byId(news,id);confirmDel(n.title,()=>{news.splice(news.indexOf(n),1);render();toast('뉴스를 삭제했습니다.',['news','list']);});}
    else if(a==='job-new')jobForm();
    else if(a==='job-edit')jobForm(byId(jobs,id));
    else if(a==='job-del'){const j=byId(jobs,id);confirmDel(j.title+' 공고',()=>{jobs.splice(jobs.indexOf(j),1);render();toast('공고를 삭제했습니다.',['jobs','team']);});}
    else if(a==='msg-open')msgForm(byId(inbox,id));
    else if(a==='ref-pv')openPv('refs',{refs,logos},'',ui.refs.tab);
    else if(a==='ref-new')refForm();
    else if(a==='ref-edit')refForm(byId(refs,id));
    else if(a==='ref-del'){const r=byId(refs,id);confirmDel(r.title,()=>{refs.splice(refs.indexOf(r),1);render();toast('사례를 삭제했습니다.',['refs','case']);});}
    else if(a==='ref-up')move(refs,id,-1,a);
    else if(a==='ref-down')move(refs,id,1,a);
    else if(a==='logo-new')logoForm();
    else if(a==='logo-up')move(logos,id,-1,a);
    else if(a==='logo-down')move(logos,id,1,a);
    else if(a==='logo-del'){const l=byId(logos,id);confirmDel(l.name+' 로고',()=>{logos.splice(logos.indexOf(l),1);render();toast('로고를 삭제했습니다.',['refs','logo']);});}
    else if(a==='stat-pv')openPv('stats',statsFromForm($('#stats-form')),'입력 칸의 내용을 그대로 반영한 화면입니다.');
    else if(a==='pol-pv')openPv('privacy',{lead:ui.privacy.lead,text:ui.privacy.text},ui.privacy.dirty?'저장하지 않은 수정을 반영한 화면입니다.':'');
    else if(a==='pol-save'){
      if(!ui.privacy.text.trim()){toast('본문이 비어 있어 저장할 수 없습니다.');$('#pol-text').focus();return;}
      const c=polCur();c.lead=ui.privacy.lead;c.text=ui.privacy.text;ui.privacy.dirty=false;render();toast('현재 버전에 저장했습니다.',['privacy','privacy']);
    }
    else if(a==='pol-new')polNew();
    else if(a==='pol-diff')polDiff(byId(policy.versions,id));
    else if(a==='pol-load'){const v=byId(policy.versions,id);ui.privacy={lead:v.lead,text:v.text,dirty:true};render();toast(v.date+' 버전을 편집 창에 불러왔습니다. 저장해야 반영됩니다.');}
    else if(a==='pol-del'){const v=byId(policy.versions,id);confirmDel(v.date+' 시행 버전',()=>{policy.versions.splice(policy.versions.indexOf(v),1);render();toast('이전 버전을 삭제했습니다.');});}
  });
  $('#main').addEventListener('change',e=>{
    const t=e.target,a=t.dataset.act;
    if(a==='ref-open'){const r=byId(refs,t.dataset.id);r.open=t.checked;render();toast(r.open?'Reference 페이지에 공개합니다.':'비공개로 바꿨습니다.',['refs','case']);const again=$('[data-act="ref-open"][data-id="'+r.id+'"]');if(again)again.focus();return;}
    if(a==='news-main'){
      const n=byId(news,t.dataset.id);
      if(t.checked&&news.filter(x=>x.main).length>=3){t.checked=false;toast('메인에는 3건까지 노출할 수 있습니다. 다른 기사를 먼저 꺼 주세요.');return;}
      if(t.checked&&!n.open){t.checked=false;toast('비공개 기사는 메인에 노출할 수 없습니다.');return;}
      n.main=t.checked;render();toast(n.main?'메인 Newsroom 공간에 노출합니다.':'메인 노출을 껐습니다.',['news','main']);
      const again=$('[data-act="news-main"][data-id="'+n.id+'"]');if(again)again.focus();
    }else if(a==='job-open'){
      const j=byId(jobs,t.dataset.id);
      if(t.checked&&!j.url){t.checked=false;toast('공고 링크가 없습니다. 수정에서 링크를 넣은 뒤 다시 켜 주세요.');return;}
      j.open=t.checked;render();toast(j.open?'채용 중으로 바꿨습니다.':'마감으로 바꿨습니다.',['jobs','team']);
      const again=$('[data-act="job-open"][data-id="'+j.id+'"]');if(again)again.focus();
    }
    else if(t.id==='y-news'){ui.news.year=t.value;render(true);}
    else if(t.id==='s-news'){ui.news.show=t.value;render(true);}
    else if(t.id==='s-jobs'){ui.jobs.show=t.value;render(true);}
    else if(t.id==='s-inbox'){ui.inbox.status=t.value;render(true);}
  });
  $('#main').addEventListener('input',e=>{
    const t=e.target;
    if(t.id==='pol-lead'||t.id==='pol-text'){ui.privacy[t.id==='pol-lead'?'lead':'text']=t.value;ui.privacy.dirty=true;$('#pol-state').textContent='저장하지 않은 수정이 있습니다.';return;}
    const sm=t.name&&t.name.match(/^(label|value|unit)(\d)$/);
    if(sm&&t.form&&t.form.id==='stats-form'){$('[data-s'+{label:'l',value:'v',unit:'u'}[sm[1]]+'="'+sm[2]+'"]').textContent=t.value;return;}
    if(t.id==='q-news'){ui.news.q=t.value;render(true);}
    else if(t.id==='q-inbox'){ui.inbox.q=t.value;render(true);}
  });
  $('#main').addEventListener('submit',e=>{
    const f=e.target;if(f.id!=='stats-form')return;
    e.preventDefault();
    const rules=[];stats.forEach((s,k)=>{rules.push(['label'+k,'항목 이름을 입력해 주세요.'],['value'+k,'값을 입력해 주세요.']);});
    if(!check(f,rules))return;
    statsFromForm(f).forEach((v,k)=>Object.assign(stats[k],v));toast('메인 수치를 저장했습니다.',['stats','stat']);
  });
  addEventListener('hashchange',()=>{render();$('#main').focus();scrollTo(0,0);});
  render();
})();
