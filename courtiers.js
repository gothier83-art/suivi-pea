/* Lecture des relevés d'opérations exportés par les courtiers (CSV).
   Les colonnes exactes ne sont pas publiées par les courtiers (voir ../recherche-formats-courtiers.md) :
   l'import reconnaît donc les noms de colonnes courants (français, anglais, allemand) et le type
   d'opération dans la colonne « type » ou dans le libellé. Tout est lu sur le téléphone, rien n'est envoyé. */
var Releve = (function(){
  var COURTIERS = [
    {id:'boursorama', nom:'Boursorama (BoursoBank)', mots:['boursorama','boursobank'], entetes:['dateoperation','datevaleur']},
    {id:'fortuneo', nom:'Fortuneo', mots:['fortuneo'], entetes:[]},
    {id:'traderepublic', nom:'Trade Republic', mots:['trade republic','traderepublic','saveback'], entetes:[]},
    {id:'boursedirect', nom:'Bourse Direct', mots:['bourse direct','boursedirect'], entetes:[]},
    {id:'cic', nom:'CIC', mots:['cic ', 'credit industriel', 'crédit industriel'], entetes:[]}
  ];
  var ALIAS = {
    date: ['date','dateoperation','dateop','datedoperation','dateexecution','datedexecution','dateexec','datenegociation','timestamp','datetime','datum','dateheure','bookingdate'],
    type: ['type','operation','typeoperation','typedoperation','sens','nature','transactiontype','typ','transaktion','categorie','category','evenement'],
    libelle: ['libelle','label','description','designation','intitule','titre','nom','name','instrument','produit','support','valeur','beschreibung','wertpapier','libelleoperation'],
    isin: ['isin','codeisin','isincode','codevaleur'],
    qte: ['quantite','qte','qty','quantity','shares','nombre','nbtitres','nombredetitres','nbtitre','anzahl','stuck','stueck','parts'],
    cours: ['cours','prix','price','prixunitaire','coursexecution','coursdexecution','prixexecution','kurs','shareprice','priceperunit'],
    montant: ['montantnet','montant','amount','montanteur','montantneteur','net','total','betrag','valeurnette','montantdevise','montantbrut'],
    frais: ['frais','fee','fees','commission','courtage','gebuhr','gebuehr','frais€','fraiseur']
  };
  var MOTS = {
    vente: ['vente','sell','verkauf','cession','rachat'],
    dividende: ['dividende','dividend','coupon','distribution','ausschuttung','ausschuettung','acompte sur dividende'],
    achat: ['achat','buy','kauf','souscription','savings plan','sparplan','plan d\'investissement','investissement programme','saveback','round up']
  };
  function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9€]/g,'')}
  function plat(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
  function num(s){if(s==null)return NaN;s=String(s).replace(/[\s  €$]/g,'').replace(/^\((.*)\)$/,'-$1');if(!s)return NaN;
    var c=s.lastIndexOf(','),p=s.lastIndexOf('.');
    if(c>=0&&p>=0){s=c>p?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'')}else if(c>=0){s=s.replace(/,/g,'.')}
    var v=parseFloat(s);return isNaN(v)?NaN:v}
  function dateIso(s){s=String(s||'').trim();var m;
    if((m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)))return m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0');
    if((m=s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})/))){var y=m[3].length===2?'20'+m[3]:m[3];return y+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0')}
    return null}
  function isinValide(s){if(!/^[A-Z]{2}[A-Z0-9]{9}[0-9]$/.test(s))return false;var d='';for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);d+=c>=65?String(c-55):s[i]}
    var sum=0,dbl=false;for(var j=d.length-1;j>=0;j--){var n=+d[j];if(dbl){n*=2;if(n>9)n-=9}sum+=n;dbl=!dbl}return sum%10===0}
  function decoupe(ligne,sep){var out=[],cur='',q=false;for(var i=0;i<ligne.length;i++){var c=ligne[i];
      if(q){if(c==='"'){if(ligne[i+1]==='"'){cur+='"';i++}else q=false}else cur+=c}
      else if(c==='"')q=true;else if(c===sep){out.push(cur);cur=''}else cur+=c}
    out.push(cur);return out.map(function(s){return s.trim()})}
  function typeDe(txt){txt=' '+plat(txt).replace(/[^a-z']+/g,' ')+' ';
    for(var k in MOTS){for(var i=0;i<MOTS[k].length;i++){var m=MOTS[k][i];
      if(new RegExp('(^|[^a-z])'+m.replace(/[.*+?^${}()|[\]\\']/g,'\\$&')+'([^a-z]|$)').test(txt))return k}}
    return null}
  function colonnes(h){var idx={};Object.keys(ALIAS).forEach(function(k){idx[k]=-1});
    var hs=h.map(norm);
    Object.keys(ALIAS).forEach(function(k){ // 1) nom exact
      for(var i=0;i<hs.length;i++){if(ALIAS[k].indexOf(hs[i])>=0&&!pris(i)){idx[k]=i;break}}});
    Object.keys(ALIAS).forEach(function(k){if(idx[k]>=0)return; // 2) nom qui commence par un alias
      for(var i=0;i<hs.length;i++){if(pris(i))continue;for(var j=0;j<ALIAS[k].length;j++){if(ALIAS[k][j].length>=3&&hs[i].indexOf(ALIAS[k][j])===0){idx[k]=i;return}}}});
    function pris(i){for(var k in idx)if(idx[k]===i)return true;return false}
    return idx}
  function courtier(texte,hs){var t=plat(texte.slice(0,4000));
    for(var i=0;i<COURTIERS.length;i++){var c=COURTIERS[i];if(c.mots.some(function(m){return t.indexOf(m)>=0}))return c}
    for(var j=0;j<COURTIERS.length;j++){var c2=COURTIERS[j];if(c2.entetes.length&&c2.entetes.every(function(e){return hs.indexOf(e)>=0}))return c2}
    return null}

  /* Lit un texte CSV. Renvoie {courtier, ops, ignorees, illisibles, details}. */
  function lire(texte){
    texte=String(texte||'').replace(/^﻿/,'');
    var brut=texte.split(/\r?\n/),lignes=brut.filter(function(x){var t=x.trim();return t&&t[0]!=='#'});
    var res={courtier:null,ops:[],ignorees:0,illisibles:0,details:[]};
    if(!lignes.length)return res;
    // ligne d'en-tête : la première qui contient « date » ou « isin »
    var hi=0;for(var i=0;i<Math.min(lignes.length,10);i++){var n=norm(lignes[i]);if(n.indexOf('date')>=0||n.indexOf('isin')>=0||n.indexOf('datum')>=0){hi=i;break}}
    var h=lignes[hi],cpt={';':(h.match(/;/g)||[]).length,',':(h.match(/,/g)||[]).length,'\t':(h.match(/\t/g)||[]).length};
    var sep=Object.keys(cpt).sort(function(a,b){return cpt[b]-cpt[a]})[0];
    var tete=decoupe(h,sep),idx=colonnes(tete),debut=hi+1;
    if(idx.date<0&&idx.isin<0){idx={date:0,type:-1,libelle:2,isin:1,qte:4,cours:-1,montant:3,frais:-1};debut=hi} // ancien format simple sans en-tête
    res.courtier=courtier(texte,tete.map(norm));
    var sansType=idx.type<0;
    for(var r=debut;r<lignes.length;r++){
      var c=decoupe(lignes[r],sep);if(c.length<2)continue;
      function v(k){return idx[k]>=0?c[idx[k]]:''}
      var d=dateIso(v('date'));
      var t=typeDe(v('type'))||typeDe(v('libelle'));
      if(!t&&sansType)t='achat';
      if(!t){res.ignorees++;res.details.push('ignorée : '+(v('type')||v('libelle')||lignes[r]).slice(0,40));continue}
      var isin=(v('isin')||'').toUpperCase().replace(/\s/g,'');
      if(!isinValide(isin)){var m=lignes[r].toUpperCase().match(/\b[A-Z]{2}[A-Z0-9]{9}\d\b/g)||[];isin='';for(var k=0;k<m.length;k++)if(isinValide(m[k])){isin=m[k];break}}
      var q=Math.abs(num(v('qte'))),cours=Math.abs(num(v('cours'))),frais=Math.abs(num(v('frais'))),mt=Math.abs(num(v('montant')));
      if(!(mt>0)&&q>0&&cours>0)mt=q*cours+(frais>0?(t==='vente'?-frais:frais):0);
      if(!d||!isin||!(mt>0)||(t!=='dividende'&&!(q>0))){res.illisibles++;res.details.push('illisible : '+lignes[r].slice(0,40));continue}
      var nom=v('libelle')||'';
      res.ops.push({type:t,date:d,isin:isin,nom:nom,montant:Math.round(mt*100)/100,qte:t==='dividende'?0:q});
    }
    return res}
  return {lire:lire,COURTIERS:COURTIERS,num:num,dateIso:dateIso,isinValide:isinValide,typeDe:typeDe};
})();
