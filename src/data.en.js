/* FONTI: tutte aperte e controllate a dicembre 2026 */
const S={
ac_test:{t:`Altroconsumo, test of descaling sprays, 23/11/2026: 20% citric acid first with 78/100`,u:`https://www.altroconsumo.it/casa-energia/pulizie/news/test-anticalcare`},
ac_citrico:{t:`Altroconsumo, Citric acid: what it is and how to use it, 2025 (doses; tests on fabric softener and rinse aid)`,u:`https://www.altroconsumo.it/casa-energia/pulizie/consigli/acido-citrico`},
ac_calcare:{t:`Altroconsumo, How to remove limescale (kettle 30 g/l, coffee machine)`,u:`https://www.altroconsumo.it/casa-energia/pulizie/consigli/eliminare-il-calcare`},
ac_decalc:{t:`Altroconsumo, Descalers for the coffee machine, 2025`,u:`https://www.altroconsumo.it/elettrodomestici/macchina-caffe/news/decalcificanti`},
ac_limone:{t:`Altroconsumo, Lemon and vinegar: vinegar less effective than citric acid; with bicarbonate they cancel each other out`,u:`https://www.altroconsumo.it/casa-energia/pulizie/consigli/limone-e-aceto`},
ac_lavatrice:{t:`Altroconsumo, How to clean the washing machine, 2024`,u:`https://www.altroconsumo.it/elettrodomestici/lavatrici/consigli/come-pulire-la-lavatrice`},
ac_sgr:{t:`Altroconsumo, Natural and DIY degreasers, 2024 (recipes tried in the laboratory)`,u:`https://www.altroconsumo.it/casa-energia/pulizie/consigli/sgrassatori-naturali-e-fai-da-te`},
ac_fdt:{t:`Altroconsumo, DIY detergents, 2023`,u:`https://www.altroconsumo.it/casa-energia/pulizie/speciali/detersivi-fai-da-te`},
ac_vetri:{t:`Altroconsumo, How to choose glass cleaners`,u:`https://www.altroconsumo.it/casa-energia/detergenti-vetri/ceme-scegliere`},
ac_forno:{t:`Altroconsumo, How to clean the oven, 2025`,u:`https://www.altroconsumo.it/elettrodomestici/forni/consigli/come-pulire-il-forno`},
ac_smacch:{t:`Altroconsumo, test of 19 powder stain removers, 2022`,u:`https://www.altroconsumo.it/elettrodomestici/lavatrici/news/smacchiatori`},
ac_marsiglia:{t:`Altroconsumo, Marseille soap: uses and limits, 2022`,u:`https://www.altroconsumo.it/casa-energia/pulizie/consigli/sapone-di-marsiglia-usi-e-benefici`},
ac_ecoball:{t:`Altroconsumo, test of eco balls and dryer balls, 2021`,u:`https://www.altroconsumo.it/casa-energia/pulizie/news/ecoball-e-palline-asciugatrice`},
which_kettle:{t:`Which?, How to descale a kettle, 2026`,u:`https://www.which.co.uk/reviews/kettles/article/how-to-remove-limescale-from-your-kettle-aId356v6KWda`},
which_vin:{t:`Which?, Things you shouldn't clean with vinegar, 2026`,u:`https://www.which.co.uk/news/article/things-you-shouldnt-clean-with-vinegar-aRVIF6y5FVry`},
which_bic:{t:`Which?, Things you should never clean with bicarbonate of soda, 2026 (also drains and oven)`,u:`https://www.which.co.uk/news/article/things-you-should-never-clean-with-bicarbonate-of-soda-adGPU7V84G81`},
hc_citric:{t:`Health Canada, Hazardous substance assessment: citric acid, 2025 (pH, eye irritation by concentration)`,u:`https://www.canada.ca/en/health-canada/services/environmental-workplace-health/occupational-health-safety/workplace-hazardous-materials-information-system/hazardous-substance-assessments/citric-acid.html`},
pka:{t:`LibreTexts, acid dissociation constants at 25 °C (CRC Handbook data): citric acid pKa 3.13 / 4.76 / 6.40; acetic 4.76`,u:`https://chem.libretexts.org/Ancillary_Materials/Reference/Reference_Tables/Equilibrium_Constants/E1:_Acid_Dissociation_Constants_at_25C`},
vavrusova:{t:`Vavrusova and Skibsted, Int. Dairy J. 2016: calcium citrate is less soluble when hot`,u:`https://doi.org/10.1016/j.idairyj.2016.02.033`},
delonghi:{t:`De'Longhi, How to descale the coffee machine (vinegar not recommended)`,u:`https://www.delonghi.com/it-it/e/r/decalcificare-macchina-caffe`},
nespresso:{t:`Nespresso, descaling manual (PDF): do not use vinegar`,u:`https://www.nespresso.com/ecom/medias/sys_master/public/9957582897182/nespresso_manuale_decalcificazione_macchina.pdf`},
jura:{t:`Jura, X8 manual p. 39: original tablets only`,u:`https://www.manualslib.com/manual/1911255/Jura-X8.html?page=39`},
bosch_cit:{t:`Bosch Italia, Descaling the washing machine with citric acid ("Evita l'acido citrico": avoid citric acid)`,u:`https://www.bosch-home.com/it/assistenza/servizio-assistenza/decalcificazione-della-lavatrice-con-acido-citrico`},
bosch_ace:{t:`Bosch Italia, Descaling the washing machine with vinegar (attacks the rubber parts)`,u:`https://www.bosch-home.com/it/assistenza/servizio-assistenza/decalcificare-la-lavatrice-con-aceto`},
bosch_caffe:{t:`Bosch Italia, Cleaning the coffee machine with vinegar (not recommended)`,u:`https://www.bosch-home.com/it/assistenza/servizio-assistenza/pulizia-della-macchina-del-caffe-con-aceto`},
nsi:{t:`Natural Stone Institute, Care: lemon and vinegar dull and corrode calcareous stones`,u:`https://www.naturalstoneinstitute.org/consumers/care/`},
laticrete:{t:`Laticrete, Stone cleaning tips: acids etch marble and travertine even when sealed`,u:`https://ph.laticrete.com/our-products/tile-stone-and-surface-care/resources/care-and-maintenance/stone-cleaning-tips`},
hg_fughe:{t:`HG, Can vinegar damage grout? Cement grout is sensitive to acids`,u:`https://hg.eu/uk/advice/bathroom/grout/can-vinegar-damage-grout`},
seri:{t:`Seri and Sakai, J. Jpn. Inst. Light Met. 2004: citric acid and chlorides corrode aluminium`,u:`https://www.jstage.jst.go.jp/article/jilm/54/1/54_1_19/_article/-char/en`},
acsh:{t:`Bloom, ACSH 2024: vinegar and baking soda, green but they do not clean`,u:`https://www.acsh.org/news/2024/10/27/washing-stuff-vinegar-and-baking-soda-green-not-clean-49083`},
kilah:{t:`Kilah (Univ. Tasmania), The Conversation 2024, republished by SBS: after the fizzing over 99% of the bicarbonate remains`,u:`https://www.sbs.com.au/news/article/cleaning-with-vinegar-and-baking-soda-is-it-a-hack-or-just-a-bunch-of-fizz/hsg1iqq0g`},
cdc_chem:{t:`CDC, Guideline for Disinfection and Sterilization 2008: chemical disinfectants (alcohol, peroxide, hypochlorite)`,u:`https://www.cdc.gov/infection-control/hcp/disinfection-sterilization/chemical-disinfectants.html`},
cdc_bleach:{t:`CDC, Cleaning and disinfecting with bleach, 2024`,u:`https://www.cdc.gov/hygiene/about/cleaning-and-disinfecting-with-bleach.html`},
cdc_when:{t:`CDC, When and how to clean and disinfect your home, 2025`,u:`https://www.cdc.gov/hygiene/about/when-and-how-to-clean-and-disinfect-your-home.html`},
who_surf:{t:`WHO, Cleaning and disinfection of environmental surfaces, 2020 (doses and contact times)`,u:`https://www.who.int/publications/i/item/cleaning-and-disinfection-of-environmental-surfaces-inthe-context-of-covid-19`},
iss_12:{t:`ISS, Rapporto COVID-19 n. 12/2021, table 1: 0.1% hypochlorite or 70% ethanol after detergent (PDF)`,u:`https://www.iss.it/documents/20126/0/Rapporto+ISS+COVID-19+12_2021.pdf/4eeb2ce8-648d-b045-4a8c-5dfe1fc7b56a?t=1622470558049`},
iss_dis:{t:`ISS, The main types of disinfectants, 2024`,u:`https://www.iss.it/sostanze-chimiche-tutela-salute/-/asset_publisher/LDhvJczHbcsw/content/i-principali-tipi-di-disinfettanti`},
ifh:{t:`International Scientific Forum on Home Hygiene, What is home hygiene (targeted hygiene)`,u:`https://ifh-homehygiene.org/what-home-hygiene`},
rutala:{t:`Rutala et al., Infect Control Hosp Epidemiol 2000: vinegar under 3 log against over 5.6 for bleach and alcohol`,u:`https://pubmed.ncbi.nlm.nih.gov/10656352/`},
greatorex:{t:`Greatorex et al., PLoS One 2010: influenza inactivated even by diluted washing-up liquid`,u:`https://pubmed.ncbi.nlm.nih.gov/20126543/`},
cortesia:{t:`Cortesia et al., mBio 2014: 6% acetic acid against mycobacteria only after 30 minutes`,u:`https://pubmed.ncbi.nlm.nih.gov/24570366/`},
epa_house:{t:`EPA: does not assess the effectiveness of vinegar and similar products as disinfectants`,u:`https://www.epa.gov/coronavirus-and-disinfectants/can-i-use-common-household-substances-kill-novel-coronavirus`},
epa_mold:{t:`EPA, A brief guide to mold, moisture and your home, 2026`,u:`https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home`},
epa_moldc:{t:`EPA, Mold cleanup in your home`,u:`https://www.epa.gov/mold/mold-cleanup-your-home`},
rogaw:{t:`Rogawansamy et al., IJERPH 2015: vinegar inhibits only some moulds, 70% alcohol none`,u:`https://pubmed.ncbi.nlm.nih.gov/26042369/`},
wadoh:{t:`Washington State Department of Health, Dangers of mixing bleach with cleaners`,u:`https://doh.wa.gov/community-and-environment/contaminants/bleach-mixing-dangers`},
njdoh:{t:`New Jersey Department of Health, Hazard alert: mixing cleaners (PDF): chloroform, peracetic acid`,u:`https://www.nj.gov/health/workplacehealthandsafety/occupational-health-surveillance/Hazard_Alert-Mixing-Cleaners.pdf`},
mmwr:{t:`Chang et al., MMWR 2020: +20% calls to poison centres about cleaners and disinfectants`,u:`https://www.cdc.gov/mmwr/volumes/69/wr/mm6916e1.htm`},
iss_cav:{t:`ISS, Poison centres and poisoning by chemical substances (list and numbers)`,u:`https://www.iss.it/en/sostanze-chimiche-tutela-salute/-/asset_publisher/LDhvJczHbcsw/content/centri-antiveleni-e-intossicazioni-da-sostanze-chimiche`},
msd:{t:`MSD Manual (consumer version, Italian), Poisoning by corrosive substances, 2025`,u:`https://www.msdmanuals.com/it/casa/lesioni-e-avvelenamento/avvelenamento/avvelenamento-da-sostanze-chimiche-corrosive`},
pc_bic:{t:`PubChem, sodium bicarbonate: pH 8.3 (0.1 M)`,u:`https://pubchem.ncbi.nlm.nih.gov/compound/516892`},
pc_carb:{t:`PubChem, sodium carbonate: pH 11.4 at 1%; CLP Eye Irrit. 2, H319`,u:`https://pubchem.ncbi.nlm.nih.gov/compound/10340`},
pc_perc:{t:`PubChem, sodium percarbonate: CLP notifications H302, H318, H272`,u:`https://pubchem.ncbi.nlm.nih.gov/compound/159762`},
hera_carb:{t:`HERA, Risk assessment sodium carbonate (PDF): softens the water in detergents`,u:`https://www.heraproject.com/wp-content/uploads/2025/08/10-F-05_HERA_sodium_carbonate_revised_version2-.pdf`},
hera_perc:{t:`HERA, Risk assessment sodium percarbonate, 2002 (PDF): in water it releases hydrogen peroxide`,u:`https://www.heraproject.com/wp-content/uploads/2025/08/6-F-04-HERA-percarbonate-full-web-wd.pdf`},
solvay:{t:`Solvay, Soda Solvay: doses for use and surfaces to avoid`,u:`https://www.solvay.com/it/italy/soda-solvay`},
li2022:{t:`Li et al., Materials 2022: with percarbonate and TAED, temperature is the main factor in bleaching`,u:`https://pubmed.ncbi.nlm.nih.gov/36079230/`},
usgs:{t:`USGS Water Science School: why soap leaves residue with hard water`,u:`https://www.usgs.gov/water-science-school/science/water-qa-why-cant-i-rinse-soap-my-hands-0`},
easyoff:{t:`Easy-Off Heavy Duty safety data sheet, 2021 (PDF): sodium hydroxide, corrosive`,u:`https://rbnainfo.com/MSDS/US/HDOvenCleanerEN1202021.pdf`}
};

Object.assign(S,{
sccs2012:{t:`SCCS (European Commission), opinion on fragrance allergens, 2012 (PDF): 82 allergens, no safe threshold for natural extracts`,u:`https://health.ec.europa.eu/system/files/2016-11/sccs_o_102_0.pdf`},
skold2002:{t:`Sköld et al., Contact Dermatitis 2002: air-oxidised linalool becomes sensitising`,u:`https://pubmed.ncbi.nlm.nih.gov/12084079/`},
brared2016:{t:`Bråred Christensson et al., Contact Dermatitis 2016: oxidised limonene and linalool, reactions in 5–7% of patients`,u:`https://pubmed.ncbi.nlm.nih.gov/26918793/`},
reg648:{t:`Regulation (EC) 648/2004 on detergents, annex VII (UK copy of the text): allergens on the label above 0.01%`,u:`https://www.legislation.gov.uk/eur/2004/648/annex/VII`},
singer2006:{t:`Singer et al., Indoor Air 2006: terpene emissions from pine-oil cleaners`,u:`https://pubmed.ncbi.nlm.nih.gov/16683937/`},
destaillats2006:{t:`Destaillats et al., ES&T 2006: terpenes + ozone form formaldehyde and particles`,u:`https://pubmed.ncbi.nlm.nih.gov/16903280/`},
carb:{t:`California Air Resources Board, Cleaning products and indoor air quality`,u:`https://ww2.arb.ca.gov/resources/fact-sheets/cleaning-products-indoor-air-quality`},
ufsp:{t:`Swiss Federal Office of Public Health, Essential oils (Italian page)`,u:`https://www.bag.admin.ch/it/olii-essenziali`},
merckvet:{t:`Merck Veterinary Manual, essential oil toxicoses in animals, 2025`,u:`https://www.merckvetmanual.com/toxicology/household-hazards/toxicoses-from-essential-oils-in-animals`},
aspca_oil:{t:`ASPCA, Are essential oils dangerous to pets?`,u:`https://www.aspcapro.org/resource/are-essential-oils-dangerous-pets`},
mja2020:{t:`Lee et al., Med J Aust 2020: 4,412 essential oil exposures, half in children aged 1–4`,u:`https://www.mja.com.au/journal/2020/212/3/essential-oil-exposures-australia-analysis-cases-reported-nsw-poisons`},
rch:{t:`Royal Children's Hospital Melbourne, essential oil poisoning guideline`,u:`https://www.rch.org.au/clinicalguide/guideline_index/Essential_Oil_Poisoning/`},
carson2006:{t:`Carson et al., Clin Microbiol Rev 2006: in the lab tea tree inhibits most bacteria at up to 1%`,u:`https://pmc.ncbi.nlm.nih.gov/articles/PMC1360273/`},
epa25b:{t:`EPA, unregistered minimum risk pesticides: they may not claim to disinfect`,u:`https://www.epa.gov/minimum-risk-pesticides/conditions-minimum-risk-pesticides`},
wang2019:{t:`Wang et al., ES&T 2019: bleach vapours react with limonene and, in light, form particles containing chlorine`,u:`https://pubmed.ncbi.nlm.nih.gov/31576741/`},
rch_camphor:{t:`Royal Children's Hospital Melbourne, camphor poisoning guideline`,u:`https://www.rch.org.au/clinicalguide/guideline_index/Camphor_Poisoning/`},
pc_limonene:{t:`PubChem, limonene: flammable, irritant, sensitiser (H226, H315, H317)`,u:`https://pubchem.ncbi.nlm.nih.gov/compound/440917`}
});

