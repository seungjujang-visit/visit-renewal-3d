// 입력 화면: 보내기 전에 빠진 곳을 그 자리에서 알려 줍니다. 시안이라 실제 전송은 하지 않습니다.
(function(){
  const f=document.getElementById('vform'),done=document.getElementById('vdone'),sum=document.getElementById('vsum');
  if(!f)return;
  const NAMES={name:'성명을',tel:'휴대폰 번호를',mail:'이메일 주소를',org:'회사/브랜드 명을'};
  const err=(id,msg)=>{const e=document.getElementById(id+'-e'),c=document.getElementById(id);if(e){e.textContent=msg||'';e.hidden=!msg;}if(c&&c.matches('input,textarea'))msg?c.setAttribute('aria-invalid','true'):c.removeAttribute('aria-invalid');return !msg;};
  const check=id=>{
    const c=document.getElementById(id);if(!c)return true;const v=(c.value||'').trim();
    if(id==='agree')return err(id,c.checked?'':'개인정보 수집 및 이용에 동의해 주세요.');
    if(c.required&&!v)return err(id,NAMES[id]+' 입력해 주세요.');
    if(id==='tel'&&v&&!/^[0-9+][0-9 -]{7,}$/.test(v))return err(id,'숫자와 - 만 써서 입력해 주세요. 예) 010-1234-5678');
    if(id==='mail'&&v&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))return err(id,'이메일 주소 형식을 확인해 주세요. 예) visit@gmail.com');
    return err(id,'');
  };
  const topic=()=>{const t=document.getElementById('topic');if(!t)return true;return err('topic',t.querySelector('input:checked')?'':'문의사항을 하나 이상 골라 주세요.');};
  const IDS=['name','tel','mail','org','agree'];
  // 틀린 곳은 입력을 마치고 나갈 때 알려 주고, 고치는 동안에는 바로 지웁니다
  IDS.forEach(id=>{const c=document.getElementById(id);if(!c)return;c.addEventListener(c.type==='checkbox'?'change':'blur',()=>check(id));c.addEventListener('input',()=>{if(c.getAttribute('aria-invalid')==='true')check(id);});});
  const t=document.getElementById('topic');if(t)t.addEventListener('change',topic);
  // 마케팅 수신: 위 항목을 고르면 아래 세 항목이 함께 바뀝니다
  const mkt=document.getElementById('mkt'),subs=[...document.querySelectorAll('.vsub input')];
  if(mkt){mkt.addEventListener('change',()=>subs.forEach(s=>{s.checked=mkt.checked;}));subs.forEach(s=>s.addEventListener('change',()=>{mkt.checked=subs.every(x=>x.checked);}));}
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const bad=IDS.filter(id=>!check(id));if(!topic())bad.splice(4,0,'topic');
    if(bad.length){sum.textContent='입력이 필요한 항목이 '+bad.length+'개 있습니다. 표시된 곳을 확인해 주세요.';sum.hidden=false;const first=bad[0]==='topic'?document.querySelector('#topic input'):document.getElementById(bad[0]);if(first)first.focus();return;}
    sum.hidden=true;f.hidden=true;done.hidden=false;done.focus();done.scrollIntoView({block:'center'});
  });
  document.getElementById('vagain').addEventListener('click',()=>{done.hidden=true;f.hidden=false;document.getElementById('name').focus();});
})();
