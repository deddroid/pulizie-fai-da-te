/* FONTI: tutte aperte e controllate a dicembre 2026 */
const S={
ac_test:{t:`Altroconsumo, test anticalcare spray, 23/11/2026: acido citrico al 20% primo con 78/100`,u:`https://www.altroconsumo.it/casa-energia/pulizie/news/test-anticalcare`},
ac_citrico:{t:`Altroconsumo, Acido citrico: che cos'è e come usarlo, 2025 (dosi; test su ammorbidente e brillantante)`,u:`https://www.altroconsumo.it/casa-energia/pulizie/consigli/acido-citrico`},
ac_calcare:{t:`Altroconsumo, Come eliminare il calcare (bollitore 30 g/l, macchina del caffè)`,u:`https://www.altroconsumo.it/casa-energia/pulizie/consigli/eliminare-il-calcare`},
ac_decalc:{t:`Altroconsumo, Decalcificanti per la macchina del caffè, 2025`,u:`https://www.altroconsumo.it/elettrodomestici/macchina-caffe/news/decalcificanti`},
ac_limone:{t:`Altroconsumo, Limone e aceto: aceto meno efficace dell'acido citrico; con il bicarbonato si annullano`,u:`https://www.altroconsumo.it/casa-energia/pulizie/consigli/limone-e-aceto`},
ac_lavatrice:{t:`Altroconsumo, Come pulire la lavatrice, 2024`,u:`https://www.altroconsumo.it/elettrodomestici/lavatrici/consigli/come-pulire-la-lavatrice`},
ac_sgr:{t:`Altroconsumo, Sgrassatori naturali e fai da te, 2024 (ricette provate in laboratorio)`,u:`https://www.altroconsumo.it/casa-energia/pulizie/consigli/sgrassatori-naturali-e-fai-da-te`},
ac_fdt:{t:`Altroconsumo, Detersivi fai da te, 2023`,u:`https://www.altroconsumo.it/casa-energia/pulizie/speciali/detersivi-fai-da-te`},
ac_vetri:{t:`Altroconsumo, Come scegliere i detergenti per vetri`,u:`https://www.altroconsumo.it/casa-energia/detergenti-vetri/ceme-scegliere`},
ac_forno:{t:`Altroconsumo, Come pulire il forno, 2025`,u:`https://www.altroconsumo.it/elettrodomestici/forni/consigli/come-pulire-il-forno`},
ac_smacch:{t:`Altroconsumo, test di 19 smacchiatori in polvere, 2022`,u:`https://www.altroconsumo.it/elettrodomestici/lavatrici/news/smacchiatori`},
ac_marsiglia:{t:`Altroconsumo, Sapone di Marsiglia: usi e limiti, 2022`,u:`https://www.altroconsumo.it/casa-energia/pulizie/consigli/sapone-di-marsiglia-usi-e-benefici`},
ac_ecoball:{t:`Altroconsumo, test ecoball e palline per asciugatrice, 2021`,u:`https://www.altroconsumo.it/casa-energia/pulizie/news/ecoball-e-palline-asciugatrice`},
which_kettle:{t:`Which?, How to descale a kettle, 2026`,u:`https://www.which.co.uk/reviews/kettles/article/how-to-remove-limescale-from-your-kettle-aId356v6KWda`},
which_vin:{t:`Which?, Things you shouldn't clean with vinegar, 2026`,u:`https://www.which.co.uk/news/article/things-you-shouldnt-clean-with-vinegar-aRVIF6y5FVry`},
which_bic:{t:`Which?, Things you should never clean with bicarbonate of soda, 2026 (anche scarichi e forno)`,u:`https://www.which.co.uk/news/article/things-you-should-never-clean-with-bicarbonate-of-soda-adGPU7V84G81`},
hc_citric:{t:`Health Canada, Hazardous substance assessment: citric acid, 2025 (pH, irritazione oculare per concentrazione)`,u:`https://www.canada.ca/en/health-canada/services/environmental-workplace-health/occupational-health-safety/workplace-hazardous-materials-information-system/hazardous-substance-assessments/citric-acid.html`},
pka:{t:`LibreTexts, costanti di dissociazione acida a 25 °C (dati CRC Handbook): acido citrico pKa 3,13 / 4,76 / 6,40; acetico 4,76`,u:`https://chem.libretexts.org/Ancillary_Materials/Reference/Reference_Tables/Equilibrium_Constants/E1:_Acid_Dissociation_Constants_at_25C`},
vavrusova:{t:`Vavrusova e Skibsted, Int. Dairy J. 2016: il citrato di calcio è meno solubile a caldo`,u:`https://doi.org/10.1016/j.idairyj.2016.02.033`},
delonghi:{t:`De'Longhi, Come decalcificare la macchina del caffè (aceto sconsigliato)`,u:`https://www.delonghi.com/it-it/e/r/decalcificare-macchina-caffe`},
nespresso:{t:`Nespresso, manuale di decalcificazione (PDF): non usare aceto`,u:`https://www.nespresso.com/ecom/medias/sys_master/public/9957582897182/nespresso_manuale_decalcificazione_macchina.pdf`},
jura:{t:`Jura, manuale X8 p. 39: solo pastiglie originali`,u:`https://www.manualslib.com/manual/1911255/Jura-X8.html?page=39`},
bosch_cit:{t:`Bosch Italia, Decalcificazione della lavatrice con acido citrico ("Evita l'acido citrico")`,u:`https://www.bosch-home.com/it/assistenza/servizio-assistenza/decalcificazione-della-lavatrice-con-acido-citrico`},
bosch_ace:{t:`Bosch Italia, Decalcificare la lavatrice con aceto (attacca le parti in gomma)`,u:`https://www.bosch-home.com/it/assistenza/servizio-assistenza/decalcificare-la-lavatrice-con-aceto`},
bosch_caffe:{t:`Bosch Italia, Pulizia della macchina del caffè con aceto (sconsigliata)`,u:`https://www.bosch-home.com/it/assistenza/servizio-assistenza/pulizia-della-macchina-del-caffe-con-aceto`},
nsi:{t:`Natural Stone Institute, Care: limone e aceto opacizzano e corrodono le pietre calcaree`,u:`https://www.naturalstoneinstitute.org/consumers/care/`},
laticrete:{t:`Laticrete, Stone cleaning tips: gli acidi incidono marmo e travertino anche se sigillati`,u:`https://ph.laticrete.com/our-products/tile-stone-and-surface-care/resources/care-and-maintenance/stone-cleaning-tips`},
hg_fughe:{t:`HG, Can vinegar damage grout? Fughe cementizie sensibili agli acidi`,u:`https://hg.eu/uk/advice/bathroom/grout/can-vinegar-damage-grout`},
seri:{t:`Seri e Sakai, J. Jpn. Inst. Light Met. 2004: acido citrico e cloruri corrodono l'alluminio`,u:`https://www.jstage.jst.go.jp/article/jilm/54/1/54_1_19/_article/-char/en`},
acsh:{t:`Bloom, ACSH 2024: aceto e bicarbonato, ecologici ma non puliscono`,u:`https://www.acsh.org/news/2024/10/27/washing-stuff-vinegar-and-baking-soda-green-not-clean-49083`},
kilah:{t:`Kilah (Univ. Tasmania), The Conversation 2024, ripubblicato da SBS: dopo l'effervescenza resta oltre il 99% del bicarbonato`,u:`https://www.sbs.com.au/news/article/cleaning-with-vinegar-and-baking-soda-is-it-a-hack-or-just-a-bunch-of-fizz/hsg1iqq0g`},
cdc_chem:{t:`CDC, Guideline for Disinfection and Sterilization 2008: disinfettanti chimici (alcol, perossido, ipoclorito)`,u:`https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/chemical-disinfectants.html`},
cdc_bleach:{t:`CDC, Cleaning and disinfecting with bleach, 2024`,u:`https://www.cdc.gov/hygiene/about/cleaning-and-disinfecting-with-bleach.html`},
cdc_when:{t:`CDC, When and how to clean and disinfect your home, 2025`,u:`https://www.cdc.gov/hygiene/about/when-and-how-to-clean-and-disinfect-your-home.html`},
who_surf:{t:`OMS, Cleaning and disinfection of environmental surfaces, 2020 (dosi e tempi di contatto)`,u:`https://www.who.int/publications/i/item/cleaning-and-disinfection-of-environmental-surfaces-inthe-context-of-covid-19`},
iss_12:{t:`ISS, Rapporto COVID-19 n. 12/2021, tabella 1: ipoclorito 0,1% o etanolo 70% dopo detergente (PDF)`,u:`https://www.iss.it/documents/20126/0/Rapporto+ISS+COVID-19+12_2021.pdf/4eeb2ce8-648d-b045-4a8c-5dfe1fc7b56a?t=1622470558049`},
iss_dis:{t:`ISS, I principali tipi di disinfettanti, 2024`,u:`https://www.iss.it/sostanze-chimiche-tutela-salute/-/asset_publisher/LDhvJczHbcsw/content/i-principali-tipi-di-disinfettanti`},
ifh:{t:`International Scientific Forum on Home Hygiene, What is home hygiene (igiene mirata)`,u:`https://ifh-homehygiene.org/what-home-hygiene`},
rutala:{t:`Rutala e coll., Infect Control Hosp Epidemiol 2000: aceto meno di 3 log contro oltre 5,6 di candeggina e alcol`,u:`https://pubmed.ncbi.nlm.nih.gov/10656352/`},
greatorex:{t:`Greatorex e coll., PLoS One 2010: influenza inattivata anche da detersivo per piatti diluito`,u:`https://pubmed.ncbi.nlm.nih.gov/20126543/`},
cortesia:{t:`Cortesia e coll., mBio 2014: acido acetico 6% contro micobatteri solo dopo 30 minuti`,u:`https://pubmed.ncbi.nlm.nih.gov/24570366/`},
epa_house:{t:`EPA: non valuta l'efficacia di aceto e simili come disinfettanti`,u:`https://www.epa.gov/coronavirus-and-disinfectants/can-i-use-common-household-substances-kill-novel-coronavirus`},
epa_mold:{t:`EPA, A brief guide to mold, moisture and your home, 2026`,u:`https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home`},
epa_moldc:{t:`EPA, Mold cleanup in your home`,u:`https://www.epa.gov/mold/mold-cleanup-your-home`},
rogaw:{t:`Rogawansamy e coll., IJERPH 2015: aceto inibisce solo alcune muffe, alcol 70% nessuna`,u:`https://pubmed.ncbi.nlm.nih.gov/26042369/`},
wadoh:{t:`Washington State Department of Health, Dangers of mixing bleach with cleaners`,u:`https://doh.wa.gov/community-and-environment/contaminants/bleach-mixing-dangers`},
njdoh:{t:`New Jersey Department of Health, Hazard alert: mixing cleaners (PDF): cloroformio, acido peracetico`,u:`https://www.nj.gov/health/workplacehealthandsafety/occupational-health-surveillance/Hazard_Alert-Mixing-Cleaners.pdf`},
mmwr:{t:`Chang e coll., MMWR 2020: +20% di chiamate ai centri antiveleni per detergenti e disinfettanti`,u:`https://www.cdc.gov/mmwr/volumes/69/wr/mm6916e1.htm`},
iss_cav:{t:`ISS, Centri antiveleni e intossicazioni da sostanze chimiche (elenco e numeri)`,u:`https://www.iss.it/en/sostanze-chimiche-tutela-salute/-/asset_publisher/LDhvJczHbcsw/content/centri-antiveleni-e-intossicazioni-da-sostanze-chimiche`},
msd:{t:`Manuale MSD (versione per i pazienti), Avvelenamento da sostanze corrosive, 2025`,u:`https://www.msdmanuals.com/it/casa/lesioni-e-avvelenamento/avvelenamento/avvelenamento-da-sostanze-chimiche-corrosive`},
pc_bic:{t:`PubChem, bicarbonato di sodio: pH 8,3 (0,1 M)`,u:`https://pubchem.ncbi.nlm.nih.gov/compound/516892`},
pc_carb:{t:`PubChem, carbonato di sodio: pH 11,4 all'1%; CLP Eye Irrit. 2, H319`,u:`https://pubchem.ncbi.nlm.nih.gov/compound/10340`},
pc_perc:{t:`PubChem, percarbonato di sodio: notifiche CLP H302, H318, H272`,u:`https://pubchem.ncbi.nlm.nih.gov/compound/159762`},
hera_carb:{t:`HERA, Risk assessment sodium carbonate (PDF): addolcisce l'acqua nei detersivi`,u:`https://www.heraproject.com/wp-content/uploads/2025/08/10-F-05_HERA_sodium_carbonate_revised_version2-.pdf`},
hera_perc:{t:`HERA, Risk assessment sodium percarbonate, 2002 (PDF): in acqua libera perossido di idrogeno`,u:`https://www.heraproject.com/wp-content/uploads/2025/08/6-F-04-HERA-percarbonate-full-web-wd.pdf`},
solvay:{t:`Solvay, Soda Solvay: dosi d'uso e superfici da evitare`,u:`https://www.solvay.com/it/italy/soda-solvay`},
li2022:{t:`Li e coll., Materials 2022: con percarbonato e TAED la temperatura è il fattore principale dello sbiancamento`,u:`https://pubmed.ncbi.nlm.nih.gov/36079230/`},
usgs:{t:`USGS Water Science School: perché il sapone fa residui con l'acqua dura`,u:`https://www.usgs.gov/water-science-school/science/water-qa-why-cant-i-rinse-soap-my-hands-0`},
easyoff:{t:`Scheda di sicurezza Easy-Off Heavy Duty, 2021 (PDF): idrossido di sodio, corrosivo`,u:`https://rbnainfo.com/MSDS/US/HDOvenCleanerEN1202021.pdf`}
};

Object.assign(S,{
sccs2012:{t:`SCCS (Commissione europea), parere sugli allergeni delle fragranze, 2012 (PDF): 82 allergeni, nessuna soglia sicura per gli estratti naturali`,u:`https://health.ec.europa.eu/system/files/2016-11/sccs_o_102_0.pdf`},
skold2002:{t:`Sköld e coll., Contact Dermatitis 2002: il linalolo ossidato all'aria diventa sensibilizzante`,u:`https://pubmed.ncbi.nlm.nih.gov/12084079/`},
brared2016:{t:`Bråred Christensson e coll., Contact Dermatitis 2016: limonene e linalolo ossidati, reazioni nel 5–7% dei pazienti`,u:`https://pubmed.ncbi.nlm.nih.gov/26918793/`},
reg648:{t:`Reg. CE 648/2004 sui detergenti, allegato VII (testo nella versione britannica): allergeni in etichetta oltre lo 0,01%`,u:`https://www.legislation.gov.uk/eur/2004/648/annex/VII`},
singer2006:{t:`Singer e coll., Indoor Air 2006: emissioni di terpeni da detergenti all'olio di pino`,u:`https://pubmed.ncbi.nlm.nih.gov/16683937/`},
destaillats2006:{t:`Destaillats e coll., ES&T 2006: terpeni + ozono formano formaldeide e particelle`,u:`https://pubmed.ncbi.nlm.nih.gov/16903280/`},
carb:{t:`California Air Resources Board, Cleaning products and indoor air quality`,u:`https://ww2.arb.ca.gov/resources/fact-sheets/cleaning-products-indoor-air-quality`},
ufsp:{t:`Ufficio federale della sanità pubblica (Svizzera), Oli essenziali`,u:`https://www.bag.admin.ch/it/olii-essenziali`},
merckvet:{t:`Merck Veterinary Manual, intossicazioni da oli essenziali negli animali, 2025`,u:`https://www.merckvetmanual.com/toxicology/household-hazards/toxicoses-from-essential-oils-in-animals`},
aspca_oil:{t:`ASPCA, gli oli essenziali sono pericolosi per gli animali?`,u:`https://www.aspcapro.org/resource/are-essential-oils-dangerous-pets`},
mja2020:{t:`Lee e coll., Med J Aust 2020: 4.412 esposizioni a oli essenziali, metà in bambini di 1–4 anni`,u:`https://www.mja.com.au/journal/2020/212/3/essential-oil-exposures-australia-analysis-cases-reported-nsw-poisons`},
rch:{t:`Royal Children's Hospital Melbourne, linea guida sull'avvelenamento da oli essenziali`,u:`https://www.rch.org.au/clinicalguide/guideline_index/Essential_Oil_Poisoning/`},
carson2006:{t:`Carson e coll., Clin Microbiol Rev 2006: in laboratorio il tea tree inibisce la maggior parte dei batteri fino all'1%`,u:`https://pmc.ncbi.nlm.nih.gov/articles/PMC1360273/`},
epa25b:{t:`EPA, pesticidi "a rischio minimo" non registrati: non possono dichiarare di disinfettare`,u:`https://www.epa.gov/minimum-risk-pesticides/conditions-minimum-risk-pesticides`},
wang2019:{t:`Wang e coll., ES&T 2019: i vapori della candeggina reagiscono con il limonene e, alla luce, formano particelle con cloro`,u:`https://pubmed.ncbi.nlm.nih.gov/31576741/`},
rch_camphor:{t:`Royal Children's Hospital Melbourne, linea guida sull'avvelenamento da canfora`,u:`https://www.rch.org.au/clinicalguide/guideline_index/Camphor_Poisoning/`},
pc_limonene:{t:`PubChem, limonene: infiammabile, irritante, allergizzante (H226, H315, H317)`,u:`https://pubchem.ncbi.nlm.nih.gov/compound/440917`}
});

