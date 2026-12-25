'use strict';
(function(){
  const locale=globalThis.MailDeskLocale;
  if(locale?.redirecting)return;
  const t=locale?.messages||{normal:'Buy MailDesk',offer:'Get early customer licence',pending:'Purchase — coming soon',pendingOffer:'Early reward — coming soon',count:n=>n+' of 25 rewards remaining',low:n=>'Only '+n+' of 25 rewards remaining!'};
  const price=locale?.formatPrice||(cents=>'€'+(cents/100).toFixed(2));
  const LIMIT=25;
  const NORMAL='https://windowsmith3.gumroad.com/l/ybjwam';
  const OFFER=NORMAL+'/EARLY25';
  const ENDPOINT='https://maildesk-early-reward.maildesk-windows.workers.dev/v1/early-bird';
  const root=document.documentElement;
  const promotion=document.getElementById('earlyReward');
  const current=document.getElementById('paidPrice');
  const regular=document.getElementById('regularPrice');
  const badge=document.getElementById('rewardBadge');
  const status=document.getElementById('rewardCount');
  const progress=document.getElementById('rewardMeter');
  const buy=document.getElementById('paidCheckout');
  const disabled=document.getElementById('paidPending');
  const sample=document.getElementById('rewardSample');
  const salesOpen=root.dataset.salesOpen==='true';
  // A local file is explicitly a design preview, never a live sale.
  const preview=location.protocol==='file:';
  let pending=false;
  function show(remaining){
    const active=Number.isInteger(remaining)&&remaining>=1&&remaining<=LIMIT;
    promotion.hidden=!active;regular.hidden=!active;badge.hidden=!active;
    current.textContent=price(active?1999:2499);
    if(active){
      status.textContent=remaining<=5?t.low(remaining):t.count(remaining);
      progress.value=LIMIT-remaining;
      progress.setAttribute('aria-valuetext',t.count(remaining));
      promotion.classList.toggle('low-stock',remaining<=5);
    }
    buy.href=active?OFFER:NORMAL;
    buy.textContent=active?t.offer:t.normal;
    buy.hidden=preview||!salesOpen;
    disabled.hidden=!buy.hidden;
    disabled.textContent=active?t.pendingOffer:t.pending;
  }
  async function check(){
    if(pending||!salesOpen||preview)return;
    pending=true;
    try{
      const response=await fetch(ENDPOINT,{method:'GET',mode:'cors',credentials:'omit',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(8500)});
      if(!response.ok)throw Error('Unavailable');
      const result=await response.json();
      show(result.status==='active'&&result.limit===LIMIT&&Number.isInteger(result.remaining)?result.remaining:null);
    }catch{show(null);}
    finally{pending=false;}
  }
  if(preview){
    sample.hidden=false;
    const param=new URLSearchParams(location.search).get('remaining');
    const count=param!==null&&/^(0|[1-9][0-9]?)$/.test(param)&&Number(param)<=LIMIT?Number(param):25;
    show(count);
  }else{
    sample.hidden=true;show(null);
    if(salesOpen){check();setInterval(()=>{if(!document.hidden)check();},30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check();});}
  }
})();
