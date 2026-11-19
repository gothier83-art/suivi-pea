/* Petite liste d'ETF courants et leur éligibilité au PEA.
   Relevé fait le 20/11/2026 à partir de :
   - DCA Tracker, « Liste des ETF éligibles au PEA, vérifiés », relevé du 14/10/2026 (chaque ligne renvoie au document de l'émetteur)
   - Finary, « Our selection of the best PEA-eligible ETFs » (2026)
   Ce sont des FAITS (éligible ou non), pas des conseils d'achat. La liste peut changer : toujours vérifier le DIC de l'émetteur. */
var SRC_DCA = {nom: "DCA Tracker, relevé du 14/10/2026 (d'après le document de l'émetteur)", url: "https://dcatracker.fr/etf-eligibles-pea"};
var SRC_DCA_NON = {nom: "DCA Tracker, liste des fonds non éligibles, relevé du 14/10/2026", url: "https://dcatracker.fr/etf-eligibles-pea#non-eligibles"};
var SRC_FIN = {nom: "Finary, liste des ETF éligibles au PEA (2026)", url: "https://finary.com/en/blog/bourse/etf/etf-pea"};
var ETFS = [
  // isin, mnémonique, nom, éligible (true/false), preuve, source
  ["LU1681043599","CW8","Amundi MSCI World Swap UCITS ETF EUR Acc",true,"Reporting mensuel Amundi, 30/09/2026",SRC_DCA],
  ["FR001400U5Q4","DCAM","Amundi PEA Monde (MSCI World) UCITS ETF Acc",true,"Reporting mensuel Amundi, 30/09/2026",SRC_DCA],
  ["LU2655993207","EWLD","Amundi MSCI World Swap UCITS ETF EUR Dist",true,"Reporting mensuel Amundi, 30/09/2026",SRC_DCA],
  ["IE0002XZSHO1","WPEA","iShares MSCI World Swap PEA UCITS ETF EUR (Acc)",true,"Fiche mensuelle iShares, 30/09/2026",SRC_DCA],
  ["IE00055B2JD3","WPEH","iShares MSCI World Swap PEA UCITS ETF Hedged EUR (Acc)",true,"DIC iShares, 09/04/2026",SRC_DCA],
  ["FR0011550185","ESE","BNP Paribas Easy S&P 500 UCITS ETF EUR C",true,"Reporting mensuel BNP Paribas AM, 30/09/2026",SRC_DCA],
  ["FR0013041530","ESEH","BNP Paribas Easy S&P 500 UCITS ETF EUR H",true,"Reporting mensuel BNP Paribas AM, 30/09/2026",SRC_DCA],
  ["FR0011871128","PSP5","Amundi PEA S&P 500 UCITS ETF Acc",true,"DIC Amundi, 06/08/2026",SRC_DCA],
  ["FR0011871136","PSPH","Amundi PEA S&P 500 UCITS ETF EUR Hedged Acc",true,"Reporting mensuel Amundi, 30/09/2026",SRC_DCA],
  ["FR0013412285","PE500","Amundi PEA S&P 500 Screened UCITS ETF Acc",true,"Reporting mensuel Amundi, 30/09/2026",SRC_DCA],
  ["IE000DQLYVB9","SPEA","iShares S&P 500 Swap PEA UCITS ETF EUR (Acc)",true,"DIC iShares, 09/04/2026",SRC_DCA],
  ["FR0011871110","PUST","Amundi PEA Nasdaq-100 UCITS ETF",true,"Liste Finary 2026",SRC_FIN],
  ["FR0013412020","PAEEM","Amundi PEA Emergent (MSCI Emerging) ESG Transition",true,"Liste Finary 2026",SRC_FIN],
  ["FR0013411980","PTPXE","Amundi PEA Japon (TOPIX) UCITS ETF EUR Acc",true,"Document de l'émetteur, relevé DCA Tracker",SRC_DCA],
  ["FR0011550193","ETZ","BNP Paribas Easy STOXX Europe 600 UCITS ETF EUR C",true,"Reporting mensuel BNP Paribas AM, 30/09/2026",SRC_DCA],
  ["FR0013412038","PCEU","Amundi PEA MSCI Europe UCITS ETF Acc",true,"Reporting mensuel Amundi, 30/09/2026",SRC_DCA],
  ["LU1681047236","C50","Amundi Core Euro STOXX 50 UCITS ETF EUR Acc",true,"Reporting mensuel Amundi, 30/09/2026",SRC_DCA],
  ["FR0007054358","MSE","Amundi EURO STOXX 50 II UCITS ETF Acc",true,"Reporting mensuel Amundi, 30/09/2026",SRC_DCA],
  ["IE00B53L3W79","CSX5","iShares Core EURO STOXX 50 UCITS ETF",true,"Liste Finary 2026",SRC_FIN],
  ["FR0013380607","CAC","Amundi CAC 40 UCITS ETF Acc",true,"Liste Finary 2026",SRC_FIN],
  ["FR0011869304","PMEH","Amundi PEA Immobilier Europe (FTSE EPRA/NAREIT) UCITS ETF Acc",true,"Reporting mensuel Amundi, 30/09/2026",SRC_DCA],
  ["IE00B4L5Y983","IWDA","iShares Core MSCI World UCITS ETF",false,"Cité comme non éligible au PEA",SRC_DCA_NON],
  ["IE00BK5BQT80","VWCE","Vanguard FTSE All-World UCITS ETF (Acc)",false,"Cité comme non éligible au PEA",SRC_DCA_NON]
].map(function(a){return {isin:a[0],tick:a[1],nom:a[2],pea:a[3],preuve:a[4],src:a[5]}});