/* RICETTE */
const R=[
{id:`anticalcare`,t:`Anticalcare all'acido citrico`,s:`Una bottiglia al 20%, diluita per ogni uso`,rooms:[`bagno`,`cucina`,`elettro`,`bucato`],ev:`alto`,
v:`Funziona, ed è il migliore del test; per ogni uso cambia solo quanto lo diluisci.`,
why:`L'acido citrico (pKa 3,1) trasforma il carbonato di calcio del calcare in sali solubili e anidride carbonica, e lega il calcio (chelazione), così non si rideposita. Nel test Altroconsumo del 2026 la soluzione al 20% ha preso 78/100, più degli 8 spray provati (il migliore, Chanteclair, 72/100); l'aceto è risultato meno efficace.<br><br><b>Perché non usare il 20% ovunque?</b> Sulle superfici serve forza. Negli elettrodomestici le fonti indicano soluzioni più diluite (macchina del caffè 5–7%, bollitore circa 3%): basta meno acido, si risciacqua meglio e si stressano meno guarnizioni e circuiti; De'Longhi scrive che l'efficacia "dipende dalla corretta diluizione", e a caldo il citrato di calcio è meno solubile. Per questo conviene <b>una sola bottiglia al 20%</b>, la soluzione madre, da diluire secondo l'uso.`,
extra:`<div data-uses></div>`,
ing:[[`Acido citrico anidro`,`100 g`,`200 g`],[`Acqua demineralizzata (o del rubinetto)`,`fino a 500 ml`,`fino a 1 l`]],
steps:[`Pesa l'acido citrico e mettilo nel flacone con un imbuto.`,`Aggiungi acqua tiepida fino a metà, chiudi e agita finché è limpida.`,`Completa con acqua fino al volume, agita ancora, scrivi sul flacone "Acido citrico 20%, soluzione madre" e la data.`],
use:`Scegli sopra gli usi che ti servono: per ognuno trovi quanta soluzione madre usare, quanta acqua aggiungere, il tempo e la frequenza. Dopo ogni uso <b>risciacqua bene</b> con acqua.`,
yes:[`acciaio inox (rubinetti, lavelli)`,`vetro e box doccia`,`ceramica e sanitari, piastrelle smaltate`,`bollitori e macchine del caffè il cui manuale non lo vieta`],
no:[`marmo, travertino, pietre calcaree (anche lucidate o sigillate)`,`fughe cementizie, se usato spesso`,`alluminio, anche bollitori o caldaie in alluminio`,`rame, argento, oro, vasche smaltate, legno verniciato (sconsigliati da Altroconsumo)`,`lavatrici Bosch e superautomatiche che chiedono il decalcificante della marca`,`contenitore del sale della lavastoviglie`],
keep:`Le fonti non danno una durata: con acqua demineralizzata e flacone pulito dura alcune settimane; se diventa torbida o compaiono filamenti, buttala.`,
safe:[`Irrita gli occhi: spruzza dal basso e non verso il viso. Guanti e occhiali quando prepari e usi la soluzione al 20% (lo indica Altroconsumo).`,`<b>Mai con la candeggina</b> o pastiglie al cloro, nemmeno in successione senza risciacquo: libera cloro.`,`Non mescolarlo con decalcificanti commerciali.`],
cost:[[`1 litro di soluzione madre`,`≈ 3 € (2,97 € nel test)`,`≈ 3,9 €/l (Smac, prezzo del test)`],[`Un ciclo della macchina del caffè (150 ml)`,`≈ 0,45 €`,`decalcificante di marca: diversi euro`],[`Un ciclo della lavatrice (500 ml)`,`≈ 1,50 €`,`anticalcare per lavatrice: ≈ 1–3 €`]],
costNote:`Altroconsumo ha calcolato 2,97 €/l per la sua soluzione al 20%; con acido citrico in sacchi da 1–5 kg si spende meno.`,
src:[`ac_test`,`ac_citrico`,`ac_calcare`,`ac_limone`,`ac_decalc`,`ac_lavatrice`,`which_kettle`,`delonghi`,`bosch_caffe`,`nespresso`,`jura`,`bosch_cit`,`bosch_ace`,`bosch_dw_it`,`which_vin`,`vavrusova`,`pka`,`hc_citric`,`nsi`,`hg_fughe`,`seri`]},

{id:`sgrassatore`,t:`Sgrassatore per cucina`,s:`Soda e detersivo per piatti: provato in laboratorio`,rooms:[`cucina`],ev:`alto`,
v:`Funziona sul grasso come uno sgrassatore medio, non sul bruciato.`,
why:`Il carbonato di sodio porta il pH sopra 11: a quel pH i grassi si emulsionano e in parte si saponificano, e il calcio dell'acqua viene sequestrato. I tensioattivi del detersivo per piatti staccano e tengono in sospensione lo sporco. Altroconsumo ha provato questa ricetta: efficacia pari a uno sgrassatore commerciale medio, insufficiente sullo sporco carbonizzato. Aceto e bicarbonato da soli sgrassano poco.`,
ing:[[`Carbonato di sodio (soda Solvay)`,`100 g`,`200 g`],[`Detersivo per piatti`,`50 ml`,`100 ml`],[`Acqua calda`,`fino a 500 ml`,`fino a 1 l`]],
steps:[`Sciogli la soda nell'acqua calda in una caraffa (scalda leggermente).`,`Lascia intiepidire, aggiungi il detersivo e mescola piano per non fare schiuma.`,`Versa nel flacone con un imbuto ed etichetta "Sgrassatore alcalino".`],
use:`Spruzza a getto (non nebulizzato), lascia agire 2–5 minuti, passa la spugna e <b>risciacqua</b>: la soda lascia un velo bianco se resta. Sotto i 15–18 °C una parte della soda può cristallizzare sul fondo: agita o tieni il flacone in acqua tiepida. Versione leggera per tutti i giorni: 25 g di soda per litro d'acqua calda.`,
yes:[`piano cottura in acciaio e vetroceramica`,`cappa (esterno), piastrelle`,`lavello in acciaio, ceramica`],no:[`alluminio (si annerisce)`,`legno, mobili laccati o verniciati`,`cotto, vetroresina`,`marmo lucidato: prova prima`],
keep:`Flacone chiuso, 2–3 mesi. Lontano dai bambini: il pH è alto.`,
safe:[`<b>Guanti</b> e niente spruzzi verso il viso: la soda è irritante per gli occhi (H319).`,`Non mescolare con acidi (anticalcare): si neutralizzano e schiumano.`],
cost:[[`1 litro`,`≈ 0,80 €`,`≈ 4,5 €/l (Chanteclair 600 ml)`]],
src:[`ac_sgr`,`pc_carb`,`solvay`,`hera_carb`]},

{id:`multiuso`,t:`Multiuso con detersivo per piatti`,s:`Acqua e tensioattivo: la base di ogni pulizia`,rooms:[`casa`,`cucina`,`bagno`],ev:`alto`,
v:`Funziona per lo sporco di tutti i giorni.`,
why:`CDC e ISS indicano di pulire con acqua e detergente prima di tutto: i tensioattivi staccano lo sporco e gran parte dei microbi, che poi si risciacquano via. Il detersivo per piatti diluito allo 0,01% inattiva anche il virus dell'influenza in laboratorio. Altroconsumo trova il detersivo per piatti diluito la migliore soluzione fai da te anche per i vetri.`,
ing:[[`Detersivo per piatti`,`5 ml (1 cucchiaino)`,`10 ml`],[`Acqua tiepida`,`fino a 500 ml`,`fino a 1 l`]],
steps:[`Versa prima l'acqua, poi il detersivo, così non fa schiuma.`,`Capovolgi piano il flacone per mescolare.`],
use:`Spruzza, passa un panno in microfibra, risciacqua il panno spesso. Sulle superfici a contatto con il cibo passa poi un panno bagnato solo d'acqua.`,
yes:[`piani di lavoro, tavoli, maniglie, interruttori (sul panno)`,`plastica, vetro, acciaio, ceramica`,`pavimenti (dose doppia in un secchio)`],no:[`legno non trattato e parquet a olio: poca acqua`,`elettronica: spruzza sul panno, mai sull'apparecchio`],
keep:`Una o due settimane: senza conservanti può formare biofilm nel flacone. Meglio preparare poco e spesso.`,
safe:[`Nessun pericolo particolare alle dosi indicate.`],
cost:[[`1 litro`,`≈ 0,02–0,05 €`,`multiuso spray: ≈ 2–4 €/l`]],
src:[`cdc_when`,`iss_12`,`greatorex`,`ac_vetri`,`ac_sgr`]},

{id:`vetri`,t:`Detergente vetri`,s:`Acqua demineralizzata, alcol e una goccia di detersivo`,rooms:[`casa`],ev:`medio`,
v:`Funziona; l'aceto da solo no.`,
why:`I detergenti vetri commerciali sono acqua, un po' di alcol e meno del 5% di tensioattivi. Il tensioattivo toglie il grasso (impronte, fumo), l'alcol fa evaporare in fretta e riduce gli aloni, l'acqua demineralizzata non lascia macchie di calcare. Altroconsumo: l'aceto ha prestazioni insufficienti sui vetri perché non toglie il grasso; quelli senza tensioattivi sono sconsigliati; la soluzione fai da te migliore nel suo test è il solo detersivo per piatti diluito. Questa ricetta con l'alcol non è stata testata come tale.`,
ing:[[`Acqua demineralizzata`,`400 ml`,`800 ml`],[`Alcol etilico denaturato`,`100 ml`,`200 ml`],[`Detersivo per piatti`,`2–3 gocce`,`5 gocce (≈ 0,5 ml)`]],
steps:[`Versa l'acqua e l'alcol nel flacone.`,`Aggiungi le gocce di detersivo: di più lascia aloni.`,`Etichetta "Vetri, contiene alcol".`],
use:`Spruzza poco, passa una microfibra umida e poi una asciutta. Non pulire con il sole diretto sul vetro: asciuga troppo in fretta e lascia aloni.`,
yes:[`vetri, specchi, finestre`,`acciaio lucido`],no:[`schermi di TV e computer (usa le istruzioni del produttore)`,`plexiglass e policarbonato: l'alcol li può crepare`],
keep:`Flacone chiuso, 2–3 mesi.`,
safe:[`Infiammabile: lontano da fiamme e fornelli accesi.`,`<b>Mai con candeggina</b> (alcol + cloro formano composti clorurati).`],
cost:[[`1 litro`,`≈ 0,80–1,20 €`,`≈ 2,5–4 €/l`]],
src:[`ac_vetri`,`ac_fdt`,`njdoh`]},

{id:`quando-disinfettare`,t:`Quando disinfettare davvero`,s:`Prima pulisci; il disinfettante serve in pochi casi`,rooms:[`casa`,`cucina`,`bagno`],ev:`alto`,
v:`Quasi sempre basta il detergente.`,
why:`Secondo i CDC disinfettare in casa di solito non serve, salvo che ci siano persone malate o fragili. L'IFH parla di igiene mirata: si interviene nei momenti in cui i microbi si trasmettono, non su tutta la casa. Il disinfettante va sempre dopo la pulizia, perché lo sporco lo inattiva, e la superficie deve restare bagnata per tutto il tempo di contatto.`,
extra:`<h3>Quando sì</h3><div class="tbl"><table class="stack"><thead><tr><th>Situazione</th><th>Cosa usare</th></tr></thead><tbody>
<tr><td>Tagliere, piano e lavello dopo carne, pesce o uova crudi</td><td>lavaggio con detersivo, poi <a href="#candeggina">ipoclorito 0,1%</a> o <a href="#perossido">acqua ossigenata 3%</a>, risciacquo</td></tr>
<tr><td>Malato in casa (vomito, diarrea, influenza)</td><td><a href="#candeggina">ipoclorito 0,1%</a> su WC, maniglie, rubinetti; 0,5% su vomito e feci dopo averli rimossi</td></tr>
<tr><td>Persona immunodepressa in casa</td><td>come sopra, sulle superfici toccate spesso</td></tr>
<tr><td>Superfici dove non si può risciacquare (maniglie, telecomandi, interruttori)</td><td><a href="#alcol70">alcol 70%</a> sul panno</td></tr>
<tr><td>Pavimenti, mobili, vetri, giorni normali</td><td>non serve: <a href="#multiuso">acqua e detergente</a></td></tr>
</tbody></table></div>`,
use:`Ordine sempre uguale: togli lo sporco, lava con detergente, applica il disinfettante, lascia agire il tempo indicato. Dove si appoggia il cibo è buona pratica risciacquare dopo.`,
yes:[`superfici dure e non porose`],no:[`mescolare due disinfettanti per "rinforzarli"`],
safe:[`Un solo disinfettante alla volta, finestra aperta.`],
src:[`cdc_when`,`ifh`,`iss_12`,`who_surf`]},

{id:`alcol70`,t:`Disinfettante con alcol al 70%`,s:`Per maniglie, interruttori, telecomandi`,rooms:[`casa`,`cucina`,`bagno`],ev:`alto`,
v:`Funziona su batteri e virus con involucro; non sulle spore.`,
why:`L'etanolo denatura le proteine dei microbi, e lo fa più in fretta in presenza di acqua: per questo si usa tra il 60 e il 90% e non puro, che evapora prima di agire. ISS e OMS indicano l'etanolo al 70% sulle superfici dopo il detergente; l'OMS indica almeno 1 minuto di contatto.`,
ing:[[`Alcol etilico denaturato 90°`,`390 ml`,`780 ml`],[`oppure alcol a 95°`,`370 ml`,`740 ml`],[`Acqua`,`fino a 500 ml`,`fino a 1 l`]],
extra:`<p class="muted">Formula per qualsiasi gradazione: ml di alcol per litro = 70 ÷ gradi × 1000. Si porta a volume ("fino a 1 l") perché mescolando alcol e acqua il volume cala un po'.</p>`,
steps:[`Leggi i gradi sull'etichetta (il denaturato rosa è di solito a 90°).`,`Misura l'alcol con un misurino e versalo nel flacone.`,`Aggiungi acqua fino al volume, chiudi, capovolgi. Etichetta "Alcol 70% — infiammabile".`],
use:`Prima pulisci. Poi spruzza <b>sul panno</b> e passa in modo che la superficie resti bagnata per almeno <b>1 minuto</b>. Lascia asciugare all'aria. Sui piani dove si appoggia il cibo, risciacqua dopo: il denaturato contiene sostanze amaricanti e colorante.`,
yes:[`acciaio, vetro, ceramica, pietra, metallo`,`plastica dura (uso occasionale)`,`legno con finitura resistente: prova in un punto nascosto`],no:[`plexiglass e acrilico`,`gomma, uso ripetuto (si indurisce e gonfia)`,`legno laccato o verniciato delicato`,`schermi con rivestimento antiriflesso`],
keep:`Flacone ben chiuso (evapora), lontano da fonti di calore. Mesi.`,
safe:[`<b>Infiammabile</b>: mai vicino a fiamme, fornelli caldi, sigarette; non spruzzare su superfici calde.`,`Aerare: i vapori irritano.`,`<b>Mai con candeggina</b>.`],
cost:[[`1 litro`,`≈ 2,5–3,5 €`,`≈ 9,7 €/l (Amuchina spray 750 ml)`]],
src:[`cdc_chem`,`iss_12`,`who_surf`,`iss_dis`]},

{id:`perossido`,t:`Disinfettante con acqua ossigenata 3%`,s:`Pronta all'uso: 10 volumi, non diluire`,rooms:[`casa`,`cucina`,`bagno`],ev:`alto`,
v:`Funziona, ma serve qualche minuto.`,
why:`Il perossido di idrogeno ossida le membrane e le proteine dei microbi. I CDC lo definiscono stabile ed efficace sulle superfici al 3%; OMS indica concentrazioni sopra lo 0,5% con almeno 1 minuto di contatto. Alcuni virus (rinovirus) richiedono 6–8 minuti. È meno potente dell'ipoclorito, ma non lascia cloro e si scompone in acqua e ossigeno.`,
ing:[[`Acqua ossigenata 10 volumi (3%)`,`500 ml, così com'è`,`1 l, così com'è`]],
steps:[`Avvita uno spruzzino direttamente sul flacone originale opaco, oppure travasa in uno spruzzino scuro.`,`Non diluire: 10 volumi è già 3%.`],
use:`Dopo la pulizia, spruzza fino a bagnare e lascia agire <b>almeno 1 minuto, meglio 10</b> (alcuni virus richiedono 6–8 minuti). Poi risciacqua o asciuga. Buona per taglieri in plastica e lavelli.`,
yes:[`ceramica, vetro, acciaio inox`,`plastica dura, taglieri in plastica`,`sanitari`],no:[`tessuti e superfici colorate (può schiarire)`,`rame e ottone (si ossidano)`,`pietre naturali: prova prima`],
keep:`Solo in flacone scuro, al fresco: la luce la decompone. Chiuso e al buio perde meno del 2% l'anno (CDC); in un flacone trasparente si degrada più in fretta.`,
safe:[`<b>Mai nello stesso flacone con l'aceto</b>: forma acido peracetico, corrosivo.`,`Mai insieme alla candeggina: si annullano liberando ossigeno.`,`Occhiali se spruzzi in alto.`],
cost:[[`1 litro`,`≈ 2–5 €`,`≈ 9,7 €/l (Amuchina spray)`]],
src:[`cdc_chem`,`who_surf`,`iss_dis`,`njdoh`]},

{id:`candeggina`,t:`Disinfettante con candeggina diluita (0,1%)`,s:`Il più efficace, da usare solo quando serve`,rooms:[`casa`,`cucina`,`bagno`],ev:`alto`,
v:`Il disinfettante più efficace ed economico, ma solo nei casi giusti.`,
why:`L'ipoclorito di sodio ossida rapidamente batteri, virus e funghi. OMS e ISS indicano lo 0,1% (1000 ppm) per le superfici; l'OMS indica almeno 1 minuto di contatto e lo 0,5% per grandi versamenti di sangue o liquidi biologici. Diluito perde efficacia in circa 24 ore: si prepara ogni volta.`,
ing:[[`Candeggina al 5% (leggi l'etichetta)`,`10 ml`,`20 ml`],[`Acqua a temperatura ambiente`,`fino a 500 ml`,`fino a 1 l`]],
extra:`<h3>Quanta candeggina per 1 litro allo 0,1%</h3><div class="tbl"><table><thead><tr><th>Cloro in etichetta</th><th class="num">ml/l per 0,1%</th><th class="num">ml/l per 0,5%</th></tr></thead><tbody>
<tr><td>3%</td><td class="num">33</td><td class="num">167</td></tr><tr><td>4%</td><td class="num">25</td><td class="num">125</td></tr><tr><td>5%</td><td class="num">20</td><td class="num">100</td></tr></tbody></table></div><p class="muted">Formula: ml per litro = 1000 × % voluta ÷ % della candeggina. In Italia la candeggina classica è di solito sotto il 5%.</p>`,
steps:[`Guanti. Versa prima l'acqua nel flacone, poi la candeggina.`,`Etichetta "Candeggina 0,1% — data". Prepara solo la quantità del giorno.`],
use:`Dopo la pulizia, bagna la superficie e lasciala bagnata per almeno <b>1 minuto</b>. Risciacqua le superfici a contatto con il cibo e i metalli.`,
yes:[`WC, lavabo, piastrelle, ceramica`,`lavello e piani in acciaio inox (con risciacquo)`,`plastica dura, taglieri in plastica`],no:[`alluminio, ferro, metalli non inox (corrode)`,`tessuti colorati, legno, superfici porose`,`marmo lucidato: prova prima`],
keep:`<b>Solo 24 ore</b>: buttala e rifalla. La candeggina pura nel flacone originale chiuso, al buio.`,
safe:[`<b>Mai con acidi</b> (aceto, acido citrico, anticalcare, gel WC acidi): cloro gassoso.`,`<b>Mai con ammoniaca</b> (clorammine) <b>né con alcol</b>.`,`Acqua a temperatura ambiente, finestra aperta, guanti e occhiali.`],
cost:[[`1 litro`,`≈ 0,02 €`,`≈ 9,7 €/l (Amuchina spray)`]],
src:[`who_surf`,`iss_12`,`cdc_bleach`,`cdc_chem`,`wadoh`,`njdoh`]},

{id:`bicarbonato`,t:`Pasta di bicarbonato per forno e lavelli`,s:`Abrasivo dolce per lo sporco unto`,rooms:[`cucina`,`bagno`],ev:`medio`,
v:`Funziona sull'unto; sul carbonizzato serve un prodotto specifico.`,
why:`Il bicarbonato è appena alcalino (pH 8,3) e soprattutto un abrasivo morbido: i cristalli staccano lo sporco senza graffiare le superfici smaltate. Altroconsumo: la pasta funziona sullo sporco unto del forno e in bagno, ma come sgrassatore è inferiore ai prodotti commerciali; sul carbonizzato del forno nessuno sgrassatore del test ha funzionato. Which? indica parti uguali di bicarbonato e acqua per qualche ora. Gli spray forno a base di soda caustica funzionano di più ma sono corrosivi.`,
ing:[[`Bicarbonato di sodio`,`100 g (pasta per lavelli)`,`200 g (pasta per forno)`],[`Acqua`,`50–100 ml`,`100–200 ml`]],
steps:[`In una ciotola aggiungi l'acqua al bicarbonato poco alla volta, fino a una pasta spalmabile.`],
use:`<b>Forno</b> freddo: togli griglie, spalma la pasta sulle pareti (non sulla resistenza), lascia agire da qualche decina di minuti (finché la pasta asciuga) a qualche ora, togli con spatola di plastica e spugna umida, poi passa un panno con acqua. <b>Lavelli e sanitari</b>: strofina con spugna morbida, risciacqua.`,
yes:[`smalto del forno, vetro del forno`,`ceramica, lavelli, piastrelle`,`pentole in acciaio (non lucidate a specchio)`],no:[`acciaio lucidato a specchio e cromature (micrograffi)`,`antiaderente`,`argento`,`forni con pareti autopulenti catalitiche (rovina il rivestimento)`],
keep:`La polvere dura anni, all'asciutto. La pasta si fa al momento.`,
safe:[`Sicuro: non classificato come pericoloso.`,`Non mescolarlo con l'aceto: si annullano.`],
cost:[[`Una pulizia del forno`,`≈ 0,60 €`,`spray forno: ≈ 2–4 € a pulizia`]],
src:[`ac_forno`,`ac_sgr`,`ac_fdt`,`which_bic`,`pc_bic`,`easyoff`]},

{id:`percarbonato`,t:`Sbiancante per bucato al percarbonato`,s:`Ossigeno attivo per bianchi e macchie`,rooms:[`bucato`],ev:`medio`,
v:`Funziona, meglio a 40–60 °C.`,
why:`In acqua il percarbonato si scioglie in carbonato di sodio e perossido di idrogeno, che ossida le macchie colorate (vino, tè, frutta). È il principio attivo degli smacchiatori "ossigeno attivo", e nel test Altroconsumo gli smacchiatori economici sono andati meglio delle grandi marche. Lo sbiancamento è più efficace a caldo: uno studio su cotone (con attivatore TAED) indica la temperatura come fattore principale.`,
ing:[[`Percarbonato di sodio`,`15–30 g (1–2 cucchiai) per lavaggio`,`ammollo: 30 g in 2 l d'acqua calda`]],
steps:[`Lavatrice: metti il percarbonato direttamente nel cestello o nella vaschetta insieme al detersivo.`,`Ammollo: scioglilo in acqua calda (almeno 40 °C) in una bacinella, non in un contenitore chiuso.`],
use:`Lavaggio a <b>40–60 °C</b>. Ammollo dei capi bianchi 1–2 ore, poi lavaggio normale. Sui colorati, prova prima in un punto nascosto. Le dosi indicate sono quelle tipiche delle etichette, non di uno studio: vale l'etichetta del prodotto che compri.`,
yes:[`cotone e lino bianchi`,`sintetici bianchi`,`colorati resistenti, dopo una prova`],no:[`lana e seta`,`capi delicati, pelle, capi con parti metalliche`],
keep:`Barattolo ben chiuso, all'asciutto: l'umidità lo fa decomporre. Lontano da fonti di calore e da materiali infiammabili (è comburente).`,
safe:[`<b>Occhiali e guanti</b> quando lo maneggi: la polvere può causare gravi lesioni oculari (H318), è nocivo se ingerito (H302).`,`<b>Mai in una bottiglia chiusa</b> una volta sciolto: libera ossigeno e può far scoppiare il contenitore.`,`Non insieme a candeggina.`],
cost:[[`Un lavaggio (30 g)`,`≈ 0,15–0,25 €`,`smacchiatore di marca: ≈ 0,25–0,40 €`]],
src:[`hera_perc`,`ac_smacch`,`li2022`,`pc_perc`,`wadoh`]},

{id:`fughe`,t:`Fughe annerite con percarbonato`,s:`Pasta sbiancante per fughe cementizie`,rooms:[`bagno`,`cucina`],ev:`basso`,
v:`Plausibile, ma senza test indipendenti.`,
why:`Il perossido di idrogeno liberato ossida le macchie e il carbonato è alcalino, compatibile con le fughe cementizie (che invece gli acidi corrodono). Non ci sono test indipendenti su questa ricetta: le dosi sono indicative. Se il nero è muffa, prima va tolta la causa (umidità), vedi <a href="#muffa">muffa</a>.`,
ing:[[`Percarbonato di sodio`,`30 g (2 cucchiai)`,`—`],[`Acqua calda`,`20–30 ml (quanto basta per una pasta)`,`—`]],
steps:[`In una ciotolina aggiungi l'acqua calda al percarbonato fino a una pasta.`,`Usala subito: sciolto, il percarbonato libera ossigeno e perde efficacia.`],
use:`Stendi sulle fughe con uno spazzolino, lascia agire 15–30 minuti, strofina, risciacqua bene.`,
yes:[`fughe cementizie e piastrelle in ceramica`],no:[`fughe colorate (può schiarirle): prova prima`,`marmo e pietre naturali`,`silicone annerito (la macchia è dentro il materiale: va sostituito)`],
keep:`Si prepara al momento.`,
safe:[`<b>Guanti e occhiali</b>: pasta concentrata, irritante per la pelle e pericolosa per gli occhi.`,`Mai insieme a candeggina o anticalcare.`],
cost:[[`Un intervento`,`≈ 0,20 €`,`smacchiatore per fughe: ≈ 3–6 € a flacone`]],
src:[`hera_perc`,`pc_perc`,`hg_fughe`]},

{id:`soda`,t:`Soda per pavimenti molto unti e bucato con acqua dura`,s:`Carbonato di sodio in acqua calda`,rooms:[`casa`,`bucato`],ev:`basso`,
v:`Chimica solida, prove solo dal produttore.`,
why:`Il carbonato di sodio addolcisce l'acqua (fa precipitare il calcio) ed è il "builder" che c'è già nei detersivi; ad alto pH aiuta a sciogliere i grassi. Le dosi vengono da Solvay, che produce la soda: con acqua medio-dura o dura e capi molto sporchi dichiara che 25 g di soda sostituiscono circa metà del detersivo in polvere. Non ci sono test indipendenti.`,
ing:[[`Carbonato di sodio`,`pavimenti: 75 g in 5 l d'acqua calda`,`bucato: 25 g per lavaggio`]],
steps:[`Pavimenti: sciogli la soda in un secchio d'acqua calda.`,`Bucato: mettila nella vaschetta insieme a metà della dose di detersivo.`],
use:`Pavimenti: lava e poi passa acqua pulita, altrimenti resta un velo opaco. Bucato: solo con acqua dura (chiedi la durezza al gestore dell'acquedotto).`,
yes:[`gres e ceramica molto unti (garage, cucina)`,`cotone e sintetici resistenti`],no:[`lana e delicati`,`alluminio, legno, parquet, cotto, mobili laccati, vetroresina`],
keep:`Barattolo chiuso, all'asciutto. Anni.`,
safe:[`<b>Guanti</b> per i pavimenti: la soluzione è molto alcalina e irrita.`,`Irritante per gli occhi (H319).`],
cost:[[`Un secchio o un lavaggio`,`≈ 0,08–0,25 €`,`—`]],
src:[`solvay`,`hera_carb`,`pc_carb`]},

{id:`marsiglia`,t:`Pretrattante macchie con sapone di Marsiglia`,s:`Panetto strofinato sulla macchia, non in lavatrice`,rooms:[`bucato`],ev:`medio`,
v:`Funziona come pretrattante; in lavatrice no.`,
why:`Il sapone è un tensioattivo anionico e stacca bene sporco grasso e colletti. Con l'acqua dura, però, reagisce con il calcio e forma residui insolubili: per questo Altroconsumo lo sconsiglia in lavatrice, né grattugiato né a panetto, e giudica poco convincenti i detersivi da bucato fatti in casa.`,
ing:[[`Sapone di Marsiglia in panetto`,`—`,`—`]],
steps:[`Bagna la macchia con acqua tiepida.`],
use:`Strofina il panetto sulla macchia, massaggia il tessuto, lascia agire qualche minuto, poi lava normalmente con il tuo detersivo.`,
yes:[`colletti e polsini`,`macchie di grasso, terra, trucco`],no:[`lavatrice (residui con acqua dura)`,`lana e seta, se non per lavaggio a mano delicato`],
keep:`Il panetto dura anni, all'asciutto.`,
safe:[`Nessun pericolo particolare.`],
cost:[[`Un pretrattamento`,`pochi centesimi`,`spray pretrattante: ≈ 0,10–0,20 €`]],
src:[`ac_marsiglia`,`usgs`,`ac_fdt`]},

{id:`muffa`,t:`Muffa su pareti e piastrelle`,s:`Detergente, asciugatura e meno umidità`,rooms:[`bagno`,`casa`],ev:`alto`,
v:`Si toglie con acqua e detergente; poi va tolta la causa.`,
why:`EPA: sulle superfici dure la muffa si toglie con acqua e detergente e si asciuga subito; la candeggina non è raccomandata di routine. La muffa morta resta allergenica, quindi va rimossa, non solo "uccisa". In uno studio l'aceto ha inibito solo una delle due muffe provate (Penicillium, non Aspergillus) e l'alcol al 70% nessuna. Senza ridurre l'umidità sotto il 60% (meglio 30–50%) torna.`,
ing:[[`Detersivo per piatti`,`5 ml`,`10 ml`],[`Acqua tiepida`,`fino a 500 ml`,`fino a 1 l`]],
steps:[`Prepara come il <a href="#multiuso">multiuso</a>.`],
use:`Con guanti e finestra aperta, strofina con spugna o spazzolino, risciacqua e <b>asciuga bene</b>. Poi aera ogni giorno, usa l'aspiratore in bagno, asciuga le pareti della doccia. Se la muffa copre più di circa 1 m², o dopo infiltrazioni di acque sporche, l'EPA consiglia un professionista. Non verniciare né siliconare sopra la muffa.`,
yes:[`piastrelle, ceramica, vetro, plastica`,`pareti lavabili`],no:[`cartongesso, moquette, pannelli porosi ammuffiti: vanno sostituiti`,`silicone annerito in profondità: conviene rifarlo (consiglio pratico, non dalle fonti)`],
keep:`Come il multiuso.`,
safe:[`Guanti e, per superfici ampie, mascherina FFP2: le spore sono allergeniche.`,`Se usi candeggina per schiarire una macchia residua: mai con acidi o ammoniaca.`],
cost:[[`Un intervento`,`pochi centesimi`,`antimuffa spray: ≈ 4–8 € a flacone`]],
src:[`epa_mold`,`epa_moldc`,`rogaw`]},

{id:`scarichi`,t:`Scarichi lenti o intasati`,s:`Meccanica prima della chimica`,rooms:[`cucina`,`bagno`],ev:`medio`,
v:`Sturalavandino a ventosa o molla; bicarbonato e aceto non sturano.`,
why:`Which? ha provato bicarbonato, sale e aceto: poco più di una reazione effervescente, lo scarico è rimasto chiuso. Consiglia la ventosa o un prodotto specifico. I disgorganti commerciali contengono soda caustica o acido solforico: se ingeriti causano ustioni a bocca, esofago e stomaco, e la maggior parte delle ingestioni accidentali riguarda bambini piccoli.`,
ing:[[`Sturalavandino a ventosa`,`—`,`—`],[`Molla flessibile (spirale)`,`—`,`—`]],
steps:[`Togli e pulisci il tappo o il filtro della piletta: spesso il blocco è lì (capelli, residui).`,`Riempi un po' il lavandino d'acqua, chiudi il troppopieno con un panno bagnato.`],
use:`Appoggia la ventosa sullo scarico e pompa con forza più volte. Se non basta, svita il sifone (metti sotto una bacinella) e puliscilo, o usa la molla. Per prevenire: filtro sullo scarico, niente olio nel lavandino. Contro gli odori Solvay indica 100 g di soda in 1 l d'acqua calda (non su tubi in vetroresina).`,
yes:[`lavandini, docce, vasche`],no:[`WC: usa una ventosa apposita a soffietto`,`soda caustica fai da te`],
safe:[`Se hai già versato un disgorgante chimico, non usare la ventosa (schizzi corrosivi) e non aggiungere un altro prodotto.`,`Disgorganti sempre chiusi e fuori dalla portata dei bambini.`],
cost:[[`Attrezzi`,`ventosa ≈ 3–8 €, molla ≈ 5–15 €, durano anni`,`disgorgante: ≈ 3–6 € a flacone`]],
src:[`which_bic`,`ac_fdt`,`kilah`,`msd`,`solvay`]}
];