/* RICETTE */
const R=[
{id:`anticalcare`,t:`Citric acid descaler`,s:`One 20% bottle, diluted for each use`,rooms:[`bagno`,`cucina`,`elettro`,`bucato`],ev:`alto`,
v:`It works, and it won the test; for each use only the dilution changes.`,
why:`Citric acid (pKa 3.1) turns the calcium carbonate in limescale into soluble salts and carbon dioxide, and binds calcium (chelation), so it does not redeposit. In Altroconsumo's 2026 test the 20% solution scored 78/100, more than the 8 sprays tested (the best, Chanteclair, 72/100); vinegar was less effective.<br><br><b>Why not use 20% everywhere?</b> Surfaces need strength. For appliances the sources give weaker solutions (coffee machine 5–7%, kettle about 3%): less acid is enough, it rinses out better and puts less stress on seals and circuits; De'Longhi writes that effectiveness "depends on the correct dilution", and calcium citrate is less soluble when hot. That is why <b>a single 20% bottle</b>, the stock solution, diluted for each use, makes sense.`,
extra:`<div data-uses></div>`,
ing:[[`Anhydrous citric acid`,`100 g`,`200 g`],[`Demineralised water (or tap water)`,`up to 500 ml`,`up to 1 l`]],
steps:[`Weigh the citric acid and put it in the bottle with a funnel.`,`Add lukewarm water up to half, close and shake until clear.`,`Top up with water to volume, shake again, and write "Citric acid 20%, stock solution" and the date on the bottle.`],
use:`Pick the uses you need above: for each one you get how much stock solution to use, how much water to add, the time and how often. After every use <b>rinse well</b> with water.`,
yes:[`stainless steel (taps, sinks)`,`glass and shower screens`,`ceramics and sanitaryware, glazed tiles`,`kettles and coffee machines whose manual does not forbid it`],
no:[`marble, travertine, limestone (even polished or sealed)`,`cement grout, if used often`,`aluminium, including aluminium kettles or boilers`,`copper, silver, gold, enamelled baths, varnished wood (advised against by Altroconsumo)`,`Bosch washing machines and bean-to-cup machines that require the brand's descaler`,`dishwasher salt compartment`],
keep:`The sources give no shelf life: with demineralised water and a clean bottle it keeps for a few weeks; if it turns cloudy or strands appear, throw it away.`,
safe:[`It irritates the eyes: spray low and away from your face. Gloves and glasses when you prepare and use the 20% solution (Altroconsumo says so).`,`<b>Never with bleach</b> or chlorine tablets, not even one after the other without rinsing: it releases chlorine.`,`Do not mix it with commercial descalers.`],
cost:[[`1 litre of stock solution`,`≈ €3 (€2.97 in the test)`,`≈ €3.90/l (Smac, test price)`],[`One coffee machine cycle (150 ml)`,`≈ €0.45`,`branded descaler: several euros`],[`One washing machine cycle (500 ml)`,`≈ €1.50`,`washing machine descaler: ≈ €1–3`]],
costNote:`Altroconsumo worked out €2.97/l for its 20% solution; with citric acid in 1–5 kg bags it costs less.`,
src:[`ac_test`,`ac_citrico`,`ac_calcare`,`ac_limone`,`ac_decalc`,`ac_lavatrice`,`which_kettle`,`delonghi`,`bosch_caffe`,`nespresso`,`jura`,`bosch_cit`,`bosch_ace`,`bosch_dw_it`,`which_vin`,`vavrusova`,`pka`,`hc_citric`,`nsi`,`hg_fughe`,`seri`]},

{id:`sgrassatore`,t:`Kitchen degreaser`,s:`Washing soda and washing-up liquid: tried in the laboratory`,rooms:[`cucina`],ev:`alto`,
v:`It works on grease like an average degreaser, not on burnt-on dirt.`,
why:`Sodium carbonate raises the pH above 11: at that pH fats emulsify and partly saponify, and the calcium in the water is sequestered. The surfactants in the washing-up liquid lift the dirt and keep it suspended. Altroconsumo tried this recipe: effectiveness equal to an average commercial degreaser, insufficient on carbonised dirt. Vinegar and bicarbonate on their own degrease little.`,
ing:[[`Sodium carbonate (Soda Solvay)`,`100 g`,`200 g`],[`Washing-up liquid`,`50 ml`,`100 ml`],[`Hot water`,`up to 500 ml`,`up to 1 l`]],
steps:[`Dissolve the soda in the hot water in a jug (warm it slightly).`,`Let it cool to lukewarm, add the washing-up liquid and stir gently so it does not foam.`,`Pour into the bottle with a funnel and label it "Alkaline degreaser".`],
use:`Spray as a jet (not a mist), leave for 2–5 minutes, wipe with the sponge and <b>rinse</b>: the soda leaves a white film if it stays. Below 15–18 °C some of the soda may crystallise on the bottom: shake or stand the bottle in lukewarm water. Light everyday version: 25 g of soda per litre of hot water.`,
yes:[`steel and glass-ceramic hobs`,`cooker hood (outside), tiles`,`steel sink, ceramic`],no:[`aluminium (it turns black)`,`wood, lacquered or varnished furniture`,`terracotta, fibreglass`,`polished marble: test first`],
keep:`Bottle closed, 2–3 months. Away from children: the pH is high.`,
safe:[`<b>Gloves</b> and no spraying towards the face: soda is irritating to the eyes (H319).`,`Do not mix with acids (descaler): they neutralise each other and foam.`],
cost:[[`1 litre`,`≈ €0.80`,`≈ €4.5/l (Chanteclair 600 ml)`]],
src:[`ac_sgr`,`pc_carb`,`solvay`,`hera_carb`]},

{id:`multiuso`,t:`All-purpose cleaner with washing-up liquid`,s:`Water and surfactant: the basis of all cleaning`,rooms:[`casa`,`cucina`,`bagno`],ev:`alto`,
v:`It works for everyday dirt.`,
why:`CDC and ISS say to clean with water and detergent first of all: the surfactants lift the dirt and most of the microbes, which are then rinsed away. Washing-up liquid diluted to 0.01% also inactivates the influenza virus in the laboratory. Altroconsumo finds diluted washing-up liquid the best DIY solution for glass too.`,
ing:[[`Washing-up liquid`,`5 ml (1 teaspoon)`,`10 ml`],[`Lukewarm water`,`up to 500 ml`,`up to 1 l`]],
steps:[`Pour in the water first, then the washing-up liquid, so it does not foam.`,`Turn the bottle over gently to mix.`],
use:`Spray, wipe with a microfibre cloth, rinse the cloth often. On food-contact surfaces then wipe with a cloth dampened with water only.`,
yes:[`worktops, tables, handles, switches (on the cloth)`,`plastic, glass, steel, ceramic`,`floors (double dose in a bucket)`],no:[`untreated wood and oiled parquet: little water`,`electronics: spray onto the cloth, never onto the device`],
keep:`One or two weeks: without preservatives it can form biofilm in the bottle. Better to make a little, often.`,
safe:[`No particular hazard at the doses given.`],
cost:[[`1 litre`,`≈ €0.02–0.05`,`all-purpose spray: ≈ €2–4/l`]],
src:[`cdc_when`,`iss_12`,`greatorex`,`ac_vetri`,`ac_sgr`]},

{id:`vetri`,t:`Glass cleaner`,s:`Demineralised water, alcohol and a drop of washing-up liquid`,rooms:[`casa`],ev:`medio`,
v:`It works; vinegar on its own does not.`,
why:`Commercial glass cleaners are water, a little alcohol and less than 5% surfactants. The surfactant removes grease (fingerprints, smoke), the alcohol makes it evaporate quickly and reduces streaks, demineralised water leaves no limescale spots. Altroconsumo: vinegar performs poorly on glass because it does not remove grease; those without surfactants are not recommended; the best DIY solution in its test is diluted washing-up liquid alone. This recipe with alcohol has not been tested as such.`,
ing:[[`Demineralised water`,`400 ml`,`800 ml`],[`Denatured ethyl alcohol`,`100 ml`,`200 ml`],[`Washing-up liquid`,`2–3 drops`,`5 drops (≈ 0.5 ml)`]],
steps:[`Pour the water and the alcohol into the bottle.`,`Add the drops of washing-up liquid: more leaves streaks.`,`Label it "Glass, contains alcohol".`],
use:`Spray lightly, wipe with a damp microfibre cloth and then a dry one. Do not clean with direct sun on the glass: it dries too fast and leaves streaks.`,
yes:[`glass, mirrors, windows`,`polished steel`],no:[`TV and computer screens (follow the manufacturer's instructions)`,`Plexiglas and polycarbonate: alcohol can crack them`],
keep:`Bottle closed, 2–3 months.`,
safe:[`Flammable: away from flames and lit hobs.`,`<b>Never with bleach</b> (alcohol + chlorine form chlorinated compounds).`],
cost:[[`1 litre`,`≈ €0.80–1.20`,`≈ €2.5–4/l`]],
src:[`ac_vetri`,`ac_fdt`,`njdoh`]},

{id:`quando-disinfettare`,t:`When to really disinfect`,s:`Clean first; disinfectant is needed in few cases`,rooms:[`casa`,`cucina`,`bagno`],ev:`alto`,
v:`Detergent is almost always enough.`,
why:`According to the CDC, disinfecting at home is usually not necessary, unless there are sick or vulnerable people. The IFH talks about targeted hygiene: you act at the moments when microbes are transmitted, not on the whole house. Disinfectant always comes after cleaning, because dirt inactivates it, and the surface must stay wet for the whole contact time.`,
extra:`<h3>When yes</h3><div class="tbl"><table class="stack"><thead><tr><th>Situation</th><th>What to use</th></tr></thead><tbody>
<tr><td>Chopping board, worktop and sink after raw meat, fish or eggs</td><td>wash with detergent, then <a href="#candeggina">0.1% hypochlorite</a> or <a href="#perossido">3% hydrogen peroxide</a>, rinse</td></tr>
<tr><td>Someone ill at home (vomiting, diarrhoea, flu)</td><td><a href="#candeggina">0.1% hypochlorite</a> on toilet, handles, taps; 0.5% on vomit and faeces after removing them</td></tr>
<tr><td>Immunocompromised person at home</td><td>as above, on frequently touched surfaces</td></tr>
<tr><td>Surfaces that cannot be rinsed (handles, remote controls, switches)</td><td><a href="#alcol70">70% alcohol</a> on the cloth</td></tr>
<tr><td>Floors, furniture, glass, normal days</td><td>not needed: <a href="#multiuso">water and detergent</a></td></tr>
</tbody></table></div>`,
use:`Always the same order: remove the dirt, wash with detergent, apply the disinfectant, leave it for the stated time. Where food is placed it is good practice to rinse afterwards.`,
yes:[`hard, non-porous surfaces`],no:[`mixing two disinfectants to "strengthen" them`],
safe:[`Only one disinfectant at a time, window open.`],
src:[`cdc_when`,`ifh`,`iss_12`,`who_surf`]},

{id:`alcol70`,t:`70% alcohol disinfectant`,s:`For handles, switches, remote controls`,rooms:[`casa`,`cucina`,`bagno`],ev:`alto`,
v:`It works on bacteria and enveloped viruses; not on spores.`,
why:`Ethanol denatures the proteins of microbes, and does so faster in the presence of water: that is why it is used at between 60 and 90% and not pure, which evaporates before acting. ISS and WHO give 70% ethanol on surfaces after detergent; WHO gives at least 1 minute of contact.`,
ing:[[`Denatured ethyl alcohol 90°`,`390 ml`,`780 ml`],[`or 95° alcohol`,`370 ml`,`740 ml`],[`Water`,`up to 500 ml`,`up to 1 l`]],
extra:`<p class="muted">Formula for any strength: ml of alcohol per litre = 70 ÷ degrees × 1000. You make it up to volume ("up to 1 l") because mixing alcohol and water reduces the volume slightly.</p>`,
steps:[`Read the degrees on the label (pink denatured alcohol is usually 90°).`,`Measure the alcohol with a measuring cup and pour it into the bottle.`,`Add water up to the volume, close, turn over. Label it "Alcohol 70% — flammable".`],
use:`Clean first. Then spray <b>onto the cloth</b> and wipe so that the surface stays wet for at least <b>1 minute</b>. Let it air-dry. On surfaces where food is placed, rinse afterwards: denatured alcohol contains bittering agents and dye.`,
yes:[`steel, glass, ceramic, stone, metal`,`hard plastic (occasional use)`,`wood with a resistant finish: test in a hidden spot`],no:[`Plexiglas and acrylic`,`rubber, repeated use (it hardens and swells)`,`delicate lacquered or varnished wood`,`screens with anti-glare coating`],
keep:`Bottle tightly closed (it evaporates), away from heat sources. Months.`,
safe:[`<b>Flammable</b>: never near flames, hot hobs, cigarettes; do not spray onto hot surfaces.`,`Ventilate: the vapours are irritating.`,`<b>Never with bleach</b>.`],
cost:[[`1 litre`,`≈ €2.5–3.5`,`≈ €9.7/l (Amuchina spray 750 ml)`]],
src:[`cdc_chem`,`iss_12`,`who_surf`,`iss_dis`]},

{id:`perossido`,t:`3% hydrogen peroxide disinfectant`,s:`Ready to use: 10 volumes, do not dilute`,rooms:[`casa`,`cucina`,`bagno`],ev:`alto`,
v:`It works, but it takes a few minutes.`,
why:`Hydrogen peroxide oxidises the membranes and proteins of microbes. The CDC describes it as stable and effective on surfaces at 3%; WHO gives concentrations above 0.5% with at least 1 minute of contact. Some viruses (rhinovirus) require 6–8 minutes. It is less powerful than hypochlorite, but leaves no chlorine and breaks down into water and oxygen.`,
ing:[[`Hydrogen peroxide 10 volumes (3%)`,`500 ml, as it is`,`1 l, as it is`]],
steps:[`Screw a spray head directly onto the original opaque bottle, or decant into a dark spray bottle.`,`Do not dilute: 10 volumes is already 3%.`],
use:`After cleaning, spray until wet and leave for <b>at least 1 minute, better 10</b> (some viruses require 6–8 minutes). Then rinse or dry. Good for plastic chopping boards and sinks.`,
yes:[`ceramic, glass, stainless steel`,`hard plastic, plastic chopping boards`,`sanitaryware`],no:[`fabrics and coloured surfaces (it can lighten them)`,`copper and brass (they oxidise)`,`natural stone: test first`],
keep:`Only in a dark bottle, in a cool place: light decomposes it. Closed and in the dark it loses less than 2% a year (CDC); in a clear bottle it degrades faster.`,
safe:[`<b>Never in the same bottle with vinegar</b>: it forms peracetic acid, which is corrosive.`,`Never together with bleach: they cancel each other out, releasing oxygen.`,`Goggles if you spray up high.`],
cost:[[`1 litre`,`≈ €2–5`,`≈ €9.7/l (Amuchina spray)`]],
src:[`cdc_chem`,`who_surf`,`iss_dis`,`njdoh`]},

{id:`candeggina`,t:`Diluted bleach disinfectant (0.1%)`,s:`The most effective, to use only when needed`,rooms:[`casa`,`cucina`,`bagno`],ev:`alto`,
v:`The most effective and cheapest disinfectant, but only in the right cases.`,
why:`Sodium hypochlorite rapidly oxidises bacteria, viruses and fungi. WHO and ISS give 0.1% (1000 ppm) for surfaces; WHO gives at least 1 minute of contact and 0.5% for large spills of blood or body fluids. Diluted, it loses effectiveness in about 24 hours: make it fresh each time.`,
ing:[[`5% bleach (read the label)`,`10 ml`,`20 ml`],[`Room-temperature water`,`up to 500 ml`,`up to 1 l`]],
extra:`<h3>How much bleach for 1 litre at 0.1%</h3><div class="tbl"><table><thead><tr><th>Chlorine on the label</th><th class="num">ml/l for 0.1%</th><th class="num">ml/l for 0.5%</th></tr></thead><tbody>
<tr><td>3%</td><td class="num">33</td><td class="num">167</td></tr><tr><td>4%</td><td class="num">25</td><td class="num">125</td></tr><tr><td>5%</td><td class="num">20</td><td class="num">100</td></tr></tbody></table></div><p class="muted">Formula: ml per litre = 1000 × target % ÷ % of the bleach. In Italy, classic household bleach is usually below 5%.</p>`,
steps:[`Gloves. Pour the water into the bottle first, then the bleach.`,`Label it "Bleach 0.1% — date". Make only the amount for the day.`],
use:`After cleaning, wet the surface and leave it wet for at least <b>1 minute</b>. Rinse food-contact surfaces and metals.`,
yes:[`toilet, washbasin, tiles, ceramic`,`stainless steel sink and worktops (with rinsing)`,`hard plastic, plastic chopping boards`],no:[`aluminium, iron, non-stainless metals (it corrodes)`,`coloured fabrics, wood, porous surfaces`,`polished marble: test first`],
keep:`<b>24 hours only</b>: throw it away and make it again. Neat bleach in the original closed bottle, in the dark.`,
safe:[`<b>Never with acids</b> (vinegar, citric acid, descaler, acidic toilet gels): chlorine gas.`,`<b>Never with ammonia</b> (chloramines) <b>or with alcohol</b>.`,`Room-temperature water, window open, gloves and goggles.`],
cost:[[`1 litre`,`≈ €0.02`,`≈ €9.7/l (Amuchina spray)`]],
src:[`who_surf`,`iss_12`,`cdc_bleach`,`cdc_chem`,`wadoh`,`njdoh`]},

{id:`bicarbonato`,t:`Bicarbonate paste for oven and sinks`,s:`Gentle abrasive for greasy dirt`,rooms:[`cucina`,`bagno`],ev:`medio`,
v:`It works on grease; on carbonised dirt you need a specific product.`,
why:`Bicarbonate is only slightly alkaline (pH 8.3) and above all a soft abrasive: the crystals lift dirt without scratching enamelled surfaces. Altroconsumo: the paste works on greasy dirt in the oven and in the bathroom, but as a degreaser it is inferior to commercial products; on carbonised dirt in the oven no degreaser in the test worked. Which? gives equal parts bicarbonate and water for a few hours. Oven sprays based on caustic soda work better but are corrosive.`,
ing:[[`Sodium bicarbonate`,`100 g (paste for sinks)`,`200 g (paste for oven)`],[`Water`,`50–100 ml`,`100–200 ml`]],
steps:[`In a bowl add the water to the bicarbonate a little at a time, until you have a spreadable paste.`],
use:`<b>Oven</b> cold: remove the racks, spread the paste on the walls (not on the heating element), leave from a few tens of minutes (until the paste dries) to a few hours, remove with a plastic spatula and a damp sponge, then wipe with a cloth and water. <b>Sinks and sanitaryware</b>: scrub with a soft sponge, rinse.`,
yes:[`oven enamel, oven glass`,`ceramic, sinks, tiles`,`steel pans (not mirror-polished)`],no:[`mirror-polished steel and chrome (micro-scratches)`,`non-stick`,`silver`,`ovens with catalytic self-cleaning walls (it ruins the coating)`],
keep:`The powder lasts years, kept dry. The paste is made fresh each time.`,
safe:[`Safe: not classified as hazardous.`,`Do not mix it with vinegar: they cancel each other out.`],
cost:[[`One oven clean`,`≈ €0.60`,`oven spray: ≈ €2–4 per clean`]],
src:[`ac_forno`,`ac_sgr`,`ac_fdt`,`which_bic`,`pc_bic`,`easyoff`]},

{id:`percarbonato`,t:`Percarbonate laundry whitener`,s:`Active oxygen for whites and stains`,rooms:[`bucato`],ev:`medio`,
v:`It works, best at 40–60 °C.`,
why:`In water percarbonate dissolves into sodium carbonate and hydrogen peroxide, which oxidises coloured stains (wine, tea, fruit). It is the active ingredient of "active oxygen" stain removers, and in the Altroconsumo test the cheap stain removers did better than the big brands. Whitening is more effective when hot: a study on cotton (with TAED activator) identifies temperature as the main factor.`,
ing:[[`Sodium percarbonate`,`15–30 g (1–2 tablespoons) per wash`,`soak: 30 g in 2 l of hot water`]],
steps:[`Washing machine: put the percarbonate directly into the drum or the drawer together with the detergent.`,`Soak: dissolve it in hot water (at least 40 °C) in a basin, not in a closed container.`],
use:`Wash at <b>40–60 °C</b>. Soak whites for 1–2 hours, then wash as normal. On coloureds, test first in a hidden spot. The doses given are those typical of labels, not from a study: the label of the product you buy applies.`,
yes:[`white cotton and linen`,`white synthetics`,`colourfast coloureds, after a test`],no:[`wool and silk`,`delicate garments, leather, garments with metal parts`],
keep:`Jar tightly closed, kept dry: moisture makes it decompose. Away from heat sources and flammable materials (it is an oxidiser).`,
safe:[`<b>Goggles and gloves</b> when you handle it: the powder can cause serious eye damage (H318) and is harmful if swallowed (H302).`,`<b>Never in a closed bottle</b> once dissolved: it releases oxygen and can make the container burst.`,`Not together with bleach.`],
cost:[[`One wash (30 g)`,`≈ €0.15–0.25`,`branded stain remover: ≈ €0.25–0.40`]],
src:[`hera_perc`,`ac_smacch`,`li2022`,`pc_perc`,`wadoh`]},

{id:`fughe`,t:`Blackened grout with percarbonate`,s:`Whitening paste for cement grout`,rooms:[`bagno`,`cucina`],ev:`basso`,
v:`Plausible, but without independent tests.`,
why:`The hydrogen peroxide released oxidises stains and the carbonate is alkaline, compatible with cement grout (which acids, on the other hand, corrode). There are no independent tests on this recipe: the doses are indicative. If the black is mould, the cause (damp) must be removed first, see <a href="#muffa">mould</a>.`,
ing:[[`Sodium percarbonate`,`30 g (2 tablespoons)`,`—`],[`Hot water`,`20–30 ml (enough for a paste)`,`—`]],
steps:[`In a small bowl add the hot water to the percarbonate until you have a paste.`,`Use it straight away: once dissolved, percarbonate releases oxygen and loses effectiveness.`],
use:`Spread on the grout with a small brush, leave for 15–30 minutes, scrub, rinse well.`,
yes:[`cement grout and ceramic tiles`],no:[`coloured grout (it can lighten it): test first`,`marble and natural stone`,`blackened silicone (the stain is inside the material: it must be replaced)`],
keep:`Make it fresh each time.`,
safe:[`<b>Gloves and goggles</b>: concentrated paste, irritating to the skin and dangerous for the eyes.`,`Never together with bleach or descaler.`],
cost:[[`One treatment`,`≈ €0.20`,`grout stain remover: ≈ €3–6 per bottle`]],
src:[`hera_perc`,`pc_perc`,`hg_fughe`]},

{id:`soda`,t:`Washing soda for very greasy floors and laundry with hard water`,s:`Sodium carbonate in hot water`,rooms:[`casa`,`bucato`],ev:`basso`,
v:`Sound chemistry, evidence only from the manufacturer.`,
why:`Sodium carbonate softens water (it makes calcium precipitate) and is the "builder" already in detergents; at high pH it helps dissolve fats. The doses come from Solvay, which makes the soda: with medium-hard or hard water and very dirty garments it states that 25 g of soda replace about half of the powder detergent. There are no independent tests.`,
ing:[[`Sodium carbonate`,`floors: 75 g in 5 l of hot water`,`laundry: 25 g per wash`]],
steps:[`Floors: dissolve the soda in a bucket of hot water.`,`Laundry: put it in the drawer together with half the dose of detergent.`],
use:`Floors: wash and then go over with clean water, otherwise a dull film remains. Laundry: only with hard water (ask your water supplier for the hardness).`,
yes:[`very greasy porcelain stoneware and ceramic (garage, kitchen)`,`cotton and durable synthetics`],no:[`wool and delicates`,`aluminium, wood, parquet, terracotta, lacquered furniture, fibreglass`],
keep:`Jar closed, kept dry. Years.`,
safe:[`<b>Gloves</b> for floors: the solution is very alkaline and irritating.`,`Irritating to the eyes (H319).`],
cost:[[`One bucket or one wash`,`≈ €0.08–0.25`,`—`]],
src:[`solvay`,`hera_carb`,`pc_carb`]},

{id:`marsiglia`,t:`Marseille soap stain pre-treatment`,s:`Bar rubbed on the stain, not in the washing machine`,rooms:[`bucato`],ev:`medio`,
v:`It works as a pre-treatment; in the washing machine it does not.`,
why:`Soap is an anionic surfactant and lifts greasy dirt and collar grime well. With hard water, however, it reacts with calcium and forms insoluble residues: that is why Altroconsumo advises against it in the washing machine, either grated or as a bar, and finds homemade laundry detergents unconvincing.`,
ing:[[`Marseille soap bar`,`—`,`—`]],
steps:[`Wet the stain with lukewarm water.`],
use:`Rub the bar on the stain, work it into the fabric, leave for a few minutes, then wash as normal with your detergent.`,
yes:[`collars and cuffs`,`grease, soil, make-up stains`],no:[`washing machine (residues with hard water)`,`wool and silk, except for gentle hand washing`],
keep:`The bar lasts years, kept dry.`,
safe:[`No particular hazard.`],
cost:[[`One pre-treatment`,`a few cents`,`pre-treatment spray: ≈ €0.10–0.20`]],
src:[`ac_marsiglia`,`usgs`,`ac_fdt`]},

{id:`muffa`,t:`Mould on walls and tiles`,s:`Detergent, drying and less humidity`,rooms:[`bagno`,`casa`],ev:`alto`,
v:`It comes off with water and detergent; then the cause must be removed.`,
why:`EPA: on hard surfaces mould is removed with water and detergent and dried straight away; bleach is not recommended routinely. Dead mould remains allergenic, so it must be removed, not just "killed". In one study vinegar inhibited only one of the two moulds tested (Penicillium, not Aspergillus) and 70% alcohol neither. Without reducing humidity below 60% (better 30–50%) it comes back.`,
ing:[[`Washing-up liquid`,`5 ml`,`10 ml`],[`Lukewarm water`,`up to 500 ml`,`up to 1 l`]],
steps:[`Make it like the <a href="#multiuso">all-purpose cleaner</a>.`],
use:`With gloves and the window open, scrub with a sponge or small brush, rinse and <b>dry well</b>. Then air the room every day, use the bathroom extractor fan, dry the shower walls. If the mould covers more than about 1 m², or after leaks of dirty water, the EPA recommends a professional. Do not paint or apply silicone over mould.`,
yes:[`tiles, ceramic, glass, plastic`,`washable walls`],no:[`mouldy plasterboard, carpet, porous panels: they must be replaced`,`silicone blackened deep down: better to redo it (practical advice, not from the sources)`],
keep:`Like the all-purpose cleaner.`,
safe:[`Gloves and, for large surfaces, an FFP2 mask: spores are allergenic.`,`If you use bleach to lighten a remaining stain: never with acids or ammonia.`],
cost:[[`One treatment`,`a few cents`,`anti-mould spray: ≈ €4–8 per bottle`]],
src:[`epa_mold`,`epa_moldc`,`rogaw`]},

{id:`scarichi`,t:`Slow or blocked drains`,s:`Mechanics before chemistry`,rooms:[`cucina`,`bagno`],ev:`medio`,
v:`Plunger or drain snake; bicarbonate and vinegar do not unblock.`,
why:`Which? tried bicarbonate, salt and vinegar: little more than a fizzing reaction, the drain stayed blocked. It recommends a plunger or a dedicated product. Commercial drain unblockers contain caustic soda or sulphuric acid: if swallowed they cause burns to the mouth, oesophagus and stomach, and most accidental ingestions involve young children.`,
ing:[[`Sink plunger`,`—`,`—`],[`Flexible drain snake (spiral)`,`—`,`—`]],
steps:[`Remove and clean the plug or the strainer of the waste: the blockage is often there (hair, residues).`,`Fill the sink with a little water, block the overflow with a wet cloth.`],
use:`Place the plunger over the drain and pump hard several times. If that is not enough, unscrew the trap (put a basin underneath) and clean it, or use the snake. To prevent it: a strainer on the drain, no oil down the sink. Against smells Solvay gives 100 g of soda in 1 l of hot water (not on fibreglass pipes).`,
yes:[`sinks, showers, baths`],no:[`toilet: use a dedicated bellows plunger`,`homemade caustic soda`],
safe:[`If you have already poured in a chemical drain unblocker, do not use the plunger (corrosive splashes) and do not add another product.`,`Drain unblockers always closed and out of the reach of children.`],
cost:[[`Tools`,`plunger ≈ €3–8, snake ≈ €5–15, they last years`,`drain unblocker: ≈ €3–6 per bottle`]],
src:[`which_bic`,`ac_fdt`,`kilah`,`msd`,`solvay`]}
];

