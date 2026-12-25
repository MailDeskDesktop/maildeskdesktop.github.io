'use strict';
(function(){
  const langs=['en','nl','de','fr','es'];
  const root=document.documentElement;
  const lang=langs.includes(root.lang)?root.lang:'en';
  const base=root.dataset.languageEntry==='true'?'':'../';
  const page=['index.html','privacy.html','support.html','data-removal.html'].includes(root.dataset.page)?root.dataset.page:'index.html';
  const key='maildesk-website-language';
  const localeTags={en:'en-GB',nl:'nl-NL',de:'de-DE',fr:'fr-FR',es:'es-ES'};
  const messages={
    en:{normal:'Buy MailDesk',offer:'Get early customer licence',pending:'Purchase — coming soon',pendingOffer:'Early reward — coming soon',count:n=>n+' of 25 rewards remaining',low:n=>'Only '+n+' of 25 rewards remaining!'},
    nl:{normal:'MailDesk kopen',offer:'Koop de vroege-klantlicentie',pending:'Aankoop — binnenkort',pendingOffer:'Vroege-klantbeloning — binnenkort',count:n=>n+' van 25 beloningen beschikbaar',low:n=>'Nog maar '+n+' van 25 beloningen beschikbaar!'},
    de:{normal:'MailDesk kaufen',offer:'Frühkunden-Lizenz kaufen',pending:'Kauf — demnächst',pendingOffer:'Frühkunden-Angebot — demnächst',count:n=>n+' von 25 Lizenzen verfügbar',low:n=>'Nur noch '+n+' von 25 Lizenzen verfügbar!'},
    fr:{normal:'Acheter MailDesk',offer:'Profiter de l’offre de lancement',pending:'Achat — bientôt disponible',pendingOffer:'Offre de lancement — bientôt disponible',count:n=>n+' licence'+(n===1?'':'s')+' sur 25 '+(n===1?'restante':'restantes'),low:n=>'Plus que '+n+' licence'+(n===1?'':'s')+' sur 25 !'},
    es:{normal:'Comprar MailDesk',offer:'Obtener la licencia de lanzamiento',pending:'Compra — próximamente',pendingOffer:'Oferta de lanzamiento — próximamente',count:n=>n+' de 25 licencias restantes',low:n=>'¡Solo '+n+' de 25 licencias restantes!'}
  };
  function formatPrice(cents){return new Intl.NumberFormat(localeTags[lang],{style:'currency',currency:'EUR'}).format(cents/100);}
  function saved(){try{return localStorage.getItem(key);}catch{return null;}}
  function remember(value){try{localStorage.setItem(key,value);}catch{}}
  function destination(to){return base+to+'/'+page+location.search+location.hash;}
  function preferred(){
    const choice=saved();
    if(langs.includes(choice))return choice;
    const browserLanguages=navigator.languages?.length?navigator.languages:[navigator.language];
    for(const candidate of browserLanguages){const short=String(candidate||'').toLowerCase().split('-')[0];if(langs.includes(short))return short;}
    return 'en';
  }
  window.MailDeskLocale={lang,messages:messages[lang],formatPrice,redirecting:false};
  const selector=document.getElementById('siteLanguage');
  if(selector){selector.hidden=false;selector.value=lang;selector.addEventListener('change',()=>{if(langs.includes(selector.value)){remember(selector.value);window.MailDeskLocale.redirecting=true;location.assign(destination(selector.value));}});}
  if(root.dataset.languageEntry==='true'){
    const selected=preferred();
    if(selected!=='en'){window.MailDeskLocale.redirecting=true;location.replace(destination(selected));}
  }else{
    // Language-specific URLs work even when browser storage is blocked.
    remember(lang);
  }
})();