/* TABELLE */
const L=(k,txt)=>`<a href="${S[k].u}" target="_blank" rel="noopener">${txt||'fonte'}</a>`;
const TABLES=[
[`t-danger`,[`Non mescolare`,`Con`,`Cosa si forma`,`Fonte`],[
[`Candeggina (ipoclorito)`,`Acidi: aceto, acido citrico, anticalcare, gel WC acidi, disgorganti acidi`,`Cloro gassoso: tosse, bruciore, difficoltà a respirare`,L('wadoh')+', '+L('njdoh','NJ DOH')],
[`Candeggina`,`Ammoniaca: alcuni detergenti vetri e sgrassatori; urina`,`Clorammine: irritazione grave delle vie respiratorie`,L('wadoh')+', '+L('cdc_chem','CDC')],
[`Candeggina`,`Alcol`,`Cloroformio e altri composti clorurati`,L('njdoh')],
[`Candeggina`,`Acqua ossigenata o percarbonato`,`Ossigeno; entrambi perdono l'azione disinfettante`,L('iss_dis','ISS')+', '+L('wadoh','WA DOH')],
[`Acqua ossigenata`,`Aceto (nello stesso flacone)`,`Acido peracetico: corrosivo per pelle, occhi, polmoni`,L('njdoh')],
[`Percarbonato sciolto`,`Bottiglia chiusa`,`Pressione da ossigeno: il contenitore può scoppiare`,L('hera_perc','HERA')],
[`Anticalcare acido`,`Sgrassatore alcalino`,`Nessun pericolo, ma si neutralizzano: lavoro sprecato`,L('acsh','ACSH')]
,
[`Candeggina`,`Oli essenziali (limonene, agrumi, pino)`,`Alla luce di casa, particelle fini che contengono cloro`,L('wang2019','Wang 2019')]
],`stack danger`],
[`t-dpi`,[`Prodotto`,`Guanti`,`Occhiali`,`Aerare`,`Perché`],[
[`Acido citrico 20%`,`uso lungo`,`se spruzzi in alto`,`—`,`irritante per gli occhi, più è concentrato più irrita`],
[`Carbonato di sodio`,`sì`,`consigliati`,`—`,`pH 11,4: irrita occhi e pelle (H319)`],
[`Percarbonato di sodio`,`sì`,`sì`,`—`,`gravi lesioni oculari (H318), comburente`],
[`Alcol 70%`,`consigliati`,`—`,`sì`,`infiammabile, vapori irritanti`],
[`Candeggina`,`sì`,`sì`,`sì`,`corrosiva, libera gas con acidi e ammoniaca`],
[`Spray forno e disgorganti commerciali`,`sì`,`sì`,`sì`,`soda caustica o acido solforico: corrosivi`]
],`stack`],
[`t-miti`,[`Si dice`,`Cosa dicono le prove`,`Fonti`],[
[`Bicarbonato e aceto insieme puliscono di più`,`Reagiscono tra loro: acetato di sodio, acqua e anidride carbonica. La schiuma è solo gas e il miscuglio pulisce meno dei due presi da soli; sui pavimenti ha lasciato una patina opaca.`,L('acsh','ACSH')+', '+L('kilah','Kilah')+', '+L('ac_fdt','Altroconsumo')],
[`L'aceto disinfetta`,`In laboratorio meno di 3 log di riduzione su S. aureus ed E. coli, contro oltre 5,6 di candeggina e alcol. Su alcuni microbi agisce solo dopo 30 minuti. L'EPA non lo valuta come disinfettante.`,L('rutala','Rutala 2000')+', '+L('cortesia','Cortesia 2014')+', '+L('epa_house','EPA')],
[`L'aceto è naturale, va bene ovunque`,`Incide marmo, travertino e pietre calcaree anche sigillati, indebolisce le fughe cementizie, e i produttori lo sconsigliano per guarnizioni di lavatrici, lavastoviglie e macchine del caffè.`,L('nsi','NSI')+', '+L('hg_fughe','HG')+', '+L('bosch_ace','Bosch')+', '+L('which_vin','Which?')],
[`L'aceto è l'anticalcare migliore`,`Funziona, ma meno dell'acido citrico, che nel test Altroconsumo ha superato anche gli spray in commercio.`,L('ac_test','Altroconsumo')],
[`Più l'alcol è forte, più disinfetta`,`L'efficacia è massima tra il 60 e il 90%: l'acqua serve a denaturare le proteine e l'alcol puro evapora prima di agire.`,L('cdc_chem','CDC')],
[`La candeggina è la cura per la muffa`,`EPA la sconsiglia come pratica di routine: si toglie con detergente, si asciuga e si riduce l'umidità.`,L('epa_mold','EPA')],
[`In casa bisogna disinfettare tutto`,`Di solito basta pulire. Si disinfetta in momenti precisi: carne cruda, malati, persone fragili.`,L('cdc_when','CDC')+', '+L('ifh','IFH')],
[`Il bicarbonato sgrassa`,`Ha un'azione lieve: è un abrasivo dolce, non uno sgrassatore.`,L('ac_sgr','Altroconsumo')],
[`L'acido citrico è un ammorbidente naturale`,`Nel test i risultati sulla morbidezza sono stati molto scarsi.`,L('ac_citrico','Altroconsumo')],
[`Le ecoball lavano senza detersivo`,`Lavare con le ecoball o con sola acqua dà lo stesso risultato.`,L('ac_ecoball','Altroconsumo')]
,
[`Gli oli essenziali disinfettano`,`Alle dosi di casa (circa 0,02–0,05%) no: il tea tree in laboratorio inibisce la maggior parte dei batteri fino all'1%, 20–50 volte di più; negli USA i prodotti a base di oli non registrati non possono dichiarare di disinfettare.`,L('carson2006','Carson 2006')+', '+L('epa25b','EPA')]
],`stack`],
[`t-scartate`,[`Ricetta`,`Perché è scartata`,`Cosa fare invece`,`Fonti`],[
[`Ammorbidente con acido citrico o aceto`,`Test: morbidezza molto scarsa, nessun risparmio. L'aceto ripetuto stressa le guarnizioni.`,`Dosare bene il detersivo; se serve, ammorbidente commerciale`,L('ac_citrico','Altroconsumo')+', '+L('bosch_ace','Bosch')],
[`Brillantante con acido citrico`,`Non forma la patina che fa scivolare l'acqua: non fa il lavoro del brillantante.`,`Brillantante commerciale; acido citrico solo per il ciclo anticalcare`,L('ac_citrico','Altroconsumo')],
[`Detersivo per bucato con sapone grattugiato, bicarbonato e soda`,`Prestazioni poco convincenti; il sapone con l'acqua dura lascia residui.`,`Detersivo commerciale (anche di discount); Marsiglia solo come pretrattante`,L('ac_fdt','Altroconsumo')+', '+L('which_bic','Which?')+', '+L('ac_marsiglia','Altroconsumo')],
[`Qualsiasi miscela bicarbonato + aceto`,`Si neutralizzano.`,`Usali separati: bicarbonato come abrasivo, acido citrico per il calcare`,L('kilah','Kilah')],
[`Aceto come disinfettante`,`Efficacia bassa e lenta.`,`Alcol 70%, acqua ossigenata 3% o ipoclorito 0,1%`,L('rutala','Rutala 2000')],
[`Aceto per vetri o sgrassatore`,`Non scioglie il grasso; sui vetri prestazioni insufficienti.`,`Ricette vetri e sgrassatore di questa pagina`,L('ac_vetri','Altroconsumo')+', '+L('ac_sgr','Altroconsumo')],
[`Aceto in lavatrice, lavastoviglie, macchina del caffè`,`Sconsigliato dai produttori: danni a gomme e parti interne, odori.`,`Acido citrico dove permesso, o decalcificante della marca`,L('bosch_ace','Bosch')+', '+L('nespresso','Nespresso')+', '+L('which_vin','Which?')],
[`Alcol o aceto contro la muffa`,`Alcol 70%: nessuna inibizione; aceto: solo su alcune specie.`,`Detergente, asciugatura, meno umidità`,L('rogaw','Rogawansamy 2015')+', '+L('epa_mold','EPA')],
[`Bicarbonato e aceto per sturare`,`Solo effervescenza, lo scarico resta chiuso.`,`Ventosa, molla, pulizia del sifone`,L('which_bic','Which?')],
[`Sturalavandini con soda caustica fatti in casa`,`Corrosivi, ustioni gravi, rischio per i bambini.`,`Mezzi meccanici; in caso serio, idraulico`,L('msd','MSD')],
[`Ecoball e palline per asciugatrice`,`Uguale ad acqua sola; le palline non riducono i consumi.`,`—`,L('ac_ecoball','Altroconsumo')]
],`stack`],
[`t-spesa`,[`Ingrediente`,`Serve per`,`Dove si trova in Italia`,`#Prezzo indicativo`],[
[`acido`,`Acido citrico anidro`,`anticalcare, bollitore, caffè, lavatrice, lavastoviglie`,`supermercati (reparto detersivi), Tigotà, Acqua & Sapone, negozi di sfuso, online; in farmacia costa molto di più`,`6–12 €/kg`],
[`bicarb`,`Bicarbonato di sodio`,`pasta per forno e lavelli`,`ogni supermercato, anche al reparto alimentare; sacchi grandi online`,`2–4 €/kg`],
[`soda`,`Carbonato di sodio (soda Solvay)`,`sgrassatore, pavimenti, bucato con acqua dura`,`supermercati (reparto bucato), drogherie, ferramenta`,`2–4 €/kg`],
[`perc`,`Percarbonato di sodio`,`bucato bianco, fughe`,`supermercati, Tigotà, Action, negozi di sfuso, online`,`4–8 €/kg`],
[`alcol`,`Alcol etilico denaturato 90°`,`disinfettante 70%, vetri`,`supermercati, drogherie, farmacie`,`2,5–4 €/l`],
[`h2o2`,`Acqua ossigenata 10 volumi (3%)`,`disinfettante`,`farmacie, parafarmacie, supermercati`,`2–5 €/l`],
[`cand`,`Candeggina (leggi la % di cloro)`,`disinfezione quando serve`,`supermercati`,`≈ 1 €/l`],
[`piatti`,`Detersivo per piatti`,`multiuso, vetri, sgrassatore, muffa`,`supermercati`,`1,5–3 €/l`],
[`marsiglia`,`Sapone di Marsiglia in panetto`,`pretrattante macchie`,`supermercati, drogherie`,`1–3 € il panetto`],
[`demi`,`Acqua demineralizzata`,`anticalcare e vetri senza aloni`,`supermercati (reparto ferro da stiro)`,`0,3–0,6 €/l`],
[`flaconi`,`Spruzzini vuoti (uno opaco), imbuto, etichette`,`un flacone per ricetta, sempre etichettato`,`ferramenta, Action, Tigotà, online`,`1–2 € l'uno`],
[`dpi`,`Guanti in nitrile e occhiali protettivi`,`soda, percarbonato, candeggina`,`ferramenta, bricolage`,`5–10 € in tutto`],
[`ventosa`,`Sturalavandino a ventosa`,`scarichi`,`ferramenta, supermercati`,`3–8 €`],
[`raschietto`,`Raschietto per vetroceramica`,`piano a induzione`,`ferramenta, negozi di elettrodomestici, online`,`4–8 €`],
[`carbone`,`Carbone attivo in granuli`,`odori del frigorifero`,`negozi di acquariofilia, online`,`5–10 €`]
].map(r=>[`<label class="ck"><input type="checkbox" id="s-${r[0]}" data-nohot><span>${r[1]}</span></label>`,...r.slice(2)]),`stack shop`],
[`t-prove`,[`Livello`,`Che cosa vuol dire`],[
[`<span class="tag ev alto">Prove solide</span>`,`Lo indicano enti sanitari (CDC, OMS, ISS, EPA, USDA) o un test di laboratorio indipendente sulla stessa ricetta, e la chimica è ben nota. Puoi fidarti delle dosi.`],
[`<span class="tag ev medio">Prove parziali</span>`,`La chimica è solida e ci sono indicazioni dei produttori sui propri materiali (pavimenti, elettrodomestici, apparecchi) o di associazioni di consumatori, ma nessun test indipendente su queste dosi, oppure le fonti non sono d'accordo. Funziona, con qualche cautela.`],
[`<span class="tag ev basso">Prove deboli</span>`,`Solo indicazioni di chi vende l'ingrediente o il prodotto, o un meccanismo plausibile, senza test. Probabilmente funziona, ma non è dimostrato: prova prima in piccolo.`]
],``]
];