/* TABELLE */
const L=(k,txt)=>`<a href="${S[k].u}" target="_blank" rel="noopener">${txt||'source'}</a>`;
const TABLES=[
[`t-danger`,[`Do not mix`,`With`,`What forms`,`Source`],[
[`Bleach (hypochlorite)`,`Acids: vinegar, citric acid, descaler, acidic toilet gels, acidic drain unblockers`,`Chlorine gas: coughing, burning, difficulty breathing`,L('wadoh')+', '+L('njdoh','NJ DOH')],
[`Bleach`,`Ammonia: some glass cleaners and degreasers; urine`,`Chloramines: severe irritation of the airways`,L('wadoh')+', '+L('cdc_chem','CDC')],
[`Bleach`,`Alcohol`,`Chloroform and other chlorinated compounds`,L('njdoh')],
[`Bleach`,`Hydrogen peroxide or percarbonate`,`Oxygen; both lose their disinfecting action`,L('iss_dis','ISS')+', '+L('wadoh','WA DOH')],
[`Hydrogen peroxide`,`Vinegar (in the same bottle)`,`Peracetic acid: corrosive to skin, eyes, lungs`,L('njdoh')],
[`Dissolved percarbonate`,`Closed bottle`,`Pressure from oxygen: the container can burst`,L('hera_perc','HERA')],
[`Acidic descaler`,`Alkaline degreaser`,`No hazard, but they neutralise each other: wasted effort`,L('acsh','ACSH')]
,
[`Bleach`,`Essential oils (limonene, citrus, pine)`,`In indoor light, fine particles containing chlorine`,L('wang2019','Wang 2019')]
],`stack danger`],
[`t-dpi`,[`Product`,`Gloves`,`Goggles`,`Ventilate`,`Why`],[
[`Citric acid 20%`,`prolonged use`,`if you spray up high`,`—`,`irritating to the eyes; the more concentrated, the more it irritates`],
[`Sodium carbonate`,`yes`,`recommended`,`—`,`pH 11.4: irritates eyes and skin (H319)`],
[`Sodium percarbonate`,`yes`,`yes`,`—`,`serious eye damage (H318), oxidiser`],
[`Alcohol 70%`,`recommended`,`—`,`yes`,`flammable, irritating vapours`],
[`Bleach`,`yes`,`yes`,`yes`,`corrosive, releases gas with acids and ammonia`],
[`Commercial oven sprays and drain unblockers`,`yes`,`yes`,`yes`,`caustic soda or sulphuric acid: corrosive`]
],`stack`],
[`t-miti`,[`People say`,`What the evidence says`,`Sources`],[
[`Bicarbonate and vinegar together clean better`,`They react with each other: sodium acetate, water and carbon dioxide. The foam is just gas and the mixture cleans less than the two taken separately; on floors it left a dull film.`,L('acsh','ACSH')+', '+L('kilah','Kilah')+', '+L('ac_fdt','Altroconsumo')],
[`Vinegar disinfects`,`In the laboratory less than 3 log reduction on S. aureus and E. coli, against over 5.6 for bleach and alcohol. On some microbes it acts only after 30 minutes. The EPA does not assess it as a disinfectant.`,L('rutala','Rutala 2000')+', '+L('cortesia','Cortesia 2014')+', '+L('epa_house','EPA')],
[`Vinegar is natural, it is fine everywhere`,`It etches marble, travertine and calcareous stones even when sealed, weakens cement grout, and manufacturers advise against it for the seals of washing machines, dishwashers and coffee machines.`,L('nsi','NSI')+', '+L('hg_fughe','HG')+', '+L('bosch_ace','Bosch')+', '+L('which_vin','Which?')],
[`Vinegar is the best descaler`,`It works, but less than citric acid, which in the Altroconsumo test also beat the sprays on sale.`,L('ac_test','Altroconsumo')],
[`The stronger the alcohol, the better it disinfects`,`Effectiveness is greatest between 60 and 90%: water is needed to denature proteins and pure alcohol evaporates before acting.`,L('cdc_chem','CDC')],
[`Bleach is the cure for mould`,`The EPA advises against it as a routine practice: you remove it with detergent, dry and reduce humidity.`,L('epa_mold','EPA')],
[`At home you have to disinfect everything`,`Cleaning is usually enough. You disinfect at specific moments: raw meat, illness, vulnerable people.`,L('cdc_when','CDC')+', '+L('ifh','IFH')],
[`Bicarbonate degreases`,`Its action is mild: it is a gentle abrasive, not a degreaser.`,L('ac_sgr','Altroconsumo')],
[`Citric acid is a natural fabric softener`,`In the test the results on softness were very poor.`,L('ac_citrico','Altroconsumo')],
[`Eco balls wash without detergent`,`Washing with eco balls or with water alone gives the same result.`,L('ac_ecoball','Altroconsumo')]
,
[`Essential oils disinfect`,`Not at household doses (about 0.02–0.05%): in the lab tea tree inhibits most bacteria at up to 1%, 20–50 times more; in the US unregistered oil-based products may not claim to disinfect.`,L('carson2006','Carson 2006')+', '+L('epa25b','EPA')]
],`stack`],
[`t-scartate`,[`Recipe`,`Why it is rejected`,`What to do instead`,`Sources`],[
[`Fabric softener with citric acid or vinegar`,`Test: very poor softness, no saving. Repeated vinegar stresses the seals.`,`Dose the detergent correctly; if needed, commercial fabric softener`,L('ac_citrico','Altroconsumo')+', '+L('bosch_ace','Bosch')],
[`Rinse aid with citric acid`,`It does not form the film that makes water run off: it does not do the job of rinse aid.`,`Commercial rinse aid; citric acid only for the descaling cycle`,L('ac_citrico','Altroconsumo')],
[`Laundry detergent with grated soap, bicarbonate and soda`,`Unconvincing performance; soap leaves residues with hard water.`,`Commercial detergent (discount brands too); Marseille soap only as a pre-treatment`,L('ac_fdt','Altroconsumo')+', '+L('which_bic','Which?')+', '+L('ac_marsiglia','Altroconsumo')],
[`Any bicarbonate + vinegar mixture`,`They neutralise each other.`,`Use them separately: bicarbonate as an abrasive, citric acid for limescale`,L('kilah','Kilah')],
[`Vinegar as a disinfectant`,`Low and slow effectiveness.`,`Alcohol 70%, hydrogen peroxide 3% or hypochlorite 0.1%`,L('rutala','Rutala 2000')],
[`Vinegar for glass or as a degreaser`,`It does not dissolve grease; poor performance on glass.`,`Glass cleaner and degreaser recipes on this page`,L('ac_vetri','Altroconsumo')+', '+L('ac_sgr','Altroconsumo')],
[`Vinegar in the washing machine, dishwasher, coffee machine`,`Advised against by manufacturers: damage to rubber and internal parts, smells.`,`Citric acid where allowed, or the brand's descaler`,L('bosch_ace','Bosch')+', '+L('nespresso','Nespresso')+', '+L('which_vin','Which?')],
[`Alcohol or vinegar against mould`,`Alcohol 70%: no inhibition; vinegar: only on some species.`,`Detergent, drying, less humidity`,L('rogaw','Rogawansamy 2015')+', '+L('epa_mold','EPA')],
[`Bicarbonate and vinegar to unblock drains`,`Only fizzing, the drain stays blocked.`,`Plunger, snake, cleaning the trap`,L('which_bic','Which?')],
[`Homemade caustic soda drain unblockers`,`Corrosive, severe burns, risk for children.`,`Mechanical means; in serious cases, a plumber`,L('msd','MSD')],
[`Eco balls and dryer balls`,`Same as water alone; the balls do not reduce consumption.`,`—`,L('ac_ecoball','Altroconsumo')]
],`stack`],
[`t-spesa`,[`Ingredient`,`Used for`,`Where to find it in Italy`,`#Indicative price`],[
[`acido`,`Anhydrous citric acid`,`descaler, kettle, coffee, washing machine, dishwasher`,`supermarkets (cleaning aisle), Tigotà, Acqua & Sapone, refill shops, online; at the pharmacy it costs much more`,`€6–12/kg`],
[`bicarb`,`Sodium bicarbonate`,`paste for oven and sinks`,`every supermarket, also in the food aisle; large bags online`,`€2–4/kg`],
[`soda`,`Sodium carbonate (Soda Solvay)`,`degreaser, floors, laundry with hard water`,`supermarkets (laundry aisle), household goods shops, hardware shops`,`€2–4/kg`],
[`perc`,`Sodium percarbonate`,`white laundry, grout`,`supermarkets, Tigotà, Action, refill shops, online`,`€4–8/kg`],
[`alcol`,`Denatured ethyl alcohol 90°`,`70% disinfectant, glass`,`supermarkets, household goods shops, pharmacies`,`€2.5–4/l`],
[`h2o2`,`Hydrogen peroxide 10 volumes (3%)`,`disinfectant`,`pharmacies, parapharmacies, supermarkets`,`€2–5/l`],
[`cand`,`Bleach (read the % of chlorine)`,`disinfection when needed`,`supermarkets`,`≈ €1/l`],
[`piatti`,`Washing-up liquid`,`all-purpose, glass, degreaser, mould`,`supermarkets`,`€1.5–3/l`],
[`marsiglia`,`Marseille soap bar`,`stain pre-treatment`,`supermarkets, household goods shops`,`€1–3 per bar`],
[`demi`,`Demineralised water`,`descaler and streak-free glass`,`supermarkets (ironing aisle)`,`€0.3–0.6/l`],
[`flaconi`,`Empty spray bottles (one opaque), funnel, labels`,`one bottle per recipe, always labelled`,`hardware shops, Action, Tigotà, online`,`€1–2 each`],
[`dpi`,`Nitrile gloves and safety goggles`,`soda, percarbonate, bleach`,`hardware shops, DIY stores`,`€5–10 in total`],
[`ventosa`,`Sink plunger`,`drains`,`hardware shops, supermarkets`,`€3–8`],
[`raschietto`,`Glass-ceramic hob scraper`,`induction hob`,`hardware shops, appliance shops, online`,`€4–8`],
[`carbone`,`Activated carbon granules`,`fridge odours`,`aquarium shops, online`,`€5–10`]
].map(r=>[`<label class="ck"><input type="checkbox" id="s-${r[0]}" data-nohot><span>${r[1]}</span></label>`,...r.slice(2)]),`stack shop`],
[`t-prove`,[`Level`,`What it means`],[
[`<span class="tag ev alto">Strong evidence</span>`,`Health bodies (CDC, WHO, ISS, EPA, USDA) give it, or there is an independent laboratory test on the same recipe, and the chemistry is well known. You can trust the doses.`],
[`<span class="tag ev medio">Partial evidence</span>`,`The chemistry is sound and there is guidance from manufacturers on their own materials (floors, household appliances, devices) or from consumer associations, but no independent test on these doses, or the sources disagree. It works, with some caution.`],
[`<span class="tag ev basso">Weak evidence</span>`,`Only guidance from those who sell the ingredient or the product, or a plausible mechanism, without tests. It probably works, but it is not proven: try it on a small scale first.`]
],``]
];