/* dati rapidi: dose, posa, durata, costo */
const Q={
anticalcare:[`soluzione madre 200 g/l, diluita per uso`,`da 5 minuti a un ciclo`,`settimane (stima)`,`≈ 3 €/l`],
bollitore:[`30 g per litro d'acqua appena bollita`,`15–20 min`,`si fa al momento`,`≈ 0,20 €`],
caffe:[`60 g per litro (5–7%)`,`programma della macchina`,`si fa al momento`,`≈ 0,40 € a ciclo`],
lavatrice:[`100 g in 500 ml, a vuoto a 60 °C`,`un ciclo`,`si fa al momento`,`≈ 0,80 € a ciclo`],
lavastoviglie:[`150 g in 1 l sul fondo, ciclo caldo`,`un ciclo`,`si fa al momento`,`≈ 1,20 € a ciclo`],
sgrassatore:[`200 g di soda e 100 ml di detersivo per litro`,`2–5 min, poi risciacqua`,`2–3 mesi`,`≈ 0,80 €/l`],
multiuso:[`10 ml di detersivo per piatti per litro`,`nessuna`,`1–2 settimane`,`≈ 0,05 €/l`],
vetri:[`200 ml di alcol e 5 gocce di detersivo per litro`,`nessuna`,`2–3 mesi`,`≈ 1 €/l`],
alcol70:[`780 ml di alcol 90° per litro`,`almeno 1 min`,`mesi, ben chiuso`,`≈ 3 €/l`],
perossido:[`acqua ossigenata 10 volumi, pura`,`1–10 min`,`flacone scuro, mesi`,`≈ 3 €/l`],
candeggina:[`20 ml di candeggina al 5% per litro`,`almeno 1 min`,`24 ore`,`≈ 0,02 €/l`],
bicarbonato:[`parti uguali di bicarbonato e acqua`,`da qualche decina di minuti a qualche ora`,`si fa al momento`,`≈ 0,60 € a forno`],
percarbonato:[`15–30 g per lavaggio, a 40–60 °C`,`ammollo 1–2 ore`,`polvere all'asciutto`,`≈ 0,20 € a lavaggio`],
marsiglia:[`panetto sulla macchia bagnata`,`qualche minuto`,`anni`,`pochi centesimi`],
soda:[`75 g in 5 l (pavimenti), 25 g a lavaggio`,`nessuna`,`polvere: anni`,`≈ 0,10 €`],
muffa:[`10 ml di detersivo per litro, poi asciuga`,`nessuna`,`1–2 settimane`,`pochi centesimi`],
fughe:[`30 g con poca acqua calda, in pasta`,`15–30 min`,`si fa al momento`,`≈ 0,20 €`],
scarichi:[`ventosa: pompare con forza più volte`,`nessuna`,`attrezzi per anni`,`3–8 € una volta`]
};
Object.assign(S,{
cc_cer:{t:`Confindustria Ceramica, Ceramica Amica 2021 (PDF), p. 25: acqua calda e detergente neutro`,u:`https://www.ceramica.info/cerinfo-content/uploads/2018/02/ITA_Ceramica-Amica_2021.pdf`},
panaria:{t:`Panaria Ceramica, Pulizia e manutenzione (PDF): neutro molto diluito, niente acidi e abrasivi`,u:`https://www.panaria.it/downloads/3887/156/PANARIA%20PULIZIA%20E%20MANUTENZIONE.pdf`},
italgr:{t:`Italgraniti, Cura e manutenzione 2022 (PDF): tabella macchie, acido solo dopo la posa`,u:`https://www.italgranitigroup.com/images/cataloghi_generali/cleaning_and_maintenance.pdf`},
marazzi:{t:`Marazzi, Come pulire il gres porcellanato`,u:`https://www.marazzi.it/blog/come-pulire-gres-porcellanato/`},
listone:{t:`Listone Giordano, CM 01 Cleaning, use and maintenance (PDF, 2026)`,u:`https://www.listonegiordano.com/docs/datasheet/en/CM%2001%20-%20Cleaning%20use%20and%20maintenance%20Listone%20Giordano.pdf`},
bona_daily:{t:`Bona, Daily clean: niente vapore né aceto sul legno`,u:`https://www.bona.com/en-us/homeowner/daily-clean`},
bona_vin:{t:`Bona, Avoid water and vinegar: l'aceto rovina la vernice`,u:`https://www.bona.com/en-us/homeowner/how-to/avoid-water-and-vinegar-to-best-clean-wood-floors`},
bona_faq:{t:`Bona, FAQ: niente candeggina, aceto, limone, ammoniaca`,u:`https://www.bona.com/en-us/homeowner/faq`},
bona_how:{t:`Bona, How to clean hardwood floors: frequenze`,u:`https://www.bona.com/en-us/homeowner/how-to/how-to-clean-hardwood-floors`},
junckers:{t:`Junckers, Cleaning and maintenance (pagina ufficiale)`,u:`https://www.junckers.com/wood-flooring/guidance/technical-advice/cleaning-and-maintenance`},
fila_cl:{t:`FILA, scheda Cleaner Pro (PDF): detergente neutro anche per cotto, 1:200`,u:`https://download.filasolutions.com/public/copyfiles/cleanerpro-ita-TDSplus.pdf`},
fila_matt:{t:`FILA, scheda Matt (PDF, 2025): cera per cotto da rinnovare ogni 2–3 mesi`,u:`https://download.filasolutions.com/public/copyfiles/matt-ita.pdf`},
el_hob:{t:`Electrolux, How to clean your induction hob`,u:`https://support.electrolux.co.uk/support-articles/article/how-to-clean-your-electrolux-induction-hob`},
miele_hob:{t:`Miele, manuale KM 6629 p. 51: zucchero e plastica da raschiare subito`,u:`https://www.manualslib.com/manual/1558639/Miele-Km-6629.html?page=51`},
bosch_hob:{t:`Bosch UK, Cleaning a glass hob`,u:`https://www.bosch-home.co.uk/customer-service/get-support/hobs/cleaning-glass-hob`},
bosch_scr:{t:`Bosch, Righe sul piano in vetroceramica: spugne ruvide e pagliette`,u:`https://www.bosch-home.com/kw/en/customer-service/get-support/ceramic-hob-scratch`},
which_kit:{t:`Which?, How to deep clean your kitchen appliances, 2026`,u:`https://www.which.co.uk/news/article/how-to-deep-clean-your-kitchen-appliances-aHT1a2N3Z0M3`},
samsung_mw:{t:`Samsung, pulizia del microonde con vapore`,u:`https://www.samsung.com/us/support/answer/ANS10004814/`},
ka_mw:{t:`KitchenAid, Steam cleaning del microonde`,u:`https://producthelp.kitchenaid.com/Cooking/Microwaves/Countertop_Microwave/Cleaning/Interior/Steam_Cleaning_-_Microwave`},
ac_mw:{t:`Altroconsumo, Come pulire il forno a microonde, 2024`,u:`https://www.altroconsumo.it/elettrodomestici/forni-a-microonde/consigli/come-pulire-il-forno-a-microonde`},
fda_mw:{t:`FDA, Microwave ovens: rischio di acqua surriscaldata`,u:`https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens`}
});

R.push(
{id:`gres`,t:`Pavimenti in gres e ceramica`,s:`Acqua calda e detergente neutro`,rooms:[`casa`],ev:`medio`,
v:`Basta un detergente neutro molto diluito; gli acidi solo per il calcare.`,
why:`Confindustria Ceramica e i produttori (Panaria, Italgraniti, Marazzi) indicano per la pulizia ordinaria acqua calda e detergente neutro senza cere. L'acido serve solo dopo la posa o contro calcare e ruggine; usato di routine opacizza il gres lappato e intacca le fughe cementizie. Per le macchie: alcalino su grasso, caffè, vino; acido su calcare e ruggine.`,
ing:[[`Detergente neutro senza cere`,`—`,`dose dell'etichetta, molto diluito (es. 25 ml in 5 l)`]],
steps:[`Togli prima la polvere con scopa o aspirapolvere: la sabbia riga.`,`Riempi il secchio con acqua calda e aggiungi poco detergente.`],
use:`Lava con mop strizzato. Tutti i giorni basta acqua calda; il detergente ogni 10–20 giorni (Panaria). Troppo detergente lascia aloni: in quel caso passa solo acqua. Su grasso ostinato (cucina, garage) usa la <a href="#soda">soda</a>, poi risciacqua.`,
yes:[`gres porcellanato, monocottura, ceramica smaltata`],no:[`cere, saponi oleosi, brillantanti (aloni sul gres)`,`pagliette e polveri abrasive`,`acidi di routine sul gres lappato o levigato`],
keep:`—`,safe:[`Nessun pericolo particolare con il detergente neutro.`],
src:[`cc_cer`,`panaria`,`italgr`,`marazzi`]},

{id:`parquet`,t:`Parquet e pavimenti in legno`,s:`Poca acqua, panno ben strizzato, niente aceto`,rooms:[`casa`],ev:`medio`,
v:`Detergente neutro molto diluito e panno quasi asciutto.`,
why:`Il legno non è impermeabile: troppa acqua lo gonfia e lo macchia. Bona sconsiglia aceto (rovina la vernice), saponi e cere (lasciano residui) e vapore (fa imbarcare le doghe); Listone Giordano esclude candeggina, ammoniaca, alcol e solventi, aggressivi soprattutto sull'oliato; Junckers indica il panno ben strizzato.`,
ing:[[`Detergente neutro specifico per legno (niente sapone)`,`—`,`50–100 ml del detergente in 5 l (dose del produttore)`],[`Acqua tiepida`,`—`,`5 l`]],
steps:[`Togli la polvere: aspirapolvere con spazzola morbida o mop asciutto.`,`Prepara il secchio con il detergente alla dose dell'etichetta.`],
use:`Panno strizzato bene, nel verso della venatura, senza risciacquo. Asciuga subito i liquidi versati. Polvere ogni giorno, lavaggio una volta a settimana o meno. Il parquet oliato va ravvivato con olio-cera circa ogni 6 mesi.`,
yes:[`parquet verniciato`,`parquet oliato, con detergente per oliato`],no:[`aceto, limone, candeggina, ammoniaca`,`sapone e detersivo per piatti (residui)`,`alcol e solventi`,`lavapavimenti a vapore`,`secchio bagnato o mop gocciolante`],
keep:`—`,safe:[`Nessun pericolo particolare.`],
src:[`listone`,`bona_vin`,`bona_daily`,`bona_faq`,`bona_how`,`junckers`]},

{id:`cotto`,t:`Pavimenti in cotto`,s:`Detergente neutro, rispettando il trattamento`,rooms:[`casa`],ev:`basso`,
v:`Neutro e diluito; prove solo da un produttore di trattamenti.`,
why:`Il cotto è poroso e di solito protetto con impregnanti e cere. L'unica fonte tecnica trovata (FILA) indica un detergente neutro molto diluito che non aggredisce il trattamento; i detergenti alcalini forti servono a togliere la cera, quindi usati spesso la consumano. Solvay sconsiglia la soda sul cotto. Che gli acidi rovinino il cotto grezzo non è dimostrato, ma sul cotto trattato a cera è prudente evitarli.`,
ing:[[`Detergente neutro`,`—`,`25 ml in 5 l d'acqua (1:200)`]],
use:`Lava con mop strizzato, senza risciacquo. La cera va rinnovata ogni 2–3 mesi.`,
yes:[`cotto trattato con impregnante o cera`],no:[`soda e sgrassatori alcalini di routine (tolgono la cera)`,`aceto e acido citrico sul cotto cerato`,`cotto grezzo non impermeabilizzato: va trattato prima`],
keep:`—`,safe:[`Nessun pericolo particolare.`],
src:[`fila_cl`,`fila_matt`,`solvay`]},

{id:`marmo`,t:`Marmo e pietre calcaree`,s:`pH neutro, mai acidi né abrasivi`,rooms:[`casa`,`cucina`,`bagno`],ev:`medio`,
v:`Detergente neutro o detersivo per piatti delicato, poi asciugare.`,
why:`Il Natural Stone Institute indica detergenti neutri, sapone per pietra o detersivo per piatti delicato in acqua tiepida. Limone, aceto e altri acidi opacizzano e corrodono le pietre calcaree; le creme abrasive le graffiano; alcuni smacchiatori per ruggine e pulitori per WC contengono acido fluoridrico, che rovina ogni pietra, granito compreso. Il trattamento protettivo riduce le macchie ma non le rende impossibili.`,
ing:[[`Detersivo per piatti`,`2–3 gocce`,`5 ml`],[`Acqua tiepida`,`500 ml`,`1 l`]],
use:`Passa con panno morbido, risciacqua con acqua pulita e asciuga: troppo detergente lascia striature. Sulle macchie tampona, non strofinare. Togli spesso la polvere: la sabbia riga.`,
yes:[`marmo, travertino, pietre calcaree`,`granito (lo stesso metodo va bene)`],no:[`aceto, limone, acido citrico, anticalcari`,`creme e polveri abrasive, pagliette`,`smacchiatori per ruggine e pulitori per WC`],
keep:`Una o due settimane, come il multiuso.`,safe:[`Mai mescolare ammoniaca e candeggina, anche sulla pietra.`],
src:[`nsi`,`laticrete`,`which_vin`]},

{id:`induzione`,t:`Piano a induzione e vetroceramica`,s:`Raschietto e detergente non abrasivo`,rooms:[`cucina`],ev:`medio`,
v:`Raschietto per lo sporco bruciato, poi detergente delicato.`,
why:`Electrolux, Bosch e Miele concordano: si pulisce a piano freddo con raschietto e detergente non abrasivo; zucchero, plastica e alluminio fusi vanno tolti subito, perché possono rovinare il vetro; le righe vengono dal lato ruvido della spugna e dalle pagliette. Miele avverte che il detersivo per piatti può lasciare una pellicola che macchia il vetro se non si toglie bene.`,
steps:[`Aspetta che il piano sia freddo, tranne per zucchero e plastica fusi (raschia subito, con guanti).`],
use:`Raschietto a lama tenuto inclinato sullo sporco bruciato. Poi detergente per vetroceramica o qualche goccia di detersivo con spugna morbida; risciacqua e asciuga con microfibra, così non restano aloni.`,
yes:[`vetroceramica e induzione`],no:[`polveri abrasive, pagliette, lato ruvido della spugna`,`creme, se non specifiche per vetroceramica`,`spugne gialle e verdi sul vetro opaco`,`detergente spruzzato sul piano caldo`],
keep:`—`,safe:[`Raschietto con la lama coperta quando non lo usi.`],
src:[`el_hob`,`bosch_hob`,`bosch_scr`,`miele_hob`,`which_kit`]},

{id:`microonde`,t:`Microonde con il vapore`,s:`Una ciotola d'acqua ammorbidisce lo sporco`,rooms:[`cucina`,`elettro`],ev:`medio`,
v:`Funziona: il vapore stacca lo sporco, poi basta un panno.`,
why:`Samsung, Which? e Altroconsumo indicano lo stesso metodo: una ciotola d'acqua portata a ebollizione riempie di vapore la camera e ammorbidisce gli schizzi (alcuni modelli, come KitchenAid, hanno un programma vapore apposta). Limone o aceto sono facoltativi (il limone serve per gli odori). L'FDA avverte che l'acqua sola in una tazza pulita può surriscaldarsi senza bollire e schizzare di colpo.`,
ing:[[`Acqua`,`250–500 ml`,`—`],[`Aceto o succo di limone (facoltativo)`,`2–3 cucchiai`,`—`]],
steps:[`Metti l'acqua in una ciotola adatta al microonde, larga.`,`Aggiungi aceto o limone se vuoi.`],
use:`Massima potenza per 3–5 minuti o finché bolle. Aspetta 2 minuti <b>a sportello chiuso</b>, poi togli la ciotola con un guanto da forno e passa un panno umido con un po' di detersivo. Piatto girevole a parte, nel lavello.`,
yes:[`interno in acciaio o smaltato`,`piatto girevole`],no:[`pagliette e abrasivi`,`alcol, ammoniaca, candeggina all'interno`],
keep:`Si fa al momento.`,safe:[`<b>Acqua surriscaldata</b>: non superare i tempi, aspetta prima di aprire, apri girando il viso.`,`Ciotola bollente: guanto da forno.`],
src:[`ac_mw`,`samsung_mw`,`ka_mw`,`which_kit`,`fda_mw`]}
);
Object.assign(Q,{
gres:[`detergente neutro molto diluito`,`nessuna`,`—`,`pochi centesimi`],
parquet:[`detergente neutro alla dose dell'etichetta, panno strizzato`,`nessuna`,`—`,`pochi centesimi`],
cotto:[`25 ml di detergente neutro in 5 l`,`nessuna`,`—`,`pochi centesimi`],
marmo:[`5 ml di detersivo per litro, poi asciugare`,`nessuna`,`1–2 settimane`,`pochi centesimi`],
induzione:[`raschietto + detergente non abrasivo`,`nessuna`,`—`,`raschietto ≈ 5 €`],
microonde:[`250–500 ml d'acqua, limone facoltativo`,`3–5 min + 2 a sportello chiuso`,`al momento`,`pochi centesimi`]
});

Object.assign(S,{
fsis_fridge:{t:`USDA FSIS, Refrigeration & food safety: 4 °C, acqua calda e sapone, bicarbonato contro gli odori`,u:`https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/refrigeration`},
fsis_emerg:{t:`USDA FSIS, Keep your food safe during emergencies: sanificare con candeggina 1 cucchiaio per gallone`,u:`https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/emergencies/keep-your-food-safe-during-emergencies`},
tamu:{t:`Texas A&M AgriLife Extension, Removing odors from refrigerators (PDF): bicarbonato, aceto, carbone attivo`,u:`https://agrilifeextension.tamu.edu/wp-content/uploads/2025/04/ER005-Removing-Odors-from-Ref.pdf`},
atk:{t:`America's Test Kitchen, prova di un mese: il carbone attivo toglie gli odori meglio del bicarbonato`,u:`https://www.americastestkitchen.com/how-tos/8892-a-more-effective-fridge-deodorizer`},
jhu:{t:`Johns Hopkins University (ScienceDaily 1998): argento pulito con alluminio e bicarbonato, ricetta NIST`,u:`https://www.sciencedaily.com/releases/1998/12/981208155359.htm`},
ucd:{t:`UC Davis, LibreTexts: pulizia elettrochimica dell'argento`,u:`https://chem.libretexts.org/Courses/University_of_California_Davis/UCDemos/Cleaning_Silverware__Electrochemical_Reaction`},
cci:{t:`Canadian Conservation Institute, CCI Notes 9/7: cura dell'argento e limiti dei metodi a immersione`,u:`https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-silver.html`},
zare:{t:`Zareshahrabadi e coll., Sci Rep 2023: funghi nell'82% delle lavatrici, soprattutto nella guarnizione`,u:`https://pmc.ncbi.nlm.nih.gov/articles/PMC10695939/`},
babic:{t:`Babič e coll., Fungal Biology 2015: funghi nel 79% delle lavatrici (cassetto e guarnizione)`,u:`https://doi.org/10.1016/j.funbio.2014.10.007`},
el_wm:{t:`Electrolux, lavatrice che fa cattivo odore: lavaggio a vuoto mensile, sportello socchiuso`,u:`https://support.electrolux.co.uk/support-articles/article/washing-machine-emits-unpleasant-smell`},
samsung_wm:{t:`Samsung UK, manutenzione della lavatrice: filtro 5–6 volte l'anno`,u:`https://www.samsung.com/uk/support/home-appliances/washing-machine-maintenance-tips-to-keep-your-machine-running-smoothly/`},
lg_wm:{t:`LG Italia, come evitare i cattivi odori in lavatrice, 2026`,u:`https://www.lg.com/it/magazine/how-to-stop-a-washing-machine-from-smelling/`},
bosch_odori:{t:`Bosch Italia, odori all'interno della lavatrice: lavare regolarmente a 60 °C`,u:`https://www.bosch-home.com/it/assistenza/servizio-assistenza/odori-all-interno-della-lavatrice`},
which_wm:{t:`Which?, How to clean a smelly washing machine, 2026`,u:`https://www.which.co.uk/reviews/washing-machines/article/how-to-clean-a-smelly-washing-machine-aHXyh7Y8N8u4`},
ac_odori:{t:`Altroconsumo, Come evitare i cattivi odori in lavatrice, 2025`,u:`https://www.altroconsumo.it/elettrodomestici/lavatrici/consigli/come-evitare-i-cattivi-odori-in-lavatrice`},
bosch_dw:{t:`Bosch UK, Clean your dishwasher: filtro ogni 2 settimane, bracci ogni 6 mesi`,u:`https://www.bosch-home.co.uk/en/c/spotlight/bltdb88363c39b11bb1/customer-service/dishwasher-hub/clean-dishwasher`},
bosch_dw_it:{t:`Bosch Italia, come curare la lavastoviglie: anticalcare a vuoto una volta l'anno`,u:`https://www.bosch-home.com/it/it/c/article/blt23a968a7a6179e9b/scopri-bosch/bosch-stories/come-curare-la-tua-lavastoviglie-per-farla-durare-piu-a-lungo`},
miele_dw:{t:`Miele, manuale lavastoviglie G 7410–7427 (PDF): filtro, bracci, guarnizioni`,u:`https://media.miele.com/downloads/83/0a/00_96106053F2151EDCB5E92A13EC39830A.pdf`},
lg_dw:{t:`LG Italia, guida alla manutenzione della lavastoviglie`,u:`https://www.lg.com/it/guida-alla-manutenzione-della-lavastoviglie/`},
nespresso_faq:{t:`Nespresso, FAQ: decalcificare ogni 1–2 mesi con acqua dura, 3–6 con acqua dolce`,u:`https://www.contact.nespresso.com/faq/pl/en/detail/11600`},
dlgs18:{t:`D.Lgs 18/2023 (Gazzetta Ufficiale, PDF): il gestore pubblica la durezza dell'acqua e la indica agli utenti`,u:`https://www.gazzettaufficiale.it/eli/gu/2023/03/06/55/sg/pdf`}
});