/* dati rapidi: dose, posa, durata, costo */
const Q={
anticalcare:[`stock solution 200 g/l, diluted per use`,`from 5 minutes to one cycle`,`weeks (estimate)`,`≈ €3/l`],
bollitore:[`30 g per litre of freshly boiled water`,`15–20 min`,`make fresh`,`≈ €0.20`],
caffe:[`60 g per litre (5–7%)`,`machine programme`,`make fresh`,`≈ €0.40 per cycle`],
lavatrice:[`100 g in 500 ml, empty at 60 °C`,`one cycle`,`make fresh`,`≈ €0.80 per cycle`],
lavastoviglie:[`150 g in 1 l on the bottom, hot cycle`,`one cycle`,`make fresh`,`≈ €1.20 per cycle`],
sgrassatore:[`200 g of soda and 100 ml of washing-up liquid per litre`,`2–5 min, then rinse`,`2–3 months`,`≈ €0.80/l`],
multiuso:[`10 ml of washing-up liquid per litre`,`none`,`1–2 weeks`,`≈ €0.05/l`],
vetri:[`200 ml of alcohol and 5 drops of washing-up liquid per litre`,`none`,`2–3 months`,`≈ €1/l`],
alcol70:[`780 ml of 90° alcohol per litre`,`at least 1 min`,`months, tightly closed`,`≈ €3/l`],
perossido:[`hydrogen peroxide 10 volumes, neat`,`1–10 min`,`dark bottle, months`,`≈ €3/l`],
candeggina:[`20 ml of 5% bleach per litre`,`at least 1 min`,`24 hours`,`≈ €0.02/l`],
bicarbonato:[`equal parts bicarbonate and water`,`from a few tens of minutes to a few hours`,`make fresh`,`≈ €0.60 per oven`],
percarbonato:[`15–30 g per wash, at 40–60 °C`,`soak 1–2 hours`,`powder kept dry`,`≈ €0.20 per wash`],
marsiglia:[`bar on the wet stain`,`a few minutes`,`years`,`a few cents`],
soda:[`75 g in 5 l (floors), 25 g per wash`,`none`,`powder: years`,`≈ €0.10`],
muffa:[`10 ml of washing-up liquid per litre, then dry`,`none`,`1–2 weeks`,`a few cents`],
fughe:[`30 g with a little hot water, as a paste`,`15–30 min`,`make fresh`,`≈ €0.20`],
scarichi:[`plunger: pump hard several times`,`none`,`tools for years`,`€3–8 one-off`]
};
Object.assign(S,{
cc_cer:{t:`Confindustria Ceramica, Ceramica Amica 2021 (PDF), p. 25: hot water and neutral detergent`,u:`https://www.ceramica.info/cerinfo-content/uploads/2018/02/ITA_Ceramica-Amica_2021.pdf`},
panaria:{t:`Panaria Ceramica, Cleaning and maintenance (PDF): very diluted neutral detergent, no acids or abrasives`,u:`https://www.panaria.it/downloads/3887/156/PANARIA%20PULIZIA%20E%20MANUTENZIONE.pdf`},
italgr:{t:`Italgraniti, Care and maintenance 2022 (PDF): stain table, acid only after laying`,u:`https://www.italgranitigroup.com/images/cataloghi_generali/cleaning_and_maintenance.pdf`},
marazzi:{t:`Marazzi, How to clean porcelain stoneware`,u:`https://www.marazzi.it/blog/come-pulire-gres-porcellanato/`},
listone:{t:`Listone Giordano, CM 01 Cleaning, use and maintenance (PDF, 2026)`,u:`https://www.listonegiordano.com/docs/datasheet/en/CM%2001%20-%20Cleaning%20use%20and%20maintenance%20Listone%20Giordano.pdf`},
bona_daily:{t:`Bona, Daily clean: no steam or vinegar on wood`,u:`https://www.bona.com/en-us/homeowner/daily-clean`},
bona_vin:{t:`Bona, Avoid water and vinegar: vinegar ruins the finish`,u:`https://www.bona.com/en-us/homeowner/how-to/avoid-water-and-vinegar-to-best-clean-wood-floors`},
bona_faq:{t:`Bona, FAQ: no bleach, vinegar, lemon, ammonia`,u:`https://www.bona.com/en-us/homeowner/faq`},
bona_how:{t:`Bona, How to clean hardwood floors: frequencies`,u:`https://www.bona.com/en-us/homeowner/how-to/how-to-clean-hardwood-floors`},
junckers:{t:`Junckers, Cleaning and maintenance (official page)`,u:`https://www.junckers.com/wood-flooring/guidance/technical-advice/cleaning-and-maintenance`},
fila_cl:{t:`FILA, Cleaner Pro data sheet (PDF): neutral detergent also for terracotta, 1:200`,u:`https://download.filasolutions.com/public/copyfiles/cleanerpro-ita-TDSplus.pdf`},
fila_matt:{t:`FILA, Matt data sheet (PDF, 2025): wax for terracotta to renew every 2–3 months`,u:`https://download.filasolutions.com/public/copyfiles/matt-ita.pdf`},
el_hob:{t:`Electrolux, How to clean your induction hob`,u:`https://support.electrolux.co.uk/support-articles/article/how-to-clean-your-electrolux-induction-hob`},
miele_hob:{t:`Miele, KM 6629 manual p. 51: sugar and plastic to be scraped off immediately`,u:`https://www.manualslib.com/manual/1558639/Miele-Km-6629.html?page=51`},
bosch_hob:{t:`Bosch UK, Cleaning a glass hob`,u:`https://www.bosch-home.co.uk/customer-service/get-support/hobs/cleaning-glass-hob`},
bosch_scr:{t:`Bosch, Scratches on the glass-ceramic hob: rough sponges and scourers`,u:`https://www.bosch-home.com/kw/en/customer-service/get-support/ceramic-hob-scratch`},
which_kit:{t:`Which?, How to deep clean your kitchen appliances, 2026`,u:`https://www.which.co.uk/news/article/how-to-deep-clean-your-kitchen-appliances-aHT1a2N3Z0M3`},
samsung_mw:{t:`Samsung, cleaning the microwave with steam`,u:`https://www.samsung.com/us/support/answer/ANS10004814/`},
ka_mw:{t:`KitchenAid, Steam cleaning of the microwave`,u:`https://producthelp.kitchenaid.com/Cooking/Microwaves/Countertop_Microwave/Cleaning/Interior/Steam_Cleaning_-_Microwave`},
ac_mw:{t:`Altroconsumo, How to clean the microwave oven, 2024`,u:`https://www.altroconsumo.it/elettrodomestici/forni-a-microonde/consigli/come-pulire-il-forno-a-microonde`},
fda_mw:{t:`FDA, Microwave ovens: risk of superheated water`,u:`https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens`}
});