R.push(
{id:`frigorifero`,t:`Frigorifero pulito e senza odori`,s:`Acqua calda e sapone; carbone attivo per gli odori`,rooms:[`cucina`,`elettro`],ev:`alto`,
v:`Acqua calda e sapone; per gli odori il carbone attivo funziona meglio del bicarbonato.`,
why:`Il servizio di sicurezza alimentare USA (FSIS) indica: asciugare subito ciò che si versa, lavare con acqua calda e sapone e risciacquare, evitare solventi e abrasivi che danno sapore al cibo; temperatura a 4 °C o meno; buttare i cibi scaduti ogni settimana. Per sanificare dopo cibo avariato o un guasto: candeggina molto diluita. Il bicarbonato aperto sul ripiano è consigliato, ma senza prove: in una prova di un mese il carbone attivo ha tolto gli odori molto meglio.`,
ing:[[`Detersivo per piatti`,`2–3 gocce`,`5 ml`],[`Acqua calda`,`500 ml`,`1 l`],[`Per sanificare: candeggina al 5%`,`2 ml`,`4 ml (≈ 200 ppm)`]],
steps:[`Togli il cibo e mettilo in una borsa frigo.`,`Estrai ripiani e cassetti e lavali nel lavello con acqua calda e detersivo.`],
use:`Lava pareti, porta e <b>guarnizioni</b> con il panno, risciacqua con acqua pulita e asciuga. Dopo cibo avariato o un guasto (FSIS), passa la soluzione di candeggina, lascia agire qualche minuto e risciacqua. Odori ostinati: acqua e aceto in parti uguali, poi lascia la porta aperta 15 minuti. Contro gli odori nei giorni seguenti: una ciotolina di carbone attivo.`,
yes:[`ripiani in vetro e plastica, pareti, guarnizioni`],no:[`solventi, abrasivi, detergenti profumati (il cibo ne prende l'odore)`,`acqua bollente sui ripiani di vetro freddi`],
keep:`—`,safe:[`Candeggina e aceto mai insieme né uno dopo l'altro senza risciacquo.`],
src:[`fsis_fridge`,`fsis_emerg`,`tamu`,`atk`]},

{id:`lavastoviglie-filtro`,t:`Filtro, bracci e guarnizioni della lavastoviglie`,s:`La manutenzione che evita odori e stoviglie sporche`,rooms:[`cucina`,`elettro`],ev:`medio`,
v:`Filtro ogni 1–2 settimane: è la cosa che conta di più.`,
why:`Bosch indica il filtro almeno ogni 2 settimane, LG ogni settimana, Miele lo segnala dopo 50 programmi. I bracci vanno controllati ogni 2–6 mesi. Miele avverte che guarnizioni e bordi dello sportello non sono raggiunti dall'acqua e fanno muffa, e consiglia un programma a 75 °C al mese se si usano spesso programmi freddi. LG avverte che l'aceto usato spesso rovina le guarnizioni.`,
steps:[`Svita il filtro sul fondo della vasca (di solito un quarto di giro).`],
use:`Sciacqua il filtro sotto l'acqua corrente con uno spazzolino e poco detersivo, rimettilo bene in sede: <b>mai lavare senza filtro</b>. Ogni 2–4 mesi sfila i bracci e libera i fori con uno stuzzicadenti. Passa un panno umido su guarnizioni e bordi dello sportello. Se usi spesso programmi eco o freddi, un ciclo caldo a vuoto al mese.`,
yes:[`filtro, bracci, guarnizioni`],no:[`aceto di routine (guarnizioni)`,`detergenti al cloro o abrasivi sull'acciaio`],
keep:`—`,safe:[`Lavastoviglie spenta e fredda prima di toccare il filtro.`],
src:[`bosch_dw`,`miele_dw`,`lg_dw`,`bosch_dw_it`]},

{id:`guarnizione`,t:`Lavatrice senza muffa e odori`,s:`Guarnizione, cassetto, filtro e lavaggio caldo a vuoto`,rooms:[`bucato`,`elettro`],ev:`medio`,
v:`Sportello socchiuso, guarnizione asciutta e un lavaggio caldo al mese.`,
why:`Due studi hanno trovato funghi nell'80% circa delle lavatrici, soprattutto nella guarnizione e nel cassetto; nelle lavatrici che puzzavano, però, prevalevano i batteri. Electrolux, LG e Which? consigliano un lavaggio a vuoto a 60 °C o più ogni mese (Samsung un ciclo di pulizia ogni 40 lavaggi), sportello e cassetto socchiusi dopo il lavaggio; Bosch avverte che i lavaggi frequenti a bassa temperatura causano odori. Il filtro della pompa va pulito da una volta al mese a 5–6 volte l'anno, il cassetto ogni 2 mesi. Which? e Altroconsumo sconsigliano la candeggina pura in lavatrice.`,
ing:[[`Detersivo per piatti`,`2–3 gocce`,`5 ml`],[`Acqua tiepida`,`500 ml`,`1 l`]],
steps:[`Dopo ogni lavaggio: asciuga la piega della guarnizione con un panno e lascia sportello e cassetto socchiusi.`],
use:`<b>Ogni mese</b>: programma cotone a 60–90 °C a vuoto (o il programma "pulizia cestello"). <b>Ogni 2 mesi</b>: sfila il cassetto, lavalo con acqua calda e spazzolino. <b>Filtro della pompa</b>: a macchina spenta e fredda, con un panno e una bacinella sotto, ogni 1–2 mesi. Con muffa nera sulla guarnizione: soluzione di detersivo e spazzolino; se resta la macchia, il pigmento è dentro la gomma.`,
yes:[`guarnizione, cassetto, filtro, oblò`],no:[`candeggina pura, aceto di routine (gomme)`,`aprire il filtro con acqua calda dentro`],
keep:`Si fa al momento.`,safe:[`Filtro: esce acqua, a volte molta; fai attenzione alle prese elettriche.`],
src:[`zare`,`babic`,`el_wm`,`samsung_wm`,`lg_wm`,`bosch_odori`,`which_wm`,`ac_odori`,`ac_lavatrice`]},

{id:`argento`,t:`Argento annerito con alluminio e bicarbonato`,s:`Reazione elettrochimica: l'argento non si consuma`,rooms:[`cucina`,`casa`],ev:`medio`,
v:`Funziona sulle posate e sull'argento massiccio; non su oggetti delicati o argentati.`,
why:`L'annerimento è solfuro d'argento. A contatto con l'alluminio in una soluzione calda, l'alluminio si corrode e riduce il solfuro di nuovo ad argento metallico, mentre lo zolfo va in soluzione (da qui l'odore di uova marce): l'argento non viene asportato come con le paste abrasive. È una dimostrazione standard nei corsi di chimica (UC Davis) e una ricetta del NIST. Il Canadian Conservation Institute descrive lo stesso metodo con la soda e avverte: gli oggetti trattati possono annerire più in fretta, l'argentato può rovinarsi, e non vanno immersi oggetti cavi o con parti non metalliche.`,
ing:[[`Bicarbonato di sodio`,`30–40 g (2–2½ cucchiai)`,`60–75 g (4–5 cucchiai)`],[`Acqua molto calda`,`500 ml`,`1 l`],[`Foglio di alluminio`,`un foglio sul fondo`,`un foglio sul fondo`]],
steps:[`Fodera il fondo di una pentola in vetro, acciaio o smalto (non alluminio) con il foglio, lato lucido in alto.`,`Aggiungi l'acqua molto calda e sciogli il bicarbonato: fa schiuma.`],
use:`Immergi l'argento <b>a contatto</b> con l'alluminio. Lascia 5–30 minuti (scaldando piano se l'annerimento è forte), girando i pezzi. Risciacqua, meglio con acqua demineralizzata, asciuga e lucida con un panno morbido: senza lucidatura resta opaco.`,
yes:[`posate e oggetti in argento massiccio`],no:[`argentato sottile`,`oggetti con parti incollate, legno, osso, avorio, feltro`,`oggetti cavi sigillati (manici di coltelli)`,`pezzi antichi o con patina voluta nei rilievi`],
keep:`Si prepara al momento.`,safe:[`Si sente odore di uova marce (solfuri): finestra aperta.`,`Acqua molto calda: attenzione agli schizzi.`],
src:[`jhu`,`ucd`,`cci`]}
);
Object.assign(Q,{
frigorifero:[`acqua calda e qualche goccia di detersivo`,`nessuna`,`—`,`pochi centesimi`],
[`lavastoviglie-filtro`]:[`spazzolino e acqua corrente`,`nessuna`,`—`,`gratis`],
guarnizione:[`ciclo a vuoto a 60–90 °C ogni mese`,`un ciclo`,`—`,`energia di un lavaggio`],
argento:[`60–75 g di bicarbonato per litro + alluminio`,`5–30 min`,`al momento`,`≈ 0,30 €`]
});

/* manutenzione: d = giorni; calc = dipende dalla durezza */
const MNT=[
{id:`m-filtro-lvs`,t:`Lavastoviglie: pulire il filtro`,d:14,link:`lavastoviglie-filtro`},
{id:`m-frigo`,t:`Frigorifero: togliere i cibi scaduti`,d:7,link:`frigorifero`},
{id:`m-lav-caldo`,t:`Lavatrice: lavaggio caldo a vuoto`,d:30,link:`guarnizione`},
{id:`m-lav-filtro`,t:`Lavatrice: filtro della pompa`,d:60,link:`guarnizione`},
{id:`m-lav-cassetto`,t:`Lavatrice: lavare il cassetto`,d:60,link:`guarnizione`},
{id:`m-caffe`,t:`Macchina del caffè: decalcificare`,calc:1,d:{dura:45,media:75,dolce:135},link:`caffe`},
{id:`m-bollitore`,t:`Bollitore: togliere il calcare`,calc:1,d:{dura:21,media:30,dolce:45},link:`bollitore`},
{id:`m-lav-calcare`,t:`Lavatrice: anticalcare`,calc:1,d:{dura:90,media:120,dolce:180},link:`lavatrice`},
{id:`m-lvs-bracci`,t:`Lavastoviglie: bracci irroranti`,d:90,link:`lavastoviglie-filtro`},
{id:`m-lvs-calcare`,t:`Lavastoviglie: anticalcare a vuoto (se c'è patina)`,d:365,link:`lavastoviglie`},
{id:`m-cotto`,t:`Cotto: rinnovare la cera`,d:75,link:`cotto`},
{id:`m-parquet`,t:`Parquet oliato: olio-cera`,d:180,link:`parquet`}
];
let MNTSRC=[`nespresso_faq`,`bosch_dw`,`miele_dw`,`el_wm`,`samsung_wm`,`ac_lavatrice`,`bosch_dw_it`,`fsis_fridge`,`fila_matt`,`listone`].map(k=>L(k,S[k].t.split(/[,:]/)[0])).join(' · ')+`. Le frequenze legate alla durezza sono indicative: le classi dolce, media e dura non hanno una definizione ufficiale italiana. La durezza la pubblica il tuo gestore dell'acquedotto (`+L('dlgs18','D.Lgs 18/2023')+`).`;

/* prezzi e costi modificabili: [nome, unità, prezzo indicativo] */
const ING={citrico:[`Acido citrico`,`kg`,8],bic:[`Bicarbonato`,`kg`,3],soda:[`Carbonato di sodio`,`kg`,3],perc:[`Percarbonato`,`kg`,6],alcol:[`Alcol denaturato 90°`,`l`,3.5],h2o2:[`Acqua ossigenata 3%`,`l`,4],cand:[`Candeggina`,`l`,1],piatti:[`Detersivo per piatti`,`l`,2],demi:[`Acqua demineralizzata`,`l`,0.4]};
const COST=[
[`anticalcare`,`Anticalcare spray`,`/l`,{citrico:.2,demi:1},`3,9 €/l`,`il fai da te ha vinto il test`],
[`sgrassatore`,`Sgrassatore`,`/l`,{soda:.2,piatti:.1},`4,5 €/l`,`pari a uno sgrassatore medio`],
[`vetri`,`Vetri`,`/l`,{alcol:.2,demi:.8,piatti:.0005},`2,5–4 €/l`,``],
[`multiuso`,`Multiuso`,`/l`,{piatti:.01},`2–4 €/l`,``],
[`alcol70`,`Alcol 70%`,`/l`,{alcol:.78},`9,7 €/l`,`confronto con disinfettante spray`],
[`perossido`,`Acqua ossigenata 3%`,`/l`,{h2o2:1},`9,7 €/l`,`si compra già pronta`],
[`candeggina`,`Candeggina 0,1%`,`/l`,{cand:.02},`9,7 €/l`,`va rifatta ogni giorno`],
[`caffe`,`Decalcificante caffè, un ciclo`,``,{citrico:.03},`diversi euro`,`solo se il manuale lo permette`],
[`lavatrice`,`Anticalcare lavatrice, un ciclo`,``,{citrico:.1},`1–3 €`,`Bosch lo sconsiglia`],
[`lavastoviglie`,`Anticalcare lavastoviglie, un ciclo`,``,{citrico:.15},`2–4 €`,``],
[`percarbonato`,`Percarbonato, un lavaggio`,``,{perc:.03},`0,25–0,40 €`,`gli smacchiatori di discount vanno bene`],
[`bicarbonato`,`Pasta di bicarbonato, un forno`,``,{bic:.2},`2–4 €`,`non toglie il carbonizzato`],
[`argento`,`Argento, una pulizia`,``,{bic:.07},`pasta per argento: 5–10 € a tubetto`,``]
];

/* etichette: [titolo breve, avvertenza] */
const LAB={
anticalcare:[`Anticalcare 20%`,`Acido citrico. Irrita gli occhi. Mai con candeggina.`],
sgrassatore:[`Sgrassatore`,`Alcalino: guanti, non negli occhi. Lontano dai bambini.`],
multiuso:[`Multiuso`,`Detersivo diluito. Usare entro 2 settimane.`],
vetri:[`Vetri`,`Contiene alcol: infiammabile. Mai con candeggina.`],
alcol70:[`Alcol 70%`,`Infiammabile. Lontano da fiamme. Mai con candeggina.`],
perossido:[`Acqua ossigenata 3%`,`Tenere al buio. Mai con aceto o candeggina.`],
candeggina:[`Candeggina 0,1%`,`Buttare dopo 24 ore. Mai con acidi, ammoniaca, alcol.`],
marmo:[`Pietra e marmo`,`Detergente neutro. Usare entro 2 settimane.`]
};

/* guida per materiale: [prodotto, si|cauto|no, perché] */
const MAT={
marmo:{n:`Marmo e travertino`,tip:`Solo detergenti a pH neutro: ogni acido incide la pietra, anche se trattata.`,r:[
 [`Detergente neutro o detersivo per piatti`,`si`,`poche gocce in acqua tiepida, poi asciugare`],
 [`Acido citrico, aceto, limone, anticalcari`,`no`,`sciolgono il carbonato di calcio: opacizzano e corrodono`],
 [`Bicarbonato e creme abrasive`,`no`,`graffiano la lucidatura`],
 [`Smacchiatori per ruggine, pulitori per WC`,`no`,`possono contenere acido fluoridrico`],
 [`Candeggina, soda, alcol`,`cauto`,`non neutri: solo se serve, in un punto nascosto e con risciacquo`]],src:[`nsi`,`laticrete`]},
granito:{n:`Granito`,tip:`Più resistente del marmo, ma la lucidatura e il trattamento temono acidi e abrasivi.`,r:[
 [`Detergente neutro o detersivo per piatti`,`si`,`il metodo più sicuro`],
 [`Aceto, limone, acido citrico`,`no`,`Which? e il Natural Stone Institute li sconsigliano`],
 [`Pulitori con acido fluoridrico (antiruggine, WC)`,`no`,`rovinano ogni pietra`],
 [`Alcol 70%`,`cauto`,`per disinfettare, poi risciacquo`]],src:[`which_vin`,`nsi`]},
gres:{n:`Gres e ceramica`,tip:`Resistono quasi a tutto; le fughe cementizie sono il punto debole.`,r:[
 [`Detergente neutro`,`si`,`pulizia di tutti i giorni, senza cere`],
 [`Soda o sgrassatore alcalino`,`si`,`grasso, caffè, vino; poi risciacquo`],
 [`Acido citrico`,`cauto`,`solo su calcare e ruggine; sul gres lappato diluito, non sulle fughe`],
 [`Bicarbonato`,`si`,`abrasivo dolce sulla ceramica`],
 [`Candeggina diluita, acqua ossigenata, alcol`,`si`,`quando serve disinfettare`],
 [`Cere, brillantanti, saponi oleosi`,`no`,`lasciano aloni sul gres`]],src:[`cc_cer`,`italgr`,`marazzi`]},
fughe:{n:`Fughe cementizie`,tip:`Il cemento è alcalino: gli acidi usati spesso lo sciolgono.`,r:[
 [`Percarbonato in pasta`,`si`,`schiarisce, ed è alcalino come il cemento`],
 [`Detergente neutro`,`si`,`pulizia normale`],
 [`Acido citrico, aceto`,`cauto`,`uso occasionale; ripetuto indebolisce la fuga`],
 [`Candeggina`,`cauto`,`schiarisce ma può scolorire le fughe colorate`]],src:[`hg_fughe`,`hera_perc`]},
cotto:{n:`Cotto`,tip:`Poroso e di solito cerato: detergente neutro, poco alla volta.`,r:[
 [`Detergente neutro diluito`,`si`,`non toglie il trattamento`],
 [`Soda e sgrassatori alcalini`,`no`,`sciolgono la cera; Solvay sconsiglia la soda sul cotto`],
 [`Aceto, acido citrico`,`cauto`,`da evitare sul cotto cerato; sul grezzo non ci sono prove`]],src:[`fila_cl`,`fila_matt`,`solvay`]},
legno:{n:`Parquet e legno`,tip:`Poca acqua e pH neutro: il legno si gonfia e la finitura si rovina.`,r:[
 [`Detergente neutro per legno`,`si`,`molto diluito, panno strizzato`],
 [`Aceto, limone, candeggina, ammoniaca`,`no`,`rovinano la finitura e lasciano aloni`],
 [`Alcol e solventi`,`no`,`aggressivi, soprattutto sull'oliato`],
 [`Soda`,`no`,`Solvay la esclude sul legno`],
 [`Vapore`,`no`,`calore e acqua fanno imbarcare le doghe`]],src:[`listone`,`bona_vin`,`bona_faq`,`solvay`]},
inox:{n:`Acciaio inox`,tip:`Resistente: attenzione solo all'abrasione e al cloro lasciato a lungo.`,r:[
 [`Acido citrico`,`si`,`toglie il calcare, più delicato dell'aceto`],
 [`Detergente, alcol, acqua ossigenata`,`si`,`nessun problema`],
 [`Soda e sgrassatore alcalino`,`si`,`sul grasso, poi risciacquo`],
 [`Bicarbonato`,`cauto`,`micrograffi sull'acciaio lucidato a specchio`],
 [`Candeggina`,`cauto`,`risciacquare: il cloro lasciato a lungo macchia`],
 [`Pagliette metalliche`,`no`,`righe e punti di ruggine`]],src:[`ac_citrico`,`which_bic`]},
alluminio:{n:`Alluminio`,tip:`Teme sia gli acidi sia gli alcalini forti.`,r:[
 [`Detersivo per piatti`,`si`,`acqua calda e spugna morbida`],
 [`Acido citrico, aceto`,`no`,`con i cloruri dell'acqua corrodono l'alluminio`],
 [`Soda, sgrassatori alcalini`,`no`,`lo anneriscono`],
 [`Candeggina`,`no`,`corrode`]],src:[`seri`,`solvay`]},
rame:{n:`Rame, ottone, argento`,tip:`Metalli che si ossidano: niente ossidanti.`,r:[
 [`Detersivo per piatti`,`si`,`pulizia normale`],
 [`Acqua ossigenata, candeggina, percarbonato`,`no`,`li ossidano e li macchiano`],
 [`Anticalcari acidi`,`no`,`Altroconsumo li sconsiglia su rame, argento e oro`]],src:[`ac_test`]},
vetro:{n:`Vetro e specchi`,tip:`Quasi tutto va bene; il problema sono gli aloni.`,r:[
 [`Acqua demineralizzata, alcol, una goccia di detersivo`,`si`,`la ricetta vetri`],
 [`Acido citrico al 10%`,`si`,`solo per il calcare (box doccia)`],
 [`Aceto da solo`,`cauto`,`toglie il calcare ma non il grasso: aloni`],
 [`Abrasivi`,`cauto`,`no su vetri trattati o antiriflesso`]],src:[`ac_vetri`]},
vetroceramica:{n:`Vetroceramica e induzione`,tip:`Raschietto e prodotti non abrasivi.`,r:[
 [`Raschietto a lama`,`si`,`sullo sporco bruciato, a piano freddo`],
 [`Detergente per vetroceramica o poco detersivo`,`si`,`poi risciacqua e asciuga`],
 [`Creme abrasive, pagliette, spugna ruvida`,`no`,`righe permanenti`],
 [`Zucchero o plastica fusi lasciati raffreddare`,`no`,`raschiali subito: possono rovinare il vetro`]],src:[`el_hob`,`bosch_scr`,`miele_hob`]},
plastica:{n:`Plastica dura`,tip:`Resistente; gli abrasivi la opacizzano.`,r:[
 [`Detergente, candeggina diluita, acqua ossigenata`,`si`,`nessun problema`],
 [`Alcol 70%`,`cauto`,`occasionale: con l'uso ripetuto certe plastiche si induriscono`],
 [`Bicarbonato`,`cauto`,`può rigare le plastiche lucide`]],src:[`cdc_chem`]},
plexi:{n:`Plexiglass e acrilico`,tip:`Delicato: solo acqua e detergente.`,r:[
 [`Acqua e detersivo, panno morbido`,`si`,`unico metodo sicuro`],
 [`Alcol e solventi`,`no`,`fanno crepe sottili`],
 [`Abrasivi`,`no`,`righe`]],src:[`cdc_chem`]},
gomma:{n:`Gomma e guarnizioni`,tip:`Gli acidi e l'alcol ripetuti le induriscono o le gonfiano.`,r:[
 [`Acqua e detersivo, poi asciugare`,`si`,`pulizia normale`],
 [`Aceto`,`no`,`Bosch: attacca le parti in gomma`],
 [`Acido citrico`,`cauto`,`occasionale e risciacquato; Bosch lo esclude in lavatrice`],
 [`Alcol`,`cauto`,`l'uso ripetuto indurisce e gonfia la gomma`]],src:[`bosch_ace`,`bosch_cit`,`cdc_chem`]},
smalto:{n:`Smalto (vasca, forno)`,tip:`Duro ma graffiabile; gli acidi forti lo opacizzano.`,r:[
 [`Detergente, bicarbonato in pasta`,`si`,`sporco unto e aloni`],
 [`Acido citrico`,`cauto`,`Altroconsumo: attenzione alle vasche smaltate; prova prima e risciacqua`],
 [`Abrasivi forti, pagliette`,`no`,`righe`]],src:[`ac_test`,`ac_forno`]},
tessuti:{n:`Tessuti colorati`,tip:`Gli ossidanti schiariscono i colori.`,r:[
 [`Sapone di Marsiglia sulla macchia`,`si`,`pretrattamento`],
 [`Percarbonato`,`cauto`,`solo colorati resistenti, dopo una prova`],
 [`Candeggina, acqua ossigenata`,`no`,`scolorano`],
 [`Percarbonato su lana e seta`,`no`,`le rovina`]],src:[`ac_smacch`,`ac_marsiglia`]}
};
Object.assign(S,{
gia_clean:{t:`GIA, How to clean jewelry (2015): acqua tiepida, poco detersivo, spazzolino morbido; niente cloro`,u:`https://4cs.gia.edu/en-us/blog/holiday-buying-guide-clean-jewelry/`},
gia_dia:{t:`GIA, Diamond care and cleaning`,u:`https://www.gia.edu/diamond-care-cleaning`},
gia_eme:{t:`GIA, Emerald care and cleaning: niente ultrasuoni né vapore`,u:`https://www.gia.edu/emerald-care-cleaning`},
gia_opal:{t:`GIA, Opal care and cleaning`,u:`https://www.gia.edu/opal-care-cleaning`},
gia_turq:{t:`GIA, Turquoise care and cleaning`,u:`https://www.gia.edu/turquoise-care-cleaning`},
gia_tanz:{t:`GIA, Tanzanite care and cleaning: niente ultrasuoni né vapore`,u:`https://www.gia.edu/tanzanite-care-cleaning`},
gia_pearl:{t:`GIA, Pearl care and cleaning: acidi, cosmetici, sudore e calore le rovinano`,u:`https://www.gia.edu/pearl-care-cleaning`},
ja:{t:`Jewelers of America, Care and cleaning tips: cloro e acqua salata scoloriscono oro e platino`,u:`https://www.jewelers.org/find-a-jeweler/repair-care/care-cleaning-tips/`},
zeiss:{t:`ZEISS, Come pulire gli occhiali (2022)`,u:`https://www.zeiss.com/vision-care/en/eye-health-and-care/health-prevention/whats-the-right-way-to-clean-and-care-for-your-glasses.html`},
which_glasses:{t:`Which?, How to clean your glasses, 2026 (con il College of Optometrists)`,u:`https://www.which.co.uk/reviews/opticians-stores/article/how-to-safely-clean-your-glasses-and-sunglasses-abjZD1m7RGXn`},
coo:{t:`College of Optometrists (2022), pagina sulle lenti a contatto con una nota sugli occhiali: niente detersivo per piatti sulle lenti`,u:`https://lookafteryoureyes.org/news-and-views/how-to-look-after-your-contact-lenses/`},
apple:{t:`Apple, How to clean your Apple products (2026)`,u:`https://support.apple.com/en-us/103258`},
samsung_ph:{t:`Samsung UK, How do I clean my Galaxy phone`,u:`https://www.samsung.com/uk/support/mobile-devices/how-do-i-clean-my-galaxy-phone/`},
pixel:{t:`Google, Clean your Pixel phone`,u:`https://support.google.com/pixelphone/answer/7533987?hl=en`},
samsung_tv:{t:`Samsung UK, How should I clean my TV screen`,u:`https://www.samsung.com/uk/support/tv-audio-video/how-should-i-clean-my-tv-screen/`},
lg_tv:{t:`LG, How to safely clean your TV screen`,u:`https://www.lg.com/us/support/help-library/how-to-safely-clean-and-maintain-your-lg-tv-screen--20155478524888`},
fda_listeria:{t:`FDA, Listeria: sanificare i taglieri con 1 cucchiaio di candeggina per gallone`,u:`https://www.fda.gov/food/foodborne-pathogens/listeria-listeriosis`},
ak1994:{t:`Ak, Cliver e Kaspar, J Food Prot 1994: i taglieri di plastica non sono più igienici del legno`,u:`https://doi.org/10.4315/0362-028X-57.1.16`},
ars_sponge:{t:`USDA ARS 2007: microonde e lavastoviglie eliminano oltre il 99,9% dei batteri delle spugne`,u:`https://www.ars.usda.gov/news-events/news/research-news/2007/best-ways-to-clean-kitchen-sponges/`},
sharma2008:{t:`Sharma e coll., Food Control 2008 (PDF): spugna bagnata, 1 minuto; asciutta è un rischio d'incendio`,u:`https://www.ars.usda.gov/ARSUserFiles/37027/2008SharmaEtAl_InPress_%20FoodControl.pdf`},
cardinale:{t:`Cardinale e coll., Sci Rep 2017: le spugne "sanificate" non hanno meno batteri; sostituirle ogni settimana`,u:`https://pmc.ncbi.nlm.nih.gov/articles/PMC5517580/`},
tefal:{t:`Tefal UK, istruzioni d'uso delle padelle antiaderenti`,u:`https://www.tefal.co.uk/instructions-for-use/csp/RANGE-01HB-G`},
lodge:{t:`Lodge, How to clean cast iron`,u:`https://www.lodgecastiron.com/pages/how-to-clean`},
allclad:{t:`All-Clad, Use and care dell'acciaio inox`,u:`https://www.all-clad.com/care-use`},
elica:{t:`Elica, manutenzione dei filtri della cappa`,u:`https://www.elica.com/GB-en/magazine/shop/filter-maintenance-for-your-elica-hood-and-cooktop`},
el_hood:{t:`Electrolux UK, pulizia dei filtri della cappa`,u:`https://support.electrolux.co.uk/support-articles/article/how-to-clean-the-filters-on-your-electrolux-cooker-hood`},
bosch_hood:{t:`Bosch UK, How to clean cooker hood filters`,u:`https://www.bosch-home.co.uk/customer-service/get-support/cooker-hoods/how-to-clean-cooker-hood-filters`}
});