R.push(
{id:`gres`,t:`Porcelain stoneware and ceramic floors`,s:`Hot water and neutral detergent`,rooms:[`casa`],ev:`medio`,
v:`A very diluted neutral detergent is enough; acids only for limescale.`,
why:`Confindustria Ceramica and the manufacturers (Panaria, Italgraniti, Marazzi) give hot water and a wax-free neutral detergent for routine cleaning. Acid is needed only after laying or against limescale and rust; used routinely it dulls lappato stoneware and attacks cement grout. For stains: alkaline on grease, coffee, wine; acid on limescale and rust.`,
ing:[[`Wax-free neutral detergent`,`—`,`label dose, very diluted (e.g. 25 ml in 5 l)`]],
steps:[`Remove the dust first with a broom or vacuum cleaner: sand scratches.`,`Fill the bucket with hot water and add a little detergent.`],
use:`Wash with a wrung-out mop. Every day hot water is enough; detergent every 10–20 days (Panaria). Too much detergent leaves streaks: in that case go over with water only. On stubborn grease (kitchen, garage) use the <a href="#soda">washing soda</a>, then rinse.`,
yes:[`porcelain stoneware, single-fired tiles, glazed ceramic`],no:[`waxes, oily soaps, shine products (streaks on stoneware)`,`scourers and abrasive powders`,`routine acids on lappato or honed stoneware`],
keep:`—`,safe:[`No particular hazard with neutral detergent.`],
src:[`cc_cer`,`panaria`,`italgr`,`marazzi`]},

{id:`parquet`,t:`Parquet and wooden floors`,s:`Little water, well wrung-out cloth, no vinegar`,rooms:[`casa`],ev:`medio`,
v:`Very diluted neutral detergent and an almost dry cloth.`,
why:`Wood is not waterproof: too much water swells it and stains it. Bona advises against vinegar (it ruins the finish), soaps and waxes (they leave residues) and steam (it makes the boards cup); Listone Giordano rules out bleach, ammonia, alcohol and solvents, aggressive above all on oiled wood; Junckers gives a well wrung-out cloth.`,
ing:[[`Neutral detergent specific for wood (no soap)`,`—`,`50–100 ml of the detergent in 5 l (manufacturer's dose)`],[`Lukewarm water`,`—`,`5 l`]],
steps:[`Remove the dust: vacuum cleaner with a soft brush or a dry mop.`,`Prepare the bucket with the detergent at the label dose.`],
use:`Cloth well wrung out, along the grain, without rinsing. Dry spilled liquids straight away. Dust every day, wash once a week or less. Oiled parquet needs reviving with oil-wax about every 6 months.`,
yes:[`varnished parquet`,`oiled parquet, with detergent for oiled wood`],no:[`vinegar, lemon, bleach, ammonia`,`soap and washing-up liquid (residues)`,`alcohol and solvents`,`steam mops`,`wet bucket or dripping mop`],
keep:`—`,safe:[`No particular hazard.`],
src:[`listone`,`bona_vin`,`bona_daily`,`bona_faq`,`bona_how`,`junckers`]},

{id:`cotto`,t:`Terracotta floors`,s:`Neutral detergent, respecting the treatment`,rooms:[`casa`],ev:`basso`,
v:`Neutral and diluted; evidence only from a maker of treatments.`,
why:`Terracotta is porous and usually protected with sealers and waxes. The only technical source found (FILA) gives a very diluted neutral detergent that does not attack the treatment; strong alkaline detergents are used to strip wax, so if used often they wear it away. Solvay advises against soda on terracotta. That acids damage raw terracotta is not proven, but on waxed terracotta it is prudent to avoid them.`,
ing:[[`Neutral detergent`,`—`,`25 ml in 5 l of water (1:200)`]],
use:`Wash with a wrung-out mop, without rinsing. The wax needs renewing every 2–3 months.`,
yes:[`terracotta treated with sealer or wax`],no:[`routine soda and alkaline degreasers (they strip the wax)`,`vinegar and citric acid on waxed terracotta`,`raw unsealed terracotta: it must be treated first`],
keep:`—`,safe:[`No particular hazard.`],
src:[`fila_cl`,`fila_matt`,`solvay`]},

{id:`marmo`,t:`Marble and calcareous stones`,s:`Neutral pH, never acids or abrasives`,rooms:[`casa`,`cucina`,`bagno`],ev:`medio`,
v:`Neutral detergent or mild washing-up liquid, then dry.`,
why:`The Natural Stone Institute gives neutral cleaners, stone soap or mild washing-up liquid in lukewarm water. Lemon, vinegar and other acids dull and corrode calcareous stones; abrasive creams scratch them; some rust removers and toilet cleaners contain hydrofluoric acid, which ruins every stone, granite included. Protective treatment reduces stains but does not make them impossible.`,
ing:[[`Washing-up liquid`,`2–3 drops`,`5 ml`],[`Lukewarm water`,`500 ml`,`1 l`]],
use:`Wipe with a soft cloth, rinse with clean water and dry: too much detergent leaves streaks. On stains blot, do not rub. Remove dust often: sand scratches.`,
yes:[`marble, travertine, calcareous stones`,`granite (the same method is fine)`],no:[`vinegar, lemon, citric acid, descalers`,`abrasive creams and powders, scourers`,`rust removers and toilet cleaners`],
keep:`One or two weeks, like the all-purpose cleaner.`,safe:[`Never mix ammonia and bleach, on stone too.`],
src:[`nsi`,`laticrete`,`which_vin`]},

{id:`induzione`,t:`Induction and glass-ceramic hobs`,s:`Scraper and non-abrasive cleaner`,rooms:[`cucina`],ev:`medio`,
v:`Scraper for burnt-on dirt, then a gentle cleaner.`,
why:`Electrolux, Bosch and Miele agree: clean with the hob cold using a scraper and a non-abrasive cleaner; melted sugar, plastic and aluminium must be removed immediately, because they can damage the glass; scratches come from the rough side of the sponge and from scourers. Miele warns that washing-up liquid can leave a film that stains the glass if not removed properly.`,
steps:[`Wait until the hob is cold, except for melted sugar and plastic (scrape off immediately, with gloves).`],
use:`Blade scraper held at an angle on the burnt-on dirt. Then glass-ceramic cleaner or a few drops of washing-up liquid with a soft sponge; rinse and dry with microfibre, so no streaks remain.`,
yes:[`glass-ceramic and induction`],no:[`abrasive powders, scourers, rough side of the sponge`,`creams, unless specific for glass-ceramic`,`yellow and green sponges on matt glass`,`cleaner sprayed on the hot hob`],
keep:`—`,safe:[`Scraper with the blade covered when not in use.`],
src:[`el_hob`,`bosch_hob`,`bosch_scr`,`miele_hob`,`which_kit`]},

{id:`microonde`,t:`Microwave with steam`,s:`A bowl of water softens the dirt`,rooms:[`cucina`,`elettro`],ev:`medio`,
v:`It works: the steam loosens the dirt, then a cloth is enough.`,
why:`Samsung, Which? and Altroconsumo give the same method: a bowl of water brought to the boil fills the cavity with steam and softens the splashes (some models, such as KitchenAid, have a dedicated steam programme). Lemon or vinegar are optional (lemon is for odours). The FDA warns that water alone in a clean cup can superheat without boiling and suddenly splash out.`,
ing:[[`Water`,`250–500 ml`,`—`],[`Vinegar or lemon juice (optional)`,`2–3 tablespoons`,`—`]],
steps:[`Put the water in a wide, microwave-safe bowl.`,`Add vinegar or lemon if you like.`],
use:`Full power for 3–5 minutes or until it boils. Wait 2 minutes <b>with the door closed</b>, then take out the bowl with an oven glove and wipe with a damp cloth with a little washing-up liquid. Turntable separately, in the sink.`,
yes:[`steel or enamelled interior`,`turntable`],no:[`scourers and abrasives`,`alcohol, ammonia, bleach inside`],
keep:`Make it fresh each time.`,safe:[`<b>Superheated water</b>: do not exceed the times, wait before opening, open with your face turned away.`,`Boiling-hot bowl: oven glove.`],
src:[`ac_mw`,`samsung_mw`,`ka_mw`,`which_kit`,`fda_mw`]}
);
Object.assign(Q,{
gres:[`very diluted neutral detergent`,`none`,`—`,`a few cents`],
parquet:[`neutral detergent at the label dose, wrung-out cloth`,`none`,`—`,`a few cents`],
cotto:[`25 ml of neutral detergent in 5 l`,`none`,`—`,`a few cents`],
marmo:[`5 ml of washing-up liquid per litre, then dry`,`none`,`1–2 weeks`,`a few cents`],
induzione:[`scraper + non-abrasive cleaner`,`none`,`—`,`scraper ≈ €5`],
microonde:[`250–500 ml of water, lemon optional`,`3–5 min + 2 with the door closed`,`make fresh`,`a few cents`]
});

Object.assign(S,{
fsis_fridge:{t:`USDA FSIS, Refrigeration & food safety: 4 °C, hot water and soap, bicarbonate against odours`,u:`https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/refrigeration`},
fsis_emerg:{t:`USDA FSIS, Keep your food safe during emergencies: sanitise with bleach, 1 tablespoon per gallon`,u:`https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/emergencies/keep-your-food-safe-during-emergencies`},
tamu:{t:`Texas A&M AgriLife Extension, Removing odors from refrigerators (PDF): bicarbonate, vinegar, activated carbon`,u:`https://agrilifeextension.tamu.edu/wp-content/uploads/2025/04/ER005-Removing-Odors-from-Ref.pdf`},
atk:{t:`America's Test Kitchen, one-month test: activated carbon removes odours better than bicarbonate`,u:`https://www.americastestkitchen.com/how-tos/8892-a-more-effective-fridge-deodorizer`},
jhu:{t:`Johns Hopkins University (ScienceDaily 1998): silver cleaned with aluminium and bicarbonate, NIST recipe`,u:`https://www.sciencedaily.com/releases/1998/12/981208155359.htm`},
ucd:{t:`UC Davis, LibreTexts: electrochemical cleaning of silver`,u:`https://chem.libretexts.org/Courses/University_of_California_Davis/UCDemos/Cleaning_Silverware__Electrochemical_Reaction`},
cci:{t:`Canadian Conservation Institute, CCI Notes 9/7: care of silver and limits of immersion methods`,u:`https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-silver.html`},
zare:{t:`Zareshahrabadi et al., Sci Rep 2023: fungi in 82% of washing machines, above all in the door seal`,u:`https://pmc.ncbi.nlm.nih.gov/articles/PMC10695939/`},
babic:{t:`Babič et al., Fungal Biology 2015: fungi in 79% of washing machines (drawer and door seal)`,u:`https://doi.org/10.1016/j.funbio.2014.10.007`},
el_wm:{t:`Electrolux, washing machine that smells bad: monthly empty wash, door left ajar`,u:`https://support.electrolux.co.uk/support-articles/article/washing-machine-emits-unpleasant-smell`},
samsung_wm:{t:`Samsung UK, washing machine maintenance: filter 5–6 times a year`,u:`https://www.samsung.com/uk/support/home-appliances/washing-machine-maintenance-tips-to-keep-your-machine-running-smoothly/`},
lg_wm:{t:`LG Italia, how to avoid bad smells in the washing machine, 2026`,u:`https://www.lg.com/it/magazine/how-to-stop-a-washing-machine-from-smelling/`},
bosch_odori:{t:`Bosch Italia, smells inside the washing machine: wash regularly at 60 °C`,u:`https://www.bosch-home.com/it/assistenza/servizio-assistenza/odori-all-interno-della-lavatrice`},
which_wm:{t:`Which?, How to clean a smelly washing machine, 2026`,u:`https://www.which.co.uk/reviews/washing-machines/article/how-to-clean-a-smelly-washing-machine-aHXyh7Y8N8u4`},
ac_odori:{t:`Altroconsumo, How to avoid bad smells in the washing machine, 2025`,u:`https://www.altroconsumo.it/elettrodomestici/lavatrici/consigli/come-evitare-i-cattivi-odori-in-lavatrice`},
bosch_dw:{t:`Bosch UK, Clean your dishwasher: filter every 2 weeks, spray arms every 6 months`,u:`https://www.bosch-home.co.uk/en/c/spotlight/bltdb88363c39b11bb1/customer-service/dishwasher-hub/clean-dishwasher`},
bosch_dw_it:{t:`Bosch Italia, how to look after the dishwasher: empty descaling cycle once a year`,u:`https://www.bosch-home.com/it/it/c/article/blt23a968a7a6179e9b/scopri-bosch/bosch-stories/come-curare-la-tua-lavastoviglie-per-farla-durare-piu-a-lungo`},
miele_dw:{t:`Miele, dishwasher manual G 7410–7427 (PDF): filter, spray arms, seals`,u:`https://media.miele.com/downloads/83/0a/00_96106053F2151EDCB5E92A13EC39830A.pdf`},
lg_dw:{t:`LG Italia, dishwasher maintenance guide`,u:`https://www.lg.com/it/guida-alla-manutenzione-della-lavastoviglie/`},
nespresso_faq:{t:`Nespresso, FAQ: descale every 1–2 months with hard water, 3–6 with soft water`,u:`https://www.contact.nespresso.com/faq/pl/en/detail/11600`},
dlgs18:{t:`D.Lgs 18/2023 (Italian Legislative Decree, Gazzetta Ufficiale, PDF): the water operator publishes the water hardness and tells users`,u:`https://www.gazzettaufficiale.it/eli/gu/2023/03/06/55/sg/pdf`}
});

R.push(
{id:`frigorifero`,t:`Clean, odour-free fridge`,s:`Hot water and soap; activated carbon for odours`,rooms:[`cucina`,`elettro`],ev:`alto`,
v:`Hot water and soap; for odours activated carbon works better than bicarbonate.`,
why:`The US food safety service (FSIS) says: wipe up spills immediately, wash with hot water and soap and rinse, avoid solvents and abrasives that give food a taste; temperature at 4 °C or below; throw out expired food every week. To sanitise after spoiled food or a breakdown: very diluted bleach. An open box of bicarbonate on the shelf is recommended, but without evidence: in a one-month test activated carbon removed odours much better.`,
ing:[[`Washing-up liquid`,`2–3 drops`,`5 ml`],[`Hot water`,`500 ml`,`1 l`],[`To sanitise: 5% bleach`,`2 ml`,`4 ml (≈ 200 ppm)`]],
steps:[`Take out the food and put it in a cool bag.`,`Remove shelves and drawers and wash them in the sink with hot water and washing-up liquid.`],
use:`Wash walls, door and <b>seals</b> with the cloth, rinse with clean water and dry. After spoiled food or a breakdown (FSIS), wipe on the bleach solution, leave for a few minutes and rinse. Stubborn odours: water and vinegar in equal parts, then leave the door open for 15 minutes. Against odours in the following days: a small bowl of activated carbon.`,
yes:[`glass and plastic shelves, walls, seals`],no:[`solvents, abrasives, scented cleaners (food picks up the smell)`,`boiling water on cold glass shelves`],
keep:`—`,safe:[`Bleach and vinegar never together, nor one after the other without rinsing.`],
src:[`fsis_fridge`,`fsis_emerg`,`tamu`,`atk`]},

{id:`lavastoviglie-filtro`,t:`Dishwasher filter, spray arms and seals`,s:`The maintenance that prevents smells and dirty dishes`,rooms:[`cucina`,`elettro`],ev:`medio`,
v:`Filter every 1–2 weeks: it is what matters most.`,
why:`Bosch says the filter at least every 2 weeks, LG every week, Miele flags it after 50 programmes. The spray arms should be checked every 2–6 months. Miele warns that the seals and door edges are not reached by the water and go mouldy, and recommends a 75 °C programme once a month if cold programmes are used often. LG warns that vinegar used often ruins the seals.`,
steps:[`Unscrew the filter at the bottom of the tub (usually a quarter turn).`],
use:`Rinse the filter under running water with a small brush and a little washing-up liquid, and put it back firmly in place: <b>never run a wash without the filter</b>. Every 2–4 months pull out the spray arms and clear the holes with a toothpick. Wipe the seals and door edges with a damp cloth. If you often use eco or cold programmes, one hot empty cycle a month.`,
yes:[`filter, spray arms, seals`],no:[`routine vinegar (seals)`,`chlorine or abrasive cleaners on steel`],
keep:`—`,safe:[`Dishwasher switched off and cold before touching the filter.`],
src:[`bosch_dw`,`miele_dw`,`lg_dw`,`bosch_dw_it`]},

{id:`guarnizione`,t:`Mould- and odour-free washing machine`,s:`Door seal, drawer, filter and hot empty wash`,rooms:[`bucato`,`elettro`],ev:`medio`,
v:`Door ajar, dry door seal and one hot wash a month.`,
why:`Two studies found fungi in about 80% of washing machines, above all in the door seal and the drawer; in the machines that smelled, however, bacteria predominated. Electrolux, LG and Which? recommend an empty wash at 60 °C or more every month (Samsung a cleaning cycle every 40 washes), door and drawer left ajar after washing; Bosch warns that frequent low-temperature washes cause smells. The pump filter should be cleaned from once a month to 5–6 times a year, the drawer every 2 months. Which? and Altroconsumo advise against neat bleach in the washing machine.`,
ing:[[`Washing-up liquid`,`2–3 drops`,`5 ml`],[`Lukewarm water`,`500 ml`,`1 l`]],
steps:[`After every wash: dry the fold of the door seal with a cloth and leave the door and drawer ajar.`],
use:`<b>Every month</b>: cotton programme at 60–90 °C, empty (or the "drum clean" programme). <b>Every 2 months</b>: pull out the drawer, wash it with hot water and a small brush. <b>Pump filter</b>: with the machine switched off and cold, with a cloth and a basin underneath, every 1–2 months. With black mould on the door seal: detergent solution and a small brush; if the stain remains, the pigment is inside the rubber.`,
yes:[`door seal, drawer, filter, door glass`],no:[`neat bleach, routine vinegar (rubber parts)`,`opening the filter with hot water inside`],
keep:`Make it fresh each time.`,safe:[`Filter: water comes out, sometimes a lot; be careful with electrical sockets.`],
src:[`zare`,`babic`,`el_wm`,`samsung_wm`,`lg_wm`,`bosch_odori`,`which_wm`,`ac_odori`,`ac_lavatrice`]},

{id:`argento`,t:`Tarnished silver with aluminium and bicarbonate`,s:`Electrochemical reaction: the silver is not worn away`,rooms:[`cucina`,`casa`],ev:`medio`,
v:`It works on cutlery and solid silver; not on delicate or silver-plated items.`,
why:`Tarnish is silver sulphide. In contact with aluminium in a hot solution, the aluminium corrodes and reduces the sulphide back to metallic silver, while the sulphur goes into solution (hence the smell of rotten eggs): the silver is not removed as it is with abrasive pastes. It is a standard demonstration in chemistry courses (UC Davis) and a NIST recipe. The Canadian Conservation Institute describes the same method with soda and warns: treated items can tarnish faster, silver plate can be damaged, and hollow items or items with non-metal parts must not be immersed.`,
ing:[[`Sodium bicarbonate`,`30–40 g (2–2½ tablespoons)`,`60–75 g (4–5 tablespoons)`],[`Very hot water`,`500 ml`,`1 l`],[`Aluminium foil`,`one sheet on the bottom`,`one sheet on the bottom`]],
steps:[`Line the bottom of a glass, steel or enamel pan (not aluminium) with the foil, shiny side up.`,`Add the very hot water and dissolve the bicarbonate: it foams.`],
use:`Immerse the silver <b>in contact</b> with the aluminium. Leave for 5–30 minutes (heating gently if the tarnish is heavy), turning the pieces. Rinse, preferably with demineralised water, dry and polish with a soft cloth: without polishing it stays dull.`,
yes:[`cutlery and solid silver items`],no:[`thin silver plate`,`items with glued parts, wood, bone, ivory, felt`,`sealed hollow items (knife handles)`,`antique pieces or ones with intentional patina in the relief`],
keep:`Make it fresh each time.`,safe:[`There is a smell of rotten eggs (sulphides): window open.`,`Very hot water: watch out for splashes.`],
src:[`jhu`,`ucd`,`cci`]}
);
Object.assign(Q,{
frigorifero:[`hot water and a few drops of washing-up liquid`,`none`,`—`,`a few cents`],
[`lavastoviglie-filtro`]:[`small brush and running water`,`none`,`—`,`free`],
guarnizione:[`empty cycle at 60–90 °C every month`,`one cycle`,`—`,`energy for one wash`],
argento:[`60–75 g of bicarbonate per litre + aluminium`,`5–30 min`,`make fresh`,`≈ €0.30`]
});

/* manutenzione: d = giorni; calc = dipende dalla durezza */
const MNT=[
{id:`m-filtro-lvs`,t:`Dishwasher: clean the filter`,d:14,link:`lavastoviglie-filtro`},
{id:`m-frigo`,t:`Fridge: throw out expired food`,d:7,link:`frigorifero`},
{id:`m-lav-caldo`,t:`Washing machine: hot empty wash`,d:30,link:`guarnizione`},
{id:`m-lav-filtro`,t:`Washing machine: pump filter`,d:60,link:`guarnizione`},
{id:`m-lav-cassetto`,t:`Washing machine: wash the drawer`,d:60,link:`guarnizione`},
{id:`m-caffe`,t:`Coffee machine: descale`,calc:1,d:{dura:45,media:75,dolce:135},link:`caffe`},
{id:`m-bollitore`,t:`Kettle: remove the limescale`,calc:1,d:{dura:21,media:30,dolce:45},link:`bollitore`},
{id:`m-lav-calcare`,t:`Washing machine: descaler`,calc:1,d:{dura:90,media:120,dolce:180},link:`lavatrice`},
{id:`m-lvs-bracci`,t:`Dishwasher: spray arms`,d:90,link:`lavastoviglie-filtro`},
{id:`m-lvs-calcare`,t:`Dishwasher: empty descaling cycle (if there is a film)`,d:365,link:`lavastoviglie`},
{id:`m-cotto`,t:`Terracotta: renew the wax`,d:75,link:`cotto`},
{id:`m-parquet`,t:`Oiled parquet: oil-wax`,d:180,link:`parquet`}
];
let MNTSRC=[`nespresso_faq`,`bosch_dw`,`miele_dw`,`el_wm`,`samsung_wm`,`ac_lavatrice`,`bosch_dw_it`,`fsis_fridge`,`fila_matt`,`listone`].map(k=>L(k,S[k].t.split(/[,:]/)[0])).join(' · ')+`. The hardness-based frequencies are indicative: the soft, medium and hard classes have no official Italian definition. Your water operator publishes the hardness (`+L('dlgs18','D.Lgs 18/2023')+`).`;

/* prezzi e costi modificabili: [nome, unità, prezzo indicativo] */
const ING={citrico:[`Citric acid`,`kg`,8],bic:[`Bicarbonate`,`kg`,3],soda:[`Sodium carbonate`,`kg`,3],perc:[`Percarbonate`,`kg`,6],alcol:[`Denatured alcohol 90°`,`l`,3.5],h2o2:[`Hydrogen peroxide 3%`,`l`,4],cand:[`Bleach`,`l`,1],piatti:[`Washing-up liquid`,`l`,2],demi:[`Demineralised water`,`l`,0.4]};
const COST=[
[`anticalcare`,`Descaling spray`,`/l`,{citrico:.2,demi:1},`€3.9/l`,`the DIY version won the test`],
[`sgrassatore`,`Degreaser`,`/l`,{soda:.2,piatti:.1},`€4.5/l`,`equal to an average degreaser`],
[`vetri`,`Glass`,`/l`,{alcol:.2,demi:.8,piatti:.0005},`€2.5–4/l`,``],
[`multiuso`,`All-purpose`,`/l`,{piatti:.01},`€2–4/l`,``],
[`alcol70`,`Alcohol 70%`,`/l`,{alcol:.78},`€9.7/l`,`compared with disinfectant spray`],
[`perossido`,`Hydrogen peroxide 3%`,`/l`,{h2o2:1},`€9.7/l`,`bought ready-made`],
[`candeggina`,`Bleach 0.1%`,`/l`,{cand:.02},`€9.7/l`,`must be made again every day`],
[`caffe`,`Coffee machine descaler, one cycle`,``,{citrico:.03},`several euros`,`only if the manual allows it`],
[`lavatrice`,`Washing machine descaler, one cycle`,``,{citrico:.1},`€1–3`,`Bosch advises against it`],
[`lavastoviglie`,`Dishwasher descaler, one cycle`,``,{citrico:.15},`€2–4`,``],
[`percarbonato`,`Percarbonate, one wash`,``,{perc:.03},`€0.25–0.40`,`discount-brand stain removers are fine`],
[`bicarbonato`,`Bicarbonate paste, one oven`,``,{bic:.2},`€2–4`,`does not remove carbonised dirt`],
[`argento`,`Silver, one clean`,``,{bic:.07},`silver polish: €5–10 per tube`,``]
];

/* etichette: [titolo breve, avvertenza] */
const LAB={
anticalcare:[`Descaler 20%`,`Citric acid. Irritates the eyes. Never with bleach.`],
sgrassatore:[`Degreaser`,`Alkaline: gloves, keep out of eyes. Away from children.`],
multiuso:[`All-purpose`,`Diluted detergent. Use within 2 weeks.`],
vetri:[`Glass`,`Contains alcohol: flammable. Never with bleach.`],
alcol70:[`Alcohol 70%`,`Flammable. Away from flames. Never with bleach.`],
perossido:[`Hydrogen peroxide 3%`,`Keep in the dark. Never with vinegar or bleach.`],
candeggina:[`Bleach 0.1%`,`Throw away after 24 hours. Never with acids, ammonia, alcohol.`],
marmo:[`Stone and marble`,`Neutral detergent. Use within 2 weeks.`]
};

/* guida per materiale: [prodotto, si|cauto|no, perché] */
const MAT={
marmo:{n:`Marble and travertine`,tip:`Only neutral-pH cleaners: every acid etches the stone, even if treated.`,r:[
 [`Neutral detergent or washing-up liquid`,`si`,`a few drops in lukewarm water, then dry`],
 [`Citric acid, vinegar, lemon, descalers`,`no`,`they dissolve calcium carbonate: they dull and corrode`],
 [`Bicarbonate and abrasive creams`,`no`,`they scratch the polish`],
 [`Rust removers, toilet cleaners`,`no`,`they may contain hydrofluoric acid`],
 [`Bleach, soda, alcohol`,`cauto`,`not neutral: only if needed, in a hidden spot and with rinsing`]],src:[`nsi`,`laticrete`]},
granito:{n:`Granite`,tip:`More resistant than marble, but the polish and the treatment are vulnerable to acids and abrasives.`,r:[
 [`Neutral detergent or washing-up liquid`,`si`,`the safest method`],
 [`Vinegar, lemon, citric acid`,`no`,`Which? and the Natural Stone Institute advise against them`],
 [`Cleaners with hydrofluoric acid (rust removers, toilet)`,`no`,`they ruin every stone`],
 [`Alcohol 70%`,`cauto`,`to disinfect, then rinse`]],src:[`which_vin`,`nsi`]},
gres:{n:`Porcelain stoneware and ceramic`,tip:`They withstand almost everything; cement grout is the weak point.`,r:[
 [`Neutral detergent`,`si`,`everyday cleaning, without waxes`],
 [`Soda or alkaline degreaser`,`si`,`grease, coffee, wine; then rinse`],
 [`Citric acid`,`cauto`,`only on limescale and rust; diluted on lappato stoneware, not on grout`],
 [`Bicarbonate`,`si`,`gentle abrasive on ceramic`],
 [`Diluted bleach, hydrogen peroxide, alcohol`,`si`,`when you need to disinfect`],
 [`Waxes, shine products, oily soaps`,`no`,`they leave streaks on stoneware`]],src:[`cc_cer`,`italgr`,`marazzi`]},
fughe:{n:`Cement grout`,tip:`Cement is alkaline: acids used often dissolve it.`,r:[
 [`Percarbonate paste`,`si`,`it whitens, and it is alkaline like cement`],
 [`Neutral detergent`,`si`,`normal cleaning`],
 [`Citric acid, vinegar`,`cauto`,`occasional use; repeated use weakens the grout`],
 [`Bleach`,`cauto`,`it whitens but can discolour coloured grout`]],src:[`hg_fughe`,`hera_perc`]},
cotto:{n:`Terracotta`,tip:`Porous and usually waxed: neutral detergent, a little at a time.`,r:[
 [`Diluted neutral detergent`,`si`,`it does not remove the treatment`],
 [`Soda and alkaline degreasers`,`no`,`they dissolve the wax; Solvay advises against soda on terracotta`],
 [`Vinegar, citric acid`,`cauto`,`to be avoided on waxed terracotta; on raw terracotta there is no evidence`]],src:[`fila_cl`,`fila_matt`,`solvay`]},
legno:{n:`Parquet and wood`,tip:`Little water and neutral pH: wood swells and the finish gets damaged.`,r:[
 [`Neutral detergent for wood`,`si`,`very diluted, wrung-out cloth`],
 [`Vinegar, lemon, bleach, ammonia`,`no`,`they ruin the finish and leave streaks`],
 [`Alcohol and solvents`,`no`,`aggressive, above all on oiled wood`],
 [`Soda`,`no`,`Solvay rules it out on wood`],
 [`Steam`,`no`,`heat and water make the boards cup`]],src:[`listone`,`bona_vin`,`bona_faq`,`solvay`]},
inox:{n:`Stainless steel`,tip:`Resistant: only watch out for abrasion and chlorine left on for a long time.`,r:[
 [`Citric acid`,`si`,`removes limescale, gentler than vinegar`],
 [`Detergent, alcohol, hydrogen peroxide`,`si`,`no problem`],
 [`Soda and alkaline degreaser`,`si`,`on grease, then rinse`],
 [`Bicarbonate`,`cauto`,`micro-scratches on mirror-polished steel`],
 [`Bleach`,`cauto`,`rinse: chlorine left on for a long time stains`],
 [`Steel wool`,`no`,`scratches and rust spots`]],src:[`ac_citrico`,`which_bic`]},
alluminio:{n:`Aluminium`,tip:`Vulnerable to both acids and strong alkalis.`,r:[
 [`Washing-up liquid`,`si`,`hot water and a soft sponge`],
 [`Citric acid, vinegar`,`no`,`with the chlorides in water they corrode aluminium`],
 [`Soda, alkaline degreasers`,`no`,`they turn it black`],
 [`Bleach`,`no`,`it corrodes`]],src:[`seri`,`solvay`]},
rame:{n:`Copper, brass, silver`,tip:`Metals that oxidise: no oxidisers.`,r:[
 [`Washing-up liquid`,`si`,`normal cleaning`],
 [`Hydrogen peroxide, bleach, percarbonate`,`no`,`they oxidise and stain them`],
 [`Acidic descalers`,`no`,`Altroconsumo advises against them on copper, silver and gold`]],src:[`ac_test`]},
vetro:{n:`Glass and mirrors`,tip:`Almost everything is fine; the problem is streaks.`,r:[
 [`Demineralised water, alcohol, a drop of washing-up liquid`,`si`,`the glass cleaner recipe`],
 [`Citric acid at 10%`,`si`,`only for limescale (shower enclosure)`],
 [`Vinegar on its own`,`cauto`,`it removes limescale but not grease: streaks`],
 [`Abrasives`,`cauto`,`not on treated or anti-glare glass`]],src:[`ac_vetri`]},
vetroceramica:{n:`Glass-ceramic and induction`,tip:`Scraper and non-abrasive products.`,r:[
 [`Blade scraper`,`si`,`on burnt-on dirt, with the hob cold`],
 [`Glass-ceramic cleaner or a little washing-up liquid`,`si`,`then rinse and dry`],
 [`Abrasive creams, scourers, rough sponge`,`no`,`permanent scratches`],
 [`Melted sugar or plastic left to cool`,`no`,`scrape them off immediately: they can damage the glass`]],src:[`el_hob`,`bosch_scr`,`miele_hob`]},
plastica:{n:`Hard plastic`,tip:`Resistant; abrasives dull it.`,r:[
 [`Detergent, diluted bleach, hydrogen peroxide`,`si`,`no problem`],
 [`Alcohol 70%`,`cauto`,`occasional: with repeated use some plastics harden`],
 [`Bicarbonate`,`cauto`,`it can scratch glossy plastics`]],src:[`cdc_chem`]},
plexi:{n:`Plexiglas and acrylic`,tip:`Delicate: water and detergent only.`,r:[
 [`Water and washing-up liquid, soft cloth`,`si`,`the only safe method`],
 [`Alcohol and solvents`,`no`,`they cause fine cracks`],
 [`Abrasives`,`no`,`scratches`]],src:[`cdc_chem`]},
gomma:{n:`Rubber and seals`,tip:`Repeated acids and alcohol harden or swell them.`,r:[
 [`Water and washing-up liquid, then dry`,`si`,`normal cleaning`],
 [`Vinegar`,`no`,`Bosch: it attacks the rubber parts`],
 [`Citric acid`,`cauto`,`occasional and rinsed off; Bosch rules it out in the washing machine`],
 [`Alcohol`,`cauto`,`repeated use hardens and swells rubber`]],src:[`bosch_ace`,`bosch_cit`,`cdc_chem`]},
smalto:{n:`Enamel (bath, oven)`,tip:`Hard but can be scratched; strong acids dull it.`,r:[
 [`Detergent, bicarbonate paste`,`si`,`greasy dirt and marks`],
 [`Citric acid`,`cauto`,`Altroconsumo: be careful with enamelled baths; test first and rinse`],
 [`Strong abrasives, scourers`,`no`,`scratches`]],src:[`ac_test`,`ac_forno`]},
tessuti:{n:`Coloured fabrics`,tip:`Oxidisers lighten colours.`,r:[
 [`Marseille soap on the stain`,`si`,`pre-treatment`],
 [`Percarbonate`,`cauto`,`only colourfast coloureds, after a test`],
 [`Bleach, hydrogen peroxide`,`no`,`they discolour`],
 [`Percarbonate on wool and silk`,`no`,`it ruins them`]],src:[`ac_smacch`,`ac_marsiglia`]}
};
Object.assign(S,{
gia_clean:{t:`GIA, How to clean jewelry (2015): lukewarm water, a little detergent, soft toothbrush; no chlorine`,u:`https://4cs.gia.edu/en-us/blog/holiday-buying-guide-clean-jewelry/`},
gia_dia:{t:`GIA, Diamond care and cleaning`,u:`https://www.gia.edu/diamond-care-cleaning`},
gia_eme:{t:`GIA, Emerald care and cleaning: no ultrasonic or steam`,u:`https://www.gia.edu/emerald-care-cleaning`},
gia_opal:{t:`GIA, Opal care and cleaning`,u:`https://www.gia.edu/opal-care-cleaning`},
gia_turq:{t:`GIA, Turquoise care and cleaning`,u:`https://www.gia.edu/turquoise-care-cleaning`},
gia_tanz:{t:`GIA, Tanzanite care and cleaning: no ultrasonic or steam`,u:`https://www.gia.edu/tanzanite-care-cleaning`},
gia_pearl:{t:`GIA, Pearl care and cleaning: acids, cosmetics, sweat and heat damage them`,u:`https://www.gia.edu/pearl-care-cleaning`},
ja:{t:`Jewelers of America, Care and cleaning tips: chlorine and salt water discolour gold and platinum`,u:`https://www.jewelers.org/find-a-jeweler/repair-care/care-cleaning-tips/`},
zeiss:{t:`ZEISS, How to clean glasses (2022)`,u:`https://www.zeiss.com/vision-care/en/eye-health-and-care/health-prevention/whats-the-right-way-to-clean-and-care-for-your-glasses.html`},
which_glasses:{t:`Which?, How to clean your glasses, 2026 (with the College of Optometrists)`,u:`https://www.which.co.uk/reviews/opticians-stores/article/how-to-safely-clean-your-glasses-and-sunglasses-abjZD1m7RGXn`},
coo:{t:`College of Optometrists (2022), page on contact lenses with a note on glasses: no washing-up liquid on the lenses`,u:`https://lookafteryoureyes.org/news-and-views/how-to-look-after-your-contact-lenses/`},
apple:{t:`Apple, How to clean your Apple products (2026)`,u:`https://support.apple.com/en-us/103258`},
samsung_ph:{t:`Samsung UK, How do I clean my Galaxy phone`,u:`https://www.samsung.com/uk/support/mobile-devices/how-do-i-clean-my-galaxy-phone/`},
pixel:{t:`Google, Clean your Pixel phone`,u:`https://support.google.com/pixelphone/answer/7533987?hl=en`},
samsung_tv:{t:`Samsung UK, How should I clean my TV screen`,u:`https://www.samsung.com/uk/support/tv-audio-video/how-should-i-clean-my-tv-screen/`},
lg_tv:{t:`LG, How to safely clean your TV screen`,u:`https://www.lg.com/us/support/help-library/how-to-safely-clean-and-maintain-your-lg-tv-screen--20155478524888`},
fda_listeria:{t:`FDA, Listeria: sanitise chopping boards with 1 tablespoon of bleach per gallon`,u:`https://www.fda.gov/food/foodborne-pathogens/listeria-listeriosis`},
ak1994:{t:`Ak, Cliver and Kaspar, J Food Prot 1994: plastic chopping boards are not more hygienic than wood`,u:`https://doi.org/10.4315/0362-028X-57.1.16`},
ars_sponge:{t:`USDA ARS 2007: microwave and dishwasher kill over 99.9% of the bacteria in sponges`,u:`https://www.ars.usda.gov/news-events/news/research-news/2007/best-ways-to-clean-kitchen-sponges/`},
sharma2008:{t:`Sharma et al., Food Control 2008 (PDF): wet sponge, 1 minute; dry it is a fire risk`,u:`https://www.ars.usda.gov/ARSUserFiles/37027/2008SharmaEtAl_InPress_%20FoodControl.pdf`},
cardinale:{t:`Cardinale et al., Sci Rep 2017: "sanitised" sponges do not have fewer bacteria; replace them every week`,u:`https://pmc.ncbi.nlm.nih.gov/articles/PMC5517580/`},
tefal:{t:`Tefal UK, instructions for use of non-stick pans`,u:`https://www.tefal.co.uk/instructions-for-use/csp/RANGE-01HB-G`},
lodge:{t:`Lodge, How to clean cast iron`,u:`https://www.lodgecastiron.com/pages/how-to-clean`},
allclad:{t:`All-Clad, Use and care of stainless steel`,u:`https://www.all-clad.com/care-use`},
elica:{t:`Elica, cooker hood filter maintenance`,u:`https://www.elica.com/GB-en/magazine/shop/filter-maintenance-for-your-elica-hood-and-cooktop`},
el_hood:{t:`Electrolux UK, cleaning the cooker hood filters`,u:`https://support.electrolux.co.uk/support-articles/article/how-to-clean-the-filters-on-your-electrolux-cooker-hood`},
bosch_hood:{t:`Bosch UK, How to clean cooker hood filters`,u:`https://www.bosch-home.co.uk/customer-service/get-support/cooker-hoods/how-to-clean-cooker-hood-filters`}
});