R.push(
{id:`gioielli`,t:`Gioielli in oro e con pietre`,s:`Acqua tiepida, poco detersivo, spazzolino morbido`,rooms:[`casa`],ev:`medio`,
v:`Acqua tiepida e detersivo delicato vanno bene quasi per tutto; perle e pietre porose sono l'eccezione.`,
why:`Il Gemological Institute of America (GIA) indica per i gioielli acqua tiepida, poco detersivo per piatti delicato e uno spazzolino morbido, con mano leggera per non smuovere le pietre. Cloro e sbiancanti danneggiano alcune gemme e le leghe; Jewelers of America aggiunge che cloro e acqua salata possono scolorire oro e platino. Ultrasuoni e vapore vanno evitati in casa: allentano le incastonature e rovinano smeraldi, turchese, tanzanite e perle; l'opale teme il calore e gli sbalzi di temperatura. Per bigiotteria e placcati non abbiamo trovato fonti autorevoli: vale la stessa prudenza.`,
steps:[`Tappa lo scarico del lavandino o lavora in una ciotola.`,`Riempi la ciotola di acqua tiepida e aggiungi 2–3 gocce di detersivo per piatti delicato.`],
use:`Immergi per qualche minuto, spazzola piano con uno spazzolino morbido usato solo per i gioielli (anche sotto le pietre), sciacqua in acqua tiepida pulita e asciuga con un panno che non lascia pelucchi. <b>Perle</b>: solo un panno morbido dopo ogni uso; ogni tanto acqua e sapone, poi lascia asciugare bene il filo prima di indossarle. <b>Opale, turchese, corallo</b>: acqua tiepida e sapone, niente calore né detergenti all'ammoniaca. Togli i gioielli prima della piscina e del mare.`,
yes:[`oro e platino`,`diamanti, zaffiri, rubini`,`smeraldi, opale, tanzanite, turchese: solo acqua tiepida e sapone`],no:[`ultrasuoni e vapore in casa`,`candeggina, cloro, prodotti acidi`,`polveri abrasive, dentifricio (indicazione pratica)`,`perle: acidi, profumo, lacca, cosmetici`],
keep:`—`,safe:[`Lavora su una ciotola o con lo scarico chiuso: una pietra che si stacca si perde in un attimo.`,`Pietre di valore o incastonature dubbie: meglio una pulizia dal gioielliere, anche una volta l'anno.`],
src:[`gia_clean`,`gia_dia`,`gia_eme`,`gia_opal`,`gia_turq`,`gia_tanz`,`gia_pearl`,`ja`]},

{id:`occhiali`,t:`Occhiali`,s:`Detergente per lenti e microfibra; le fonti non concordano sul sapone`,rooms:[`casa`],ev:`medio`,
v:`Acqua tiepida e detergente per lenti senza alcol, poi microfibra; niente fazzoletti né saliva.`,
why:`ZEISS consiglia di sciacquare sotto acqua tiepida e usare una goccia di detersivo per piatti a pH neutro. Il College of Optometrists sconsiglia invece il detersivo per piatti sulle lenti perché può graffiarle e danneggiarle; secondo Which?, con l'uso ripetuto rovina il rivestimento delle lenti, mentre sulla montatura va bene. Niente fazzoletti comuni, maniche o saliva, niente prodotti per vetri; se non hai la microfibra, Which? indica la carta da cucina senza pelucchi. Meglio acqua tiepida che calda (Which?); ZEISS avverte che oltre gli 80 °C, per esempio in sauna o sul cruscotto d'estate, lenti e montature si possono rovinare.`,
steps:[`Sciacqua gli occhiali sotto acqua corrente tiepida per togliere la polvere, che altrimenti riga.`],
use:`Spruzza un detergente per lenti senza alcol (sul panno o sulla lente, come da istruzioni), passa una microfibra pulita senza premere. Montatura e naselli: un po' di sapone delicato e risciacquo. Lava la microfibra a 40 °C al massimo, senza ammorbidente.`,
yes:[`lenti in vetro e in plastica con trattamenti`,`montature`],no:[`fazzoletti comuni, maglietta, saliva`,`prodotti per vetri, salviette con alcol per schermi`,`acqua calda, sauna, cruscotto dell'auto al sole`],
keep:`—`,safe:[`Nessun pericolo particolare.`],
src:[`zeiss`,`which_glasses`,`coo`]},

{id:`schermi`,t:`Smartphone, tablet e TV`,s:`Telefoni: alcol 70% sul panno; TV: solo microfibra`,rooms:[`casa`],ev:`medio`,
v:`Telefoni e tablet: panno con alcol al 70%. TV: microfibra asciutta, niente alcol.`,
why:`Apple, Samsung e Google ammettono sulle superfici dure del telefono salviette o panni con alcol isopropilico al 70% (Apple anche etilico al 75%; Samsung: oltre il 70%), mai spruzzati direttamente. Tutti e tre vietano la candeggina e i liquidi nelle aperture; Apple esclude anche perossido di idrogeno, prodotti per vetri, spray e abrasivi. Per gli schermi TV Samsung e LG vogliono solo una microfibra asciutta: niente alcol, ammoniaca, prodotti per vetri o carta.`,
steps:[`Spegni il dispositivo e staccalo dalla corrente; togli la cover. La TV va lasciata raffreddare qualche minuto.`],
use:`<b>Telefono e tablet</b>: inumidisci appena un angolo della microfibra con alcol al 70% (o usa una salvietta), passa le superfici dure, poi un angolo asciutto. <b>TV e monitor</b>: microfibra asciutta in una sola direzione, pressione leggera; per una macchia, un angolo del panno appena bagnato d'acqua e subito asciugato.`,
yes:[`vetro, metallo e plastica dura di telefoni e tablet`,`schermi TV: solo microfibra`],no:[`spruzzare liquidi direttamente`,`candeggina, acqua ossigenata, prodotti per vetri, abrasivi`,`alcol sugli schermi TV`,`carta da cucina, aria compressa nelle porte`],
keep:`—`,safe:[`Dispositivo spento (lo chiedono i produttori); l'alcol è infiammabile (indicazione pratica).`],
src:[`apple`,`samsung_ph`,`pixel`,`samsung_tv`,`lg_tv`]},

{id:`taglieri`,t:`Taglieri in legno e plastica`,s:`Acqua calda e sapone; candeggina diluita dopo carne cruda`,rooms:[`cucina`],ev:`alto`,
v:`Lavali subito con acqua calda e sapone; sanifica quando serve e cambia quelli rovinati.`,
why:`L'FDA indica di lavare i taglieri e poi sanificarli con 1 cucchiaio di candeggina per gallone d'acqua (circa 4 ml per litro), asciugandoli con carta o un panno pulito; alla ristorazione chiede di cambiare quelli molto rovinati. La dose FDA è pensata per la candeggina americana (circa 5–8%): controlla l'etichetta della tua. Uno studio sul legno e sulla plastica (Ak e coll., 1994), che lava con acqua calda e detersivo, non conferma che la plastica sia più igienica del legno: su quella i batteri si recuperano più facilmente. Conta di più la pulizia subito dopo l'uso.`,
ing:[[`Per sanificare: candeggina al 5%`,`2 ml in 500 ml`,`4 ml in 1 l`]],
use:`Dopo l'uso, acqua calda e detersivo con una spazzola, risciacquo, poi asciuga con carta o un panno pulito. Dopo carne, pesce o uova crudi: passa la soluzione di candeggina, lascia agire qualche minuto (tempo non indicato dall'FDA), risciacqua e asciuga. Indicazioni pratiche, non dalle fonti: un tagliere per i cibi crudi e uno per quelli pronti; butta i taglieri con solchi profondi.`,
yes:[`plastica`,`legno massello`],no:[`ammollo lungo dei taglieri in legno (indicazione pratica)`,`candeggina insieme ad aceto o altri acidi`],
keep:`La soluzione di candeggina va preparata al momento (vedi la scheda <a href="#candeggina">candeggina</a>).`,safe:[`<b>Mai</b> candeggina con aceto, acido citrico o ammoniaca.`],
src:[`fda_listeria`,`ak1994`]},

{id:`spugne`,t:`Spugne e strofinacci`,s:`Meglio cambiarle spesso che "sanificarle"`,rooms:[`cucina`],ev:`alto`,
v:`Microonde o lavastoviglie riducono i batteri, ma la scelta sicura è cambiare la spugna ogni settimana.`,
why:`Uno studio del Dipartimento dell'Agricoltura USA (2007) ha trovato che la spugna bagnata scaldata 1 minuto al microonde perde il 99,99999% dei batteri e in lavastoviglie con asciugatura il 99,9998%, mentre candeggina diluita, limone o acqua ne tolgono solo dal 37 all'87%. Uno studio del 2017 su spugne usate in casa ha però trovato che quelle "pulite" regolarmente non avevano meno batteri; gli autori consigliano di sostituirle ogni settimana.`,
use:`Ogni giorno strizza e lascia asciugare la spugna all'aria. Per ridurre i batteri tra un cambio e l'altro: lavastoviglie con ciclo caldo e asciugatura, oppure microonde per 1 minuto <b>solo con la spugna ben bagnata e senza parti metalliche</b>. Sostituisci la spugna ogni settimana. Strofinacci: lavali spesso a 60 °C e cambiali dopo aver toccato carne cruda (indicazioni pratiche, non dalle fonti).`,
yes:[`spugne sintetiche e di cellulosa`],no:[`microonde con spugna asciutta o con parti metalliche (rischio d'incendio)`,`affidarsi a candeggina diluita o limone`],
keep:`—`,safe:[`Esce bollente dal microonde: aspetta che si raffreddi prima di toccarla.`],
src:[`ars_sponge`,`sharma2008`,`cardinale`]},

{id:`pentole`,t:`Pentole: antiaderente, ghisa, acciaio`,s:`Ogni materiale ha la sua regola`,rooms:[`cucina`],ev:`medio`,
v:`Antiaderente: spugna morbida a mano. Ghisa: asciugare e oliare. Acciaio: aceto sugli aloni.`,
why:`Tefal indica per l'antiaderente lavaggio a mano a pentola fredda con spugna di nylon, mai pagliette né polveri abrasive. Lodge spiega che la ghisa si lava a mano con acqua tiepida e sapone, si asciuga subito con carta o un panno e si unge con un velo d'olio; l'ammollo fa ruggine. All-Clad indica per l'acciaio inox un panno con aceto bianco sugli aloni blu o arcobaleno e aceto e acqua in parti uguali portati a bollore per le macchie bianche di calcare.`,
use:`<b>Antiaderente</b>: lasciala raffreddare, acqua calda e detersivo con spugna morbida. <b>Ghisa</b>: acqua tiepida e un po' di sapone, spazzola, asciuga subito con carta o un panno e passa un velo d'olio; sulla ruggine strofina, oliala e, se serve, ristagionala in forno. <b>Acciaio inox</b>: aloni arcobaleno con un panno e aceto; macchie bianche facendo bollire acqua e aceto 1:1; per evitare i puntini bianchi metti il sale quando l'acqua bolle già.`,
yes:[`antiaderente, ghisa, acciaio inox`],no:[`pagliette e abrasivi sull'antiaderente`,`ghisa in ammollo o in lavastoviglie`,`acciaio: candeggina, sgrassatore per forno, lana d'acciaio`,`pentola calda sotto l'acqua fredda`],
keep:`—`,safe:[`Non lasciare l'antiaderente vuoto sul fuoco.`],
src:[`tefal`,`lodge`,`allclad`]},

{id:`cappa`,t:`Filtri della cappa`,s:`Metallo in lavastoviglie; carbone da cambiare`,rooms:[`cucina`],ev:`medio`,
v:`Filtri metallici ogni mese in lavastoviglie (se il manuale lo permette); quelli al carbone si cambiano.`,
why:`Elica indica i filtri metallici antigrasso ogni mese, o più spesso se si cucina molto; Electrolux dopo circa 40 ore d'uso. Vanno in lavastoviglie a bassa temperatura, oppure in ammollo 10–15 minuti in acqua tiepida con detersivo e sgrassatore (Bosch). I filtri al carbone standard non si lavano: si sostituiscono ogni 3–4 mesi (Elica) o 4–6 mesi (Electrolux), a seconda del modello; quelli rigenerabili si rigenerano secondo il manuale.`,
steps:[`Spegni la cappa e staccala dalla corrente.`,`Sgancia i filtri metallici (controlla nel manuale se vanno in lavastoviglie).`],
use:`Lavastoviglie: cestello in basso, ciclo a bassa temperatura e breve. A mano: ammollo 10–15 minuti in acqua tiepida con detersivo o <a href="#sgrassatore">sgrassatore</a>, spazzola morbida, risciacquo, asciugatura all'aria prima di rimontarli.`,
yes:[`filtri metallici antigrasso`],no:[`filtri al carbone non rigenerabili: si cambiano`,`phon per asciugare`],
keep:`—`,safe:[`Bordi dei filtri a volte taglienti: guanti (indicazione pratica).`],
src:[`elica`,`el_hood`,`bosch_hood`]}
);
Object.assign(Q,{
gioielli:[`acqua tiepida e 2–3 gocce di detersivo`,`qualche minuto`,`—`,`pochi centesimi`],
occhiali:[`detergente per lenti senza alcol + microfibra`,`nessuna`,`—`,`pochi centesimi`],
schermi:[`telefoni: alcol 70% sul panno; TV: panno asciutto`,`nessuna`,`—`,`pochi centesimi`],
taglieri:[`acqua calda e sapone; 4 ml di candeggina per litro`,`qualche minuto`,`soluzione al momento`,`pochi centesimi`],
spugne:[`cambio ogni settimana`,`microonde: 1 min, spugna bagnata`,`—`,`≈ 0,50 € a spugna`],
pentole:[`dipende dal materiale`,`nessuna`,`—`,`pochi centesimi`],
cappa:[`lavastoviglie a bassa temperatura`,`ammollo 10–15 min`,`—`,`gratis; carbone ≈ 10–30 €`]
});
MNTSRC=L('cardinale','Cardinale e coll.')+' · '+L('elica','Elica')+' · '+MNTSRC;
MNT.push(
{id:`m-spugna`,t:`Cucina: cambiare la spugna`,d:7,link:`spugne`},
{id:`m-cappa`,t:`Cappa: lavare i filtri metallici`,d:30,link:`cappa`},
{id:`m-cappa-carbone`,t:`Cappa: filtro al carbone (cambio)`,d:120,link:`cappa`}
);