R.push(
{id:`gioielli`,t:`Gold jewellery and jewellery with stones`,s:`Lukewarm water, a little washing-up liquid, soft toothbrush`,rooms:[`casa`],ev:`medio`,
v:`Lukewarm water and mild washing-up liquid are fine for almost everything; pearls and porous stones are the exception.`,
why:`The Gemological Institute of America (GIA) gives lukewarm water, a little mild washing-up liquid and a soft toothbrush for jewellery, with a light hand so as not to loosen the stones. Chlorine and bleaches damage some gems and alloys; Jewelers of America adds that chlorine and salt water can discolour gold and platinum. Ultrasonic cleaners and steam should be avoided at home: they loosen settings and damage emeralds, turquoise, tanzanite and pearls; opal is vulnerable to heat and sudden temperature changes. For costume jewellery and plated items we found no authoritative sources: the same caution applies.`,
steps:[`Plug the sink drain or work in a bowl.`,`Fill the bowl with lukewarm water and add 2–3 drops of mild washing-up liquid.`],
use:`Soak for a few minutes, brush gently with a soft toothbrush used only for jewellery (also under the stones), rinse in clean lukewarm water and dry with a lint-free cloth. <b>Pearls</b>: only a soft cloth after each use; now and then water and soap, then let the string dry thoroughly before wearing them. <b>Opal, turquoise, coral</b>: lukewarm water and soap, no heat or ammonia cleaners. Take jewellery off before the pool and the sea.`,
yes:[`gold and platinum`,`diamonds, sapphires, rubies`,`emeralds, opal, tanzanite, turquoise: only lukewarm water and soap`],no:[`ultrasonic cleaners and steam at home`,`bleach, chlorine, acidic products`,`abrasive powders, toothpaste (practical advice)`,`pearls: acids, perfume, hairspray, cosmetics`],
keep:`—`,safe:[`Work over a bowl or with the drain closed: a stone that comes loose is lost in an instant.`,`Valuable stones or doubtful settings: better a clean at the jeweller's, even once a year.`],
src:[`gia_clean`,`gia_dia`,`gia_eme`,`gia_opal`,`gia_turq`,`gia_tanz`,`gia_pearl`,`ja`]},

{id:`occhiali`,t:`Glasses`,s:`Lens cleaner and microfibre; the sources disagree on soap`,rooms:[`casa`],ev:`medio`,
v:`Lukewarm water and alcohol-free lens cleaner, then microfibre; no tissues or saliva.`,
why:`ZEISS recommends rinsing under lukewarm water and using a drop of pH-neutral washing-up liquid. The College of Optometrists, on the other hand, advises against washing-up liquid on the lenses because it can scratch and damage them; according to Which?, with repeated use it ruins the lens coating, while on the frame it is fine. No ordinary tissues, sleeves or saliva, no glass cleaners; if you have no microfibre, Which? gives lint-free kitchen paper. Lukewarm water is better than hot (Which?); ZEISS warns that above 80 °C, for example in a sauna or on the dashboard in summer, lenses and frames can be damaged.`,
steps:[`Rinse the glasses under lukewarm running water to remove dust, which would otherwise scratch.`],
use:`Spray an alcohol-free lens cleaner (on the cloth or on the lens, as instructed), wipe with a clean microfibre cloth without pressing. Frame and nose pads: a little mild soap and rinse. Wash the microfibre at 40 °C at most, without fabric softener.`,
yes:[`glass and plastic lenses with coatings`,`frames`],no:[`ordinary tissues, T-shirt, saliva`,`glass cleaners, alcohol wipes for screens`,`hot water, sauna, car dashboard in the sun`],
keep:`—`,safe:[`No particular hazard.`],
src:[`zeiss`,`which_glasses`,`coo`]},

{id:`schermi`,t:`Smartphones, tablets and TVs`,s:`Phones: 70% alcohol on the cloth; TVs: microfibre only`,rooms:[`casa`],ev:`medio`,
v:`Phones and tablets: cloth with 70% alcohol. TVs: dry microfibre, no alcohol.`,
why:`Apple, Samsung and Google allow wipes or cloths with 70% isopropyl alcohol on the hard surfaces of the phone (Apple also 75% ethyl alcohol; Samsung: over 70%), never sprayed directly. All three forbid bleach and liquids in the openings; Apple also rules out hydrogen peroxide, glass cleaners, sprays and abrasives. For TV screens Samsung and LG want only a dry microfibre cloth: no alcohol, ammonia, glass cleaners or paper.`,
steps:[`Switch off the device and unplug it; remove the case. Let the TV cool down for a few minutes.`],
use:`<b>Phone and tablet</b>: lightly dampen a corner of the microfibre cloth with 70% alcohol (or use a wipe), wipe the hard surfaces, then a dry corner. <b>TV and monitor</b>: dry microfibre in one direction only, light pressure; for a mark, a corner of the cloth barely wet with water and dried straight away.`,
yes:[`glass, metal and hard plastic of phones and tablets`,`TV screens: microfibre only`],no:[`spraying liquids directly`,`bleach, hydrogen peroxide, glass cleaners, abrasives`,`alcohol on TV screens`,`kitchen paper, compressed air in the ports`],
keep:`—`,safe:[`Device switched off (the manufacturers ask for it); alcohol is flammable (practical advice).`],
src:[`apple`,`samsung_ph`,`pixel`,`samsung_tv`,`lg_tv`]},

{id:`taglieri`,t:`Wooden and plastic chopping boards`,s:`Hot water and soap; diluted bleach after raw meat`,rooms:[`cucina`],ev:`alto`,
v:`Wash them straight away with hot water and soap; sanitise when needed and replace damaged ones.`,
why:`The FDA says to wash chopping boards and then sanitise them with 1 tablespoon of bleach per gallon of water (about 4 ml per litre), drying them with paper or a clean cloth; it asks food businesses to replace heavily worn ones. The FDA dose is designed for American bleach (about 5–8%): check the label of yours. A study on wood and plastic (Ak et al., 1994), which washes with hot water and detergent, does not confirm that plastic is more hygienic than wood: bacteria are recovered more easily from plastic. Cleaning straight after use matters more.`,
ing:[[`To sanitise: 5% bleach`,`2 ml in 500 ml`,`4 ml in 1 l`]],
use:`After use, hot water and washing-up liquid with a brush, rinse, then dry with paper or a clean cloth. After raw meat, fish or eggs: wipe on the bleach solution, leave for a few minutes (time not given by the FDA), rinse and dry. Practical advice, not from the sources: one board for raw food and one for ready-to-eat food; throw away boards with deep grooves.`,
yes:[`plastic`,`solid wood`],no:[`long soaking of wooden boards (practical advice)`,`bleach together with vinegar or other acids`],
keep:`The bleach solution must be made fresh (see the <a href="#candeggina">bleach</a> card).`,safe:[`<b>Never</b> bleach with vinegar, citric acid or ammonia.`],
src:[`fda_listeria`,`ak1994`]},

{id:`spugne`,t:`Sponges and tea towels`,s:`Better to replace them often than to "sanitise" them`,rooms:[`cucina`],ev:`alto`,
v:`Microwave or dishwasher reduce bacteria, but the safe choice is to replace the sponge every week.`,
why:`A US Department of Agriculture study (2007) found that a wet sponge heated for 1 minute in the microwave loses 99.99999% of its bacteria and in the dishwasher with a drying cycle 99.9998%, while diluted bleach, lemon or water remove only 37 to 87%. A 2017 study on sponges used at home, however, found that those "cleaned" regularly did not have fewer bacteria; the authors recommend replacing them every week.`,
use:`Every day wring out the sponge and let it air-dry. To reduce bacteria between replacements: dishwasher with a hot cycle and drying, or microwave for 1 minute <b>only with the sponge thoroughly wet and without metal parts</b>. Replace the sponge every week. Tea towels: wash them often at 60 °C and change them after touching raw meat (practical advice, not from the sources).`,
yes:[`synthetic and cellulose sponges`],no:[`microwave with a dry sponge or one with metal parts (fire risk)`,`relying on diluted bleach or lemon`],
keep:`—`,safe:[`It comes out of the microwave boiling hot: wait for it to cool before touching it.`],
src:[`ars_sponge`,`sharma2008`,`cardinale`]},

{id:`pentole`,t:`Pans: non-stick, cast iron, steel`,s:`Each material has its own rule`,rooms:[`cucina`],ev:`medio`,
v:`Non-stick: soft sponge, by hand. Cast iron: dry and oil. Steel: vinegar on discoloration.`,
why:`Tefal says to hand-wash non-stick once the pan is cold with a nylon sponge, never scourers or abrasive powders. Lodge explains that cast iron is hand-washed with lukewarm water and soap, dried straight away with paper or a cloth and coated with a thin layer of oil; soaking causes rust. All-Clad gives, for stainless steel, a cloth with white vinegar on blue or rainbow discoloration, and equal parts vinegar and water brought to the boil for white limescale spots.`,
use:`<b>Non-stick</b>: let it cool, hot water and washing-up liquid with a soft sponge. <b>Cast iron</b>: lukewarm water and a little soap, brush, dry straight away with paper or a cloth and wipe on a thin layer of oil; on rust scrub, oil it and, if needed, re-season it in the oven. <b>Stainless steel</b>: rainbow discoloration with a cloth and vinegar; white spots by boiling water and vinegar 1:1; to avoid white pitting add salt only once the water is already boiling.`,
yes:[`non-stick, cast iron, stainless steel`],no:[`scourers and abrasives on non-stick`,`cast iron soaked or in the dishwasher`,`steel: bleach, oven cleaner, steel wool`,`hot pan under cold water`],
keep:`—`,safe:[`Do not leave non-stick pans empty on the heat.`],
src:[`tefal`,`lodge`,`allclad`]},

{id:`cappa`,t:`Cooker hood filters`,s:`Metal ones in the dishwasher; carbon ones to be replaced`,rooms:[`cucina`],ev:`medio`,
v:`Metal filters every month in the dishwasher (if the manual allows it); carbon ones are replaced.`,
why:`Elica gives the metal grease filters every month, or more often if you cook a lot; Electrolux after about 40 hours of use. They go in the dishwasher at a low temperature, or soak for 10–15 minutes in lukewarm water with washing-up liquid and degreaser (Bosch). Standard carbon filters cannot be washed: they are replaced every 3–4 months (Elica) or 4–6 months (Electrolux), depending on the model; regenerable ones are regenerated as the manual says.`,
steps:[`Switch off the hood and disconnect it from the power.`,`Unclip the metal filters (check in the manual whether they can go in the dishwasher).`],
use:`Dishwasher: lower basket, short low-temperature cycle. By hand: soak for 10–15 minutes in lukewarm water with washing-up liquid or <a href="#sgrassatore">degreaser</a>, soft brush, rinse, air-dry before refitting them.`,
yes:[`metal grease filters`],no:[`non-regenerable carbon filters: they are replaced`,`hairdryer to dry them`],
keep:`—`,safe:[`Filter edges are sometimes sharp: gloves (practical advice).`],
src:[`elica`,`el_hood`,`bosch_hood`]}
);
Object.assign(Q,{
gioielli:[`lukewarm water and 2–3 drops of washing-up liquid`,`a few minutes`,`—`,`a few cents`],
occhiali:[`alcohol-free lens cleaner + microfibre`,`none`,`—`,`a few cents`],
schermi:[`phones: 70% alcohol on the cloth; TV: dry cloth`,`none`,`—`,`a few cents`],
taglieri:[`hot water and soap; 4 ml of bleach per litre`,`a few minutes`,`solution made fresh`,`a few cents`],
spugne:[`replace every week`,`microwave: 1 min, wet sponge`,`—`,`≈ €0.50 per sponge`],
pentole:[`depends on the material`,`none`,`—`,`a few cents`],
cappa:[`dishwasher at low temperature`,`soak 10–15 min`,`—`,`free; carbon ≈ €10–30`]
});
MNTSRC=L('cardinale','Cardinale et al.')+' · '+L('elica','Elica')+' · '+MNTSRC;
MNT.push(
{id:`m-spugna`,t:`Kitchen: replace the sponge`,d:7,link:`spugne`},
{id:`m-cappa`,t:`Cooker hood: wash the metal filters`,d:30,link:`cappa`},
{id:`m-cappa-carbone`,t:`Cooker hood: carbon filter (replace)`,d:120,link:`cappa`}
);