R.push({id:`profumo`,t:`Profumare con gli oli essenziali`,s:`Solo per il profumo, con poche gocce e qualche limite`,rooms:[`casa`],ev:`basso`,
v:`Si può, ma solo per il profumo: non pulisce né disinfetta, e ha dei rischi.`,
why:`Alle dosi di casa (poche gocce in mezzo litro, circa 0,02–0,05%) gli oli essenziali non disinfettano. Il tea tree, il più studiato, in laboratorio inibisce la maggior parte dei batteri fino all'1% (alcuni solo oltre il 2%), cioè 20–50 volte di più, e sono test in provetta, non prove di disinfezione delle superfici. Negli USA i prodotti a base di oli venduti senza registrazione, come "pesticidi a rischio minimo", non possono dichiarare di disinfettare.<br><br>I rischi invece sono documentati. Molti componenti (limonene, linalolo, geraniolo) sono allergeni da contatto e, ossidandosi all'aria, lo diventano di più; il comitato scientifico europeo non ha potuto fissare una soglia sicura per gli estratti naturali, e nei detergenti in commercio l'UE obbliga a indicare in etichetta questi allergeni sopra lo 0,01%. I terpeni reagiscono con l'ozono dell'aria e formano formaldeide e particelle fini, soprattutto quando l'ozono è alto (estate, ozonizzatori). I gatti sono carenti di un enzima che smaltisce alcuni componenti degli oli (fenoli), e molti oli sono tossici anche per uccelli e piccoli animali; nei bambini 2–3 ml di alcuni oli ingeriti hanno causato intossicazioni (per il wintergreen anche 1–2 ml).<br><br>Il livello di prova "deboli" riguarda la dose: nessuna fonte ne indica una sicura in gocce. I rischi, invece, sono sostenuti da fonti autorevoli.`,
ing:[[`Olio essenziale (es. lavanda, agrumi)`,`3–5 gocce`,`5–10 gocce`],[`Detergente già pronto (multiuso, pavimenti)`,`500 ml`,`1 l`]],
extra:`<p class="muted">Le dosi in gocce sono una nostra scelta prudente: nessuna fonte ne indica una sicura. Una goccia vale circa 0,03–0,05 ml.</p>`,
steps:[`Aggiungi le gocce al detergente finito, mai olio puro sulle superfici.`,`Chiudi e agita; scrivi sull'etichetta quale olio hai aggiunto.`],
use:`Usa il detergente come sempre, con la finestra aperta, e risciacqua le superfici dove si appoggia il cibo. Meglio una stanza arieggiata che un profumo forte.`,
yes:[`detergenti senza cloro: multiuso, pavimenti, acqua del secchio`],
no:[`detergenti con candeggina o cloro: i suoi vapori reagiscono con il limonene e, alla luce, formano particelle fini con cloro`,`case con gatti, uccelli, conigli o roditori`,`chi ha asma, pelle sensibile o allergia ai profumi`,`oli di menta pulegio, wintergreen, betulla, canfora, tea tree`],
keep:`Tieni l'olio essenziale ben chiuso, al buio e al riparo dall'aria; se è aperto da molto tempo, sostituiscilo, perché ossidandosi diventa più allergizzante. Per la miscela le fonti non danno una durata.`,
safe:[`<b>Fuori dalla portata dei bambini</b>, in un flacone con tappo di sicurezza.`,`Se viene ingerito, non far vomitare: l'olio può finire nei polmoni (il limonene è classificato H304). Chiama il centro antiveleni.`,`Mai olio puro sulla pelle o sulle superfici; è infiammabile.`],
src:[`carson2006`,`epa25b`,`sccs2012`,`skold2002`,`brared2016`,`reg648`,`singer2006`,`destaillats2006`,`carb`,`ufsp`,`merckvet`,`aspca_oil`,`mja2020`,`rch`,`rch_camphor`,`wang2019`,`pc_limonene`]});
Q.profumo=[`5–10 gocce per litro di detergente pronto`,`nessuna`,`—`,`pochi centesimi`];

/* ---------- testi dell'interfaccia (italiano) ---------- */
const LOCALE='it-IT';
const ROOMS={cucina:'Cucina',bagno:'Bagno',bucato:'Bucato',elettro:'Elettrodomestici',casa:'Tutta la casa'};
const EV={alto:'Prove solide',medio:'Prove parziali',basso:'Prove deboli'};
const EVD={alto:'Lo dicono enti sanitari o un test indipendente su questa ricetta.',medio:'Chimica nota e indicazioni dei produttori sui loro materiali o di associazioni di consumatori, ma nessun test indipendente su queste dosi.',basso:'Solo indicazioni di chi vende il prodotto, o un meccanismo plausibile: nessun test.'};
const GROUPS=[[`calcare`,`Calcare`,[`anticalcare`]],[`pulizia`,`Sgrassare e pulire`,[`sgrassatore`,`multiuso`,`vetri`,`bicarbonato`]],[`cucina`,`Cucina ed elettrodomestici`,[`induzione`,`microonde`,`frigorifero`,`lavastoviglie-filtro`,`cappa`,`pentole`,`taglieri`,`spugne`]],[`pavimenti`,`Pavimenti e superfici`,[`gres`,`parquet`,`cotto`,`marmo`]],[`disinfezione`,`Disinfettare`,[`quando-disinfettare`,`alcol70`,`perossido`,`candeggina`]],[`bucato`,`Bucato e lavatrice`,[`percarbonato`,`marsiglia`,`soda`,`guarnizione`]],[`problemi`,`Problemi specifici`,[`muffa`,`fughe`,`scarichi`,`profumo`]],[`oggetti`,`Gioielli e oggetti`,[`gioielli`,`argento`,`occhiali`,`schermi`]]];
const VERD={si:'Sì',cauto:'Con cautela',no:'No'};
const PRE=[
 [`Candeggina 0,1%`,`liq`,5,0.1,1000],
 [`Candeggina 0,5%`,`liq`,5,0.5,1000],
 [`Alcol 70% da 90°`,`liq`,90,70,1000],
 [`Alcol 70% da 95°`,`liq`,95,70,1000],
 [`Acido citrico 20%`,`pol`,0,20,1000],
 [`Acido citrico 6% (caffè)`,`pol`,0,6,500]
];
const DUR={dolce:`Con acqua dolce i lavori contro il calcare si possono fare più di rado.`,media:`Se non conosci la durezza: la trovi sul sito del tuo gestore dell'acquedotto o in bolletta, in gradi francesi (°f).`,dura:`Con acqua dura il calcare si forma prima: intervalli più brevi.`};
const HARD={dura:'dura',media:'media',dolce:'dolce'};
const T={
 dose:'Dose',posa:'Posa',keeps:'Si conserva',cost:'Costo',levels:'Livelli di prova',why:'Cosa dicono le prove',
 ingredients:'Ingredienti',ingredient:'Ingrediente',litre:'1 litro',prep:'Preparazione',howto:'Come si usa',
 useOn:'Sì su',notOn:'No su',safety:'Sicurezza',storage:'Conservazione',item:'Voce',diy:'Fai da te',commercial:'Commerciale',
 sources:'Fonti',moreFor:'Altre ricette per:',close:'Chiudi scheda',recipes:'ricette',of:'di',
 enterVals:'Inserisci concentrazioni e quantità.',targetLower:'La concentrazione voluta deve essere più bassa di quella del prodotto.',
 liqOut:(p,vol,w)=>'<span class="big">'+p+' ml</span><span>di prodotto, poi acqua fino a <b>'+vol+' ml</b> (circa '+w+' ml d\'acqua)</span>',
 polOut:(g,vol)=>'<span class="big">'+g+' g</span><span>di polvere, poi acqua fino a <b>'+vol+' ml</b></span>',
 formulaLiq:'Formula: ml di prodotto = quantità × concentrazione voluta ÷ concentrazione del prodotto. Si porta a volume perché alcol e acqua mescolati si contraggono un po\'.',
 formulaPol:'Percentuale peso su volume: 20% = 20 g ogni 100 ml. Un cucchiaio raso ≈ 15 g.',
 never:'Mai segnato',
 overdue:n=>'In ritardo di '+n+(n===1?' giorno':' giorni'),dueToday:'Da fare oggi',inDays:n=>'Tra '+n+(n===1?' giorno':' giorni'),
 lastNext:(a,b)=>'Ultima volta '+a+', prossima '+b,
 every:d=>'Ogni '+(d===7?'settimana':d===14?'2 settimane':d===30?'mese':d===365?'anno':d%30===0?d/30+' mesi':d+' giorni'),
 withWater:h=>' con acqua '+HARD[h],howDo:'come si fa',done:'Fatto oggi',undo:'Annulla',undoFor:'Annulla la data per ',freqs:'Frequenze: ',
 recipe:'Ricetta',note:'Nota',money:(c,unit)=>c.toLocaleString(LOCALE,{minimumFractionDigits:2,maximumFractionDigits:2})+' €'+unit,
 madeOn:'Preparato il ____/____/________',printHint:'Per stampare, apri la pagina da un browser normale: qui la stampa non è disponibile.',
 usesQ:'Per cosa ti serve? Spunta gli usi',stockPure:'soluzione madre così com\'è',
 stockMix:(s,w)=>s+' ml di soluzione madre + '+w+' ml d\'acqua',powder:g=>'oppure '+g+' g di acido citrico in polvere',
 freq:'Quando',conc:'Concentrazione',total:(ml,g)=>'Per gli usi scelti ti servono circa <b>'+ml+' ml</b> di soluzione madre ('+g+' g di acido citrico).',
 noneUse:'Spunta almeno un uso per vedere le dosi.',showAll:'Mostra tutte'
};

/* usi della soluzione madre di acido citrico (20%): stock e acqua in ml */
const CU=[
{k:`superfici`,s:`Superfici`,n:`Superfici: rubinetti, box doccia, sanitari`,c:20,stock:500,water:0,how:`Spruzza la soluzione madre, lascia agire 5–10 minuti, strofina e risciacqua. Sulle incrostazioni spesse appoggia carta da cucina imbevuta e controlla ogni 15 minuti.`,freq:`quando serve`,ev:`alto`,src:[`ac_test`,`ac_citrico`]},
{k:`box`,s:`Vetri`,n:`Vetri e specchi con calcare`,c:10,stock:250,water:250,how:`Spruzza, passa la spugna, risciacqua e asciuga con microfibra. Per impronte e grasso usa invece la ricetta <a href="#vetri">vetri</a>.`,freq:`quando serve`,ev:`medio`,src:[`ac_citrico`]},
{k:`bollitore`,s:`Bollitore`,n:`Bollitore`,c:3,stock:75,water:425,how:`Porta a ebollizione l'acqua nel bollitore pieno a metà, spegni, aggiungi la soluzione madre (fa un po' di schiuma) e lascia agire 15–20 minuti. Svuota, risciacqua, fai bollire acqua pulita una volta e buttala.`,freq:`circa una volta al mese, più spesso con acqua dura`,ev:`medio`,src:[`which_kettle`,`ac_calcare`]},
{k:`caffe`,s:`Macchina del caffè`,n:`Macchina del caffè, se il manuale lo permette`,c:6,stock:150,water:350,how:`Togli il filtro addolcitore, versa la soluzione nel serbatoio e avvia il programma di decalcificazione (o falla scorrere a tazze con qualche pausa). Poi almeno un serbatoio di acqua pulita. Niente aceto (De'Longhi, Bosch, Nespresso); Jura chiede solo le sue pastiglie.`,freq:`quella indicata dal manuale`,ev:`medio`,src:[`ac_citrico`,`ac_decalc`,`delonghi`,`nespresso`,`jura`]},
{k:`lavatrice`,s:`Lavatrice`,n:`Lavatrice, se il produttore non lo vieta`,c:20,stock:500,water:0,how:`Versa nel cestello vuoto o nella vaschetta e fai un ciclo a vuoto a 60 °C. Non superare il 20–25%. Bosch sconsiglia acido citrico e aceto per le parti in gomma: controlla il manuale.`,freq:`ogni 3–6 mesi`,ev:`medio`,src:[`ac_citrico`,`ac_lavatrice`,`bosch_cit`]},
{k:`lavastoviglie`,s:`Lavastoviglie`,n:`Lavastoviglie, solo se c'è patina bianca`,c:15,stock:750,water:250,how:`A lavastoviglie vuota versa sul fondo della vasca, mai nel contenitore del sale, e avvia il ciclo più caldo. Con sale e addolcitore in ordine di solito non serve (Altroconsumo); Bosch indica un anticalcare a vuoto una volta l'anno.`,freq:`solo se serve`,ev:`medio`,src:[`ac_citrico`,`bosch_dw_it`]}
];
/* vecchi indirizzi delle schede unite: aprono la scheda unica con l'uso già scelto */
const ALIAS={bollitore:[`anticalcare`,`bollitore`],caffe:[`anticalcare`,`caffe`],lavatrice:[`anticalcare`,`lavatrice`],lavastoviglie:[`anticalcare`,`lavastoviglie`]};

/* sos */
document.getElementById('sos').innerHTML=`<div class="cols">
<div class="warn" style="margin:0"><h4>Occhi</h4><ul><li>Sciacqua subito con acqua corrente tiepida per 15 minuti, palpebre aperte, togli le lenti a contatto.</li><li>Poi chiama un centro antiveleni o il 112, con l'etichetta in mano.</li></ul></div>
<div class="warn" style="margin:0"><h4>Gas respirati o ingestione</h4><ul><li>Gas: esci all'aria aperta, apri le finestre, non tornare nella stanza.</li><li>Ingestione: <b>non far vomitare</b>, sciacqua la bocca, chiama subito.</li><li>Difficoltà a respirare o perdita di coscienza: <b>112</b>.</li></ul></div>
</div>
<h3>Centri antiveleni, attivi 24 ore su 24</h3>
<div class="tbl"><table class="stack"><thead><tr><th>Città</th><th>Centro</th><th>Telefono</th></tr></thead><tbody>
${[[`Milano`,`Ospedale Niguarda`,`02 66101029`],[`Pavia`,`Centro Nazionale di Informazione Tossicologica`,`0382 24444`],[`Bergamo`,`Ospedale Papa Giovanni XXIII`,`800 883300`],[`Verona`,`Centro antiveleni Veneto`,`800 011858`],[`Firenze`,`Ospedale Careggi`,`055 7947819`],[`Roma`,`Policlinico Gemelli`,`06 3054343`],[`Roma`,`Policlinico Umberto I`,`06 49978000`],[`Roma`,`Ospedale Bambino Gesù`,`06 68593726`],[`Napoli`,`Ospedale Cardarelli`,`081 5453333`],[`Foggia`,`Azienda Ospedaliera Universitaria`,`800 183459`]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td><a href="tel:${r[2].replace(/ /g,'')}">${r[2]}</a></td></tr>`).join('')}
</tbody></table></div>
<p class="muted">Fonti: ${L('iss_cav','ISS, elenco dei centri antiveleni')}, ${L('msd','Manuale MSD, sostanze corrosive')}, ${L('mmwr','CDC MMWR 2020')}.</p>`;