R.push({id:`profumo`,t:`Scenting with essential oils`,s:`For scent only, with a few drops and some limits`,rooms:[`casa`],ev:`basso`,
v:`You can, but only for the scent: it neither cleans nor disinfects, and it has risks.`,
why:`At household doses (a few drops in half a litre, about 0.02–0.05%) essential oils do not disinfect. Tea tree, the best studied, inhibits most bacteria in the lab at up to 1% (some only above 2%), that is 20–50 times more, and these are test-tube results, not tests of disinfecting surfaces. In the US, oil-based products sold without registration, as "minimum risk pesticides", may not claim to disinfect.<br><br>The risks, on the other hand, are documented. Many components (limonene, linalool, geraniol) are contact allergens and become more so as they oxidise in the air; the European scientific committee could not set a safe threshold for natural extracts, and for detergents on sale the EU requires these allergens on the label above 0.01%. Terpenes react with ozone in the air and form formaldehyde and fine particles, especially when ozone is high (summer, ozone generators). Cats lack enough of an enzyme that clears some oil components (phenols), and many oils are toxic to birds and small pets too; in children 2–3 ml of some oils swallowed have caused poisoning (1–2 ml for wintergreen).<br><br>The "weak evidence" level refers to the dose: no source gives a safe one in drops. The risks, instead, are backed by authoritative sources.`,
ing:[[`Essential oil (e.g. lavender, citrus)`,`3–5 drops`,`5–10 drops`],[`Ready-made cleaner (all-purpose, floors)`,`500 ml`,`1 l`]],
extra:`<p class="muted">The doses in drops are our own cautious choice: no source gives a safe one. One drop is about 0.03–0.05 ml.</p>`,
steps:[`Add the drops to the finished cleaner, never neat oil on surfaces.`,`Close and shake; write on the label which oil you added.`],
use:`Use the cleaner as usual, with the window open, and rinse surfaces where food goes. A well-aired room beats a strong scent.`,
yes:[`chlorine-free cleaners: all-purpose, floors, bucket water`],
no:[`cleaners with bleach or chlorine: its vapours react with limonene and, in indoor light, form fine particles containing chlorine`,`homes with cats, birds, rabbits or rodents`,`people with asthma, sensitive skin or fragrance allergy`,`pennyroyal, wintergreen, birch, camphor, tea tree oils`],
keep:`Keep the essential oil tightly closed, in the dark and away from air; if it has been open for a long time, replace it, because it becomes more allergenic as it oxidises. The sources give no shelf life for the mixture.`,
safe:[`<b>Out of children's reach</b>, in a bottle with a child-resistant cap.`,`If swallowed, do not induce vomiting: the oil can reach the lungs (limonene is classified H304). Call a poison centre.`,`Never neat oil on skin or surfaces; it is flammable.`],
src:[`carson2006`,`epa25b`,`sccs2012`,`skold2002`,`brared2016`,`reg648`,`singer2006`,`destaillats2006`,`carb`,`ufsp`,`merckvet`,`aspca_oil`,`mja2020`,`rch`,`rch_camphor`,`wang2019`,`pc_limonene`]});
Q.profumo=[`5–10 drops per litre of ready-made cleaner`,`none`,`—`,`a few cents`];

/* ---------- interface strings (English) ---------- */
const LOCALE='en-GB';
const ROOMS={cucina:'Kitchen',bagno:'Bathroom',bucato:'Laundry',elettro:'Appliances',casa:'Whole house'};
const EV={alto:'Strong evidence',medio:'Partial evidence',basso:'Weak evidence'};
const EVD={alto:'Health bodies or an independent test on this recipe say so.',medio:'Known chemistry and guidance from manufacturers on their own materials or from consumer associations, but no independent test on these doses.',basso:'Only guidance from those who sell the product, or a plausible mechanism: no tests.'};
const GROUPS=[[`calcare`,`Limescale`,[`anticalcare`]],[`pulizia`,`Degreasing and cleaning`,[`sgrassatore`,`multiuso`,`vetri`,`bicarbonato`]],[`cucina`,`Kitchen and appliances`,[`induzione`,`microonde`,`frigorifero`,`lavastoviglie-filtro`,`cappa`,`pentole`,`taglieri`,`spugne`]],[`pavimenti`,`Floors and surfaces`,[`gres`,`parquet`,`cotto`,`marmo`]],[`disinfezione`,`Disinfecting`,[`quando-disinfettare`,`alcol70`,`perossido`,`candeggina`]],[`bucato`,`Laundry and washing machine`,[`percarbonato`,`marsiglia`,`soda`,`guarnizione`]],[`problemi`,`Specific problems`,[`muffa`,`fughe`,`scarichi`,`profumo`]],[`oggetti`,`Jewellery and objects`,[`gioielli`,`argento`,`occhiali`,`schermi`]]];
const VERD={si:'Yes',cauto:'With caution',no:'No'};
const PRE=[
 [`Bleach 0.1%`,`liq`,5,0.1,1000],
 [`Bleach 0.5%`,`liq`,5,0.5,1000],
 [`Alcohol 70% from 90°`,`liq`,90,70,1000],
 [`Alcohol 70% from 95°`,`liq`,95,70,1000],
 [`Citric acid 20%`,`pol`,0,20,1000],
 [`Citric acid 6% (coffee)`,`pol`,0,6,500]
];
const DUR={dolce:`With soft water the jobs against limescale can be done less often.`,media:`If you do not know the hardness: you can find it on your water operator's website or on your bill, in French degrees (°f).`,dura:`With hard water limescale forms sooner: shorter intervals.`};
const HARD={dura:'hard',media:'medium',dolce:'soft'};
const T={
 dose:'Dose',posa:'Contact time',keeps:'Keeps',cost:'Cost',levels:'Evidence levels',why:'What the evidence says',
 ingredients:'Ingredients',ingredient:'Ingredient',litre:'1 litre',prep:'Preparation',howto:'How to use',
 useOn:'Use on',notOn:'Do not use on',safety:'Safety',storage:'Storage',item:'Item',diy:'DIY',commercial:'Commercial',
 sources:'Sources',moreFor:'More recipes for:',close:'Close card',recipes:'recipes',of:'of',
 enterVals:'Enter concentrations and quantity.',targetLower:'The target concentration must be lower than the product concentration.',
 liqOut:(p,vol,w)=>'<span class="big">'+p+' ml</span><span>of product, then water up to <b>'+vol+' ml</b> (about '+w+' ml of water)</span>',
 polOut:(g,vol)=>'<span class="big">'+g+' g</span><span>of powder, then water up to <b>'+vol+' ml</b></span>',
 formulaLiq:'Formula: ml of product = quantity × target concentration ÷ product concentration. You make it up to volume because alcohol and water shrink a little when mixed.',
 formulaPol:'Weight-by-volume percentage: 20% = 20 g per 100 ml. One level tablespoon ≈ 15 g.',
 never:'Never marked',
 overdue:n=>'Overdue by '+n+(n===1?' day':' days'),dueToday:'Due today',inDays:n=>'In '+n+(n===1?' day':' days'),
 lastNext:(a,b)=>'Last time '+a+', next '+b,
 every:d=>'Every '+(d===7?'week':d===14?'2 weeks':d===30?'month':d===365?'year':d%30===0?d/30+' months':d+' days'),
 withWater:h=>' with '+HARD[h]+' water',howDo:'how to do it',done:'Done today',undo:'Undo',undoFor:'Undo the date for ',freqs:'Frequencies: ',
 recipe:'Recipe',note:'Note',money:(c,unit)=>'€'+c.toLocaleString(LOCALE,{minimumFractionDigits:2,maximumFractionDigits:2})+unit,
 madeOn:'Made on ____/____/________',printHint:'To print, open the page in a normal browser: printing is not available here.',
 usesQ:'What do you need it for? Tick the uses',stockPure:'stock solution as it is',
 stockMix:(s,w)=>s+' ml of stock solution + '+w+' ml of water',powder:g=>'or '+g+' g of citric acid powder',
 freq:'When',conc:'Concentration',total:(ml,g)=>'For the uses you picked you need about <b>'+ml+' ml</b> of stock solution ('+g+' g of citric acid).',
 noneUse:'Tick at least one use to see the doses.',showAll:'Show all'
};

/* uses of the citric acid stock solution (20%): stock and water in ml */
const CU=[
{k:`superfici`,s:`Surfaces`,n:`Surfaces: taps, shower screens, sanitaryware`,c:20,stock:500,water:0,how:`Spray the stock solution, leave it 5–10 minutes, scrub and rinse. On thick scale lay soaked kitchen paper on it and check every 15 minutes.`,freq:`when needed`,ev:`alto`,src:[`ac_test`,`ac_citrico`]},
{k:`box`,s:`Glass`,n:`Glass and mirrors with limescale`,c:10,stock:250,water:250,how:`Spray, wipe with a sponge, rinse and dry with microfibre. For fingerprints and grease use the <a href="#vetri">glass cleaner</a> recipe instead.`,freq:`when needed`,ev:`medio`,src:[`ac_citrico`]},
{k:`bollitore`,s:`Kettle`,n:`Kettle`,c:3,stock:75,water:425,how:`Boil the water in the half-full kettle, switch off, add the stock solution (it foams a little) and leave it 15–20 minutes. Empty, rinse, boil clean water once and throw it away.`,freq:`about once a month, more often with hard water`,ev:`medio`,src:[`which_kettle`,`ac_calcare`]},
{k:`caffe`,s:`Coffee machine`,n:`Coffee machine, if the manual allows it`,c:6,stock:150,water:350,how:`Remove the softener filter, pour the solution into the tank and start the descaling programme (or run it through cup by cup with a few pauses). Then at least one tank of clean water. No vinegar (De'Longhi, Bosch, Nespresso); Jura asks for its own tablets only.`,freq:`as the manual says`,ev:`medio`,src:[`ac_citrico`,`ac_decalc`,`delonghi`,`nespresso`,`jura`]},
{k:`lavatrice`,s:`Washing machine`,n:`Washing machine, unless the maker forbids it`,c:20,stock:500,water:0,how:`Pour it into the empty drum or the drawer and run an empty cycle at 60 °C. Do not go above 20–25%. Bosch advises against citric acid and vinegar because of the rubber parts: check the manual.`,freq:`every 3–6 months`,ev:`medio`,src:[`ac_citrico`,`ac_lavatrice`,`bosch_cit`]},
{k:`lavastoviglie`,s:`Dishwasher`,n:`Dishwasher, only if there is a white film`,c:15,stock:750,water:250,how:`With the dishwasher empty, pour it on the bottom of the tub, never into the salt compartment, and run the hottest cycle. With salt and softener working it is usually not needed (Altroconsumo); Bosch suggests an empty descaling run once a year.`,freq:`only when needed`,ev:`medio`,src:[`ac_citrico`,`bosch_dw_it`]}
];
/* old addresses of the merged cards: open the single card with the use preselected */
const ALIAS={bollitore:[`anticalcare`,`bollitore`],caffe:[`anticalcare`,`caffe`],lavatrice:[`anticalcare`,`lavatrice`],lavastoviglie:[`anticalcare`,`lavastoviglie`]};

/* sos */
document.getElementById('sos').innerHTML=`<div class="cols">
<div class="warn" style="margin:0"><h4>Eyes</h4><ul><li>Rinse immediately with lukewarm running water for 15 minutes, eyelids open, remove contact lenses.</li><li>Then call a poison centre or 112, with the label in your hand.</li></ul></div>
<div class="warn" style="margin:0"><h4>Inhaled gases or ingestion</h4><ul><li>Gas: go out into the fresh air, open the windows, do not go back into the room.</li><li>Ingestion: <b>do not induce vomiting</b>, rinse the mouth, call immediately.</li><li>Difficulty breathing or loss of consciousness: <b>112</b>.</li></ul></div>
</div>
<h3>Poison centres, open 24 hours a day</h3>
<p class="muted">These numbers are for Italy; elsewhere call your national poison centre or 112 (EU) / your local emergency number.</p>
<div class="tbl"><table class="stack"><thead><tr><th>City</th><th>Centre</th><th>Phone</th></tr></thead><tbody>
${[[`Milan`,`Niguarda Hospital`,`02 66101029`],[`Pavia`,`National Toxicology Information Centre`,`0382 24444`],[`Bergamo`,`Papa Giovanni XXIII Hospital`,`800 883300`],[`Verona`,`Veneto Poison Centre`,`800 011858`],[`Florence`,`Careggi Hospital`,`055 7947819`],[`Rome`,`Policlinico Gemelli`,`06 3054343`],[`Rome`,`Policlinico Umberto I`,`06 49978000`],[`Rome`,`Bambino Gesù Hospital`,`06 68593726`],[`Naples`,`Cardarelli Hospital`,`081 5453333`],[`Foggia`,`University Hospital (Azienda Ospedaliera Universitaria)`,`800 183459`]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td><a href="tel:${r[2].replace(/ /g,'')}">${r[2]}</a></td></tr>`).join('')}
</tbody></table></div>
<p class="muted">Sources: ${L('iss_cav','ISS, list of poison centres')}, ${L('msd','MSD Manual, corrosive substances')}, ${L('mmwr','CDC MMWR 2020')}.</p>`;
