import type { EmpireChapter, EmpireNode, EmpirePhase, EmpireRoute } from '../types';

export const EMPIRE_PHASES: Array<{ id: EmpirePhase; label: string; span: string; color: string }> = [
  { id: 'first_empires', label: 'First empires', span: 'c. 2334–330 BCE', color: 'hsl(23, 72%, 67%)' },
  { id: 'continental_empires', label: 'Continental systems', span: '330 BCE–750 CE', color: 'hsl(42, 76%, 65%)' },
  { id: 'connected_worlds', label: 'Connected worlds', span: '750–1500', color: 'hsl(166, 50%, 57%)' },
  { id: 'oceanic_industrial', label: 'Oceanic empires', span: '1500–1945', color: 'hsl(326, 48%, 65%)' },
  { id: 'modern_systems', label: 'Modern systems', span: '1919–present', color: 'hsl(211, 64%, 66%)' },
];

export const EMPIRE_NODES: EmpireNode[] = [
  {
    id: 'akkad', name: 'Agade / Akkad', coordinates: [44.4, 33.1], kind: 'imperial_core', phase: 'first_empires', startYear: -2334, endYear: -2154,
    summary: 'A still-unlocated capital anchored the dynasty conventionally treated as the earliest documented territorial empire.',
    detail: 'Sargon and his successors subordinated multiple Mesopotamian city-states, installed loyal officials, mobilized tribute and labor, and projected a universal kingship through inscriptions. The exact reach and intensity of control varied sharply by place and reign.',
    evidenceLevel: 'moderate', caution: 'Royal claims are political texts, not surveyed borders; Akkad’s location and absolute chronology remain uncertain.', sourceRefs: ['radner-akkad-2020', 'morris-scheidel-2009'],
  },
  {
    id: 'northern-mesopotamia', name: 'Northern Mesopotamia', coordinates: [41.2, 36.6], kind: 'frontier_zone', phase: 'first_empires', startYear: -2300, endYear: -2100,
    summary: 'A zone of garrisons, agricultural production, local resilience, and uneven Akkadian authority.',
    detail: 'Texts and archaeology show imperial intervention, but local settlement histories do not reduce to a single empire-wide trajectory. Recent isotope work complicates a simple drought-caused-collapse story.',
    evidenceLevel: 'moderate', caution: 'Regional aridity may have mattered without functioning as a single sufficient cause of political fragmentation.', sourceRefs: ['cookson-2021', 'radner-akkad-2020'],
  },
  {
    id: 'nineveh', name: 'Nineveh', coordinates: [43.15, 36.36], kind: 'imperial_core', phase: 'first_empires', startYear: -911, endYear: -612,
    summary: 'One of the capitals of a militarized Neo-Assyrian state with provincial administration and mass resettlement.',
    detail: 'Assyrian rulers combined campaigning, governors, road systems, tribute, deportation, and spectacular palace communication. The system was formidable but depended on court politics, armies, and negotiated local compliance.',
    evidenceLevel: 'strong', caution: 'Coercion was central, but fear alone does not explain the empire’s administrative durability or local variation.', sourceRefs: ['baker-assyria-2023', 'morris-scheidel-2009'],
  },
  {
    id: 'persepolis', name: 'Persepolis', coordinates: [52.89, 29.94], kind: 'imperial_core', phase: 'first_empires', startYear: -518, endYear: -330,
    summary: 'A ceremonial and administrative center of a multilingual Achaemenid imperial system.',
    detail: 'Achaemenid rulers governed through satrapies, roads, tribute, royal travel, local elites, and context-sensitive claims to legitimacy. Administrative practice could standardize connection while preserving difference.',
    evidenceLevel: 'strong', caution: 'Tolerance is too simple a label: accommodation existed within a hierarchy ultimately enforced by imperial power.', sourceRefs: ['wiesehofer-2009', 'burbank-cooper-2010'],
  },
  {
    id: 'sardis', name: 'Sardis', coordinates: [28.04, 38.49], kind: 'frontier_zone', phase: 'first_empires', startYear: -547, endYear: -330,
    summary: 'A western satrapal center linked to the court by the Royal Road and regional networks.',
    detail: 'Sardis shows empire as a chain of strategically connected centers rather than a uniformly administered block.',
    evidenceLevel: 'strong', caution: 'The famous road was a network of routes and stations, not one line with one purpose.', sourceRefs: ['wiesehofer-2009'],
  },
  {
    id: 'alexandria', name: 'Alexandria', coordinates: [29.92, 31.2], kind: 'successor_center', phase: 'continental_empires', startYear: -331, endYear: 642,
    summary: 'A Ptolemaic capital where Greek, Egyptian, Jewish, and wider Mediterranean worlds interacted.',
    detail: 'Hellenistic kingdoms inherited Achaemenid spaces but created rival successor states. Courts, cities, armies, scholarship, and migration produced hybrid and unequal cultural environments.',
    evidenceLevel: 'strong', caution: '“Hellenization” should not imply passive, one-way cultural replacement.', sourceRefs: ['stephens-2008', 'wiesehofer-2009'],
  },
  {
    id: 'ai-khanoum', name: 'Ai Khanoum', coordinates: [69.36, 37.17], kind: 'frontier_zone', phase: 'continental_empires', startYear: -300, endYear: -145,
    summary: 'A Hellenistic city at a Central Asian interface, shaped by local and transregional practices.',
    detail: 'Its material culture helps reveal how successor polities localized Greek institutions far from the Mediterranean.',
    evidenceLevel: 'moderate', caution: 'A city’s elite architecture cannot represent the identities of an entire region.', sourceRefs: ['stephens-2008'],
  },
  {
    id: 'pataliputra', name: 'Pataliputra', coordinates: [85.14, 25.61], kind: 'imperial_core', phase: 'continental_empires', startYear: -322, endYear: -185,
    summary: 'The Mauryan capital coordinated revenue, officials, diplomacy, and a diverse imperial political culture.',
    detail: 'The Mauryan state joined earlier regional formations across much of South Asia. Ashoka’s inscriptions projected ethical rulership, while administration and local practice remained uneven.',
    evidenceLevel: 'strong', caution: 'Edict distribution is evidence of communication, not proof that one policy was implemented uniformly.', sourceRefs: ['thapar-2006'],
  },
  {
    id: 'changan', name: "Chang'an", coordinates: [108.94, 34.34], kind: 'imperial_core', phase: 'continental_empires', startYear: -202, endYear: 220,
    summary: 'A Han capital at the center of court, fiscal, military, and textual institutions.',
    detail: 'Qin and Han rulers consolidated competing states, standardized some practices, and extended military-agricultural frontiers. Their institutions became a repertoire later dynasties reworked rather than simply copied.',
    evidenceLevel: 'strong', caution: 'Modern China is not an unchanged continuation of Han territory, identity, or governance.', sourceRefs: ['li-feng-2012'],
  },
  {
    id: 'dunhuang', name: 'Dunhuang', coordinates: [94.66, 40.14], kind: 'frontier_zone', phase: 'continental_empires', startYear: -121, endYear: 907,
    summary: 'A fortified corridor and exchange zone connecting imperial frontiers with Central Asian networks.',
    detail: 'Garrisons, settlers, diplomats, traders, and religious communities made frontier control inseparable from mobility and negotiation.',
    evidenceLevel: 'strong', caution: 'The “Silk Road” was many changing routes; trade did not depend on one empire or commodity.', sourceRefs: ['li-feng-2012', 'allsen-mongol-2001'],
  },
  {
    id: 'rome', name: 'Rome', coordinates: [12.5, 41.9], kind: 'imperial_core', phase: 'continental_empires', startYear: -27, endYear: 476,
    summary: 'A republican and then imperial center whose law, citizenship, taxation, military power, and urban networks changed over centuries.',
    detail: 'Rome integrated provinces through differentiated arrangements. Its western imperial court ended, but communities, Church institutions, legal vocabularies, and the eastern empire transformed rather than vanished.',
    evidenceLevel: 'strong', caution: '476 is a useful convention for the western court, not a single civilizational “fall.”', sourceRefs: ['watts-2021', 'burbank-cooper-2010'],
  },
  {
    id: 'constantinople', name: 'Constantinople / Istanbul', coordinates: [28.98, 41.01], kind: 'successor_center', phase: 'continental_empires', startYear: 330, endYear: 1922,
    summary: 'A Roman, Byzantine, and Ottoman capital that makes succession visible without implying institutional sameness.',
    detail: 'Eastern Roman government continued for centuries after western fragmentation; Ottoman conquest later remade the city within a different dynastic, religious, and administrative order.',
    evidenceLevel: 'strong', caution: 'A shared capital can connect histories while masking deep changes in institutions and population.', sourceRefs: ['watts-2021', 'mortimer-2017'],
  },
  {
    id: 'baghdad', name: 'Baghdad', coordinates: [44.37, 33.31], kind: 'imperial_core', phase: 'connected_worlds', startYear: 762, endYear: 1258,
    summary: 'An Abbasid capital linking taxation, court patronage, scholarship, pilgrimage, and commerce.',
    detail: 'Early Islamic conquests created new political frameworks; Arabicization, Islamization, and intellectual exchange unfolded at different speeds and through multiple institutions beyond the army.',
    evidenceLevel: 'strong', caution: 'Conquest, conversion, and language shift were related processes, not one simultaneous event.', sourceRefs: ['burbank-cooper-2010'],
  },
  {
    id: 'cordoba', name: 'Córdoba', coordinates: [-4.78, 37.88], kind: 'successor_center', phase: 'connected_worlds', startYear: 756, endYear: 1031,
    summary: 'An Umayyad successor center embedded in western Mediterranean and Islamic scholarly worlds.',
    detail: 'Political rivalry did not prevent shared scholarly, commercial, artistic, and religious networks from crossing dynastic boundaries.',
    evidenceLevel: 'strong', caution: '“Convivencia” can obscure hierarchy and episodes of violence as well as real exchange.', sourceRefs: ['burbank-cooper-2010'],
  },
  {
    id: 'karakorum', name: 'Karakorum', coordinates: [102.84, 47.2], kind: 'imperial_core', phase: 'connected_worlds', startYear: 1235, endYear: 1260,
    summary: 'A mobile empire’s court center, connected to many religious, artisanal, and diplomatic communities.',
    detail: 'Mongol conquest was devastating in many regions, while imperial transport, patronage, and successor khanates also intensified Eurasian movement of people, objects, and knowledge.',
    evidenceLevel: 'strong', caution: 'Exchange was not a moral offset to mass violence; both processes belong in the same analysis.', sourceRefs: ['allsen-mongol-2001'],
  },
  {
    id: 'samarkand', name: 'Samarkand', coordinates: [66.97, 39.65], kind: 'trade_hub', phase: 'connected_worlds', startYear: 700, endYear: 1500,
    summary: 'A Central Asian hub repeatedly incorporated into changing imperial and commercial systems.',
    detail: 'The city’s importance came from local production and urban life as well as its position within trans-Eurasian routes.',
    evidenceLevel: 'strong', caution: 'Calling it a crossroads must not reduce residents to intermediaries for distant empires.', sourceRefs: ['allsen-mongol-2001'],
  },
  {
    id: 'timbuktu', name: 'Timbuktu', coordinates: [-3.0, 16.77], kind: 'trade_hub', phase: 'connected_worlds', startYear: 1100, endYear: 1591,
    summary: 'A scholarly and commercial city within Mali and Songhai networks linking the Niger bend to Saharan routes.',
    detail: 'Western Sudanic imperial power drew on riverine agriculture, gold, commerce, tribute, cavalry, and Islamic scholarly legitimacy alongside diverse local institutions.',
    evidenceLevel: 'strong', caution: 'Trans-Saharan trade mattered, but it does not fully explain West African state formation.', sourceRefs: ['conrad-2010'],
  },
  {
    id: 'tenochtitlan', name: 'Tenochtitlan', coordinates: [-99.13, 19.43], kind: 'imperial_core', phase: 'connected_worlds', startYear: 1428, endYear: 1521,
    summary: 'The Mexica-led Triple Alliance ruled through tribute and differentiated relationships with local polities.',
    detail: 'Imperial expansion relied on military force and existing city-state institutions. Rivalries and Indigenous alliances were decisive in the Spanish-Mexica war.',
    evidenceLevel: 'strong', caution: '“Spanish conquest” cannot be understood as a tiny European force acting alone.', sourceRefs: ['covey-aland-2017', 'cooley-2025'],
  },
  {
    id: 'cusco', name: 'Cusco', coordinates: [-71.97, -13.53], kind: 'imperial_core', phase: 'connected_worlds', startYear: 1438, endYear: 1533,
    summary: 'The Inka center of a fourfold domain linked by roads, labor obligations, storehouses, and negotiated local rule.',
    detail: 'The state moved people and resources at scale and folded earlier Andean institutions into a rapidly expanding imperial system.',
    evidenceLevel: 'strong', caution: 'A map line cannot show the ecological verticality or local social foundations of Andean power.', sourceRefs: ['rostworowski-morris-1999', 'cooley-2025'],
  },
  {
    id: 'isfahan', name: 'Isfahan', coordinates: [51.67, 32.65], kind: 'imperial_core', phase: 'connected_worlds', startYear: 1501, endYear: 1722,
    summary: 'A Safavid center in a competitive Persianate and Islamic imperial world.',
    detail: 'Safavid rulers built military, fiscal, commercial, artistic, and Twelver Shiʿi institutions while contesting frontiers with Ottomans and Mughals.',
    evidenceLevel: 'strong', caution: 'Confessional rivalry was important but does not alone explain Ottoman-Safavid conflict.', sourceRefs: ['mortimer-2017'],
  },
  {
    id: 'agra', name: 'Agra', coordinates: [78.0, 27.18], kind: 'imperial_core', phase: 'connected_worlds', startYear: 1526, endYear: 1707,
    summary: 'A Mughal capital within a South Asian imperial system of revenue, mansabdars, courts, and regional negotiation.',
    detail: 'Mughal authority combined conquest with alliances and administrative translation. Persianate court culture connected, but did not homogenize, a multilingual subcontinent.',
    evidenceLevel: 'strong', caution: 'Neither “tolerance” nor religious conflict is an adequate single key to three centuries of Mughal history.', sourceRefs: ['mortimer-2017'],
  },
  {
    id: 'lisbon', name: 'Lisbon', coordinates: [-9.14, 38.72], kind: 'colonial_port', phase: 'oceanic_industrial', startYear: 1415, endYear: 1975,
    summary: 'A metropolitan port in a dispersed Portuguese system of forts, sea lanes, settlements, and colonies.',
    detail: 'Oceanic empire depended on naval violence, negotiated ports, missionary networks, commerce, and coerced labor rather than uninterrupted territorial control.',
    evidenceLevel: 'strong', caution: 'A route on water must not imply exclusive European control over older Asian and African trading worlds.', sourceRefs: ['elliott-2015', 'cooley-2025'],
  },
  {
    id: 'seville', name: 'Seville', coordinates: [-5.99, 37.39], kind: 'colonial_port', phase: 'oceanic_industrial', startYear: 1503, endYear: 1717,
    summary: 'A regulated gateway for Spanish Atlantic commerce, migration, information, and imperial revenue.',
    detail: 'American silver and commodities linked Indigenous labor regimes, African enslavement, European finance, and Asian markets.',
    evidenceLevel: 'strong', caution: 'Metropolitan regulations describe ambition; contraband and local actors shaped the actual system.', sourceRefs: ['elliott-2015', 'cooley-2025'],
  },
  {
    id: 'luanda', name: 'Luanda', coordinates: [13.23, -8.84], kind: 'colonial_port', phase: 'oceanic_industrial', startYear: 1575, endYear: 1975,
    summary: 'A major Atlantic port within violent systems of enslavement, warfare, and colonial commerce.',
    detail: 'African political actors, European merchants, and colonial institutions were entangled in forced movement whose demographic and political effects outlasted abolition.',
    evidenceLevel: 'strong', caution: 'Economic correlations cannot capture every local path of the slave trades’ long afterlives.', sourceRefs: ['nunn-2008', 'elliott-2015'],
  },
  {
    id: 'goa', name: 'Goa', coordinates: [73.83, 15.5], kind: 'colonial_port', phase: 'oceanic_industrial', startYear: 1510, endYear: 1961,
    summary: 'A Portuguese Asian capital embedded in Indian Ocean societies and sea lanes.',
    detail: 'Goa joined maritime coercion, commerce, mission, migration, and hybrid institutions in a region with powerful existing states and merchants.',
    evidenceLevel: 'strong', caution: 'Portuguese presence did not make the Indian Ocean a European-controlled space.', sourceRefs: ['elliott-2015'],
  },
  {
    id: 'potosi', name: 'Potosí', coordinates: [-65.75, -19.59], kind: 'frontier_zone', phase: 'oceanic_industrial', startYear: 1545, endYear: 1825,
    summary: 'A silver-mining center sustained by coerced Indigenous labor and global commodity chains.',
    detail: 'Silver moved through Atlantic and Pacific routes, linking Andean extraction to European war finance and Asian markets.',
    evidenceLevel: 'strong', caution: 'Global circulation did not distribute costs or benefits evenly.', sourceRefs: ['elliott-2015', 'cooley-2025'],
  },
  {
    id: 'london', name: 'London', coordinates: [-0.13, 51.51], kind: 'imperial_core', phase: 'oceanic_industrial', startYear: 1600, endYear: 1997,
    summary: 'A financial, legal, naval, and political center of company and Crown imperialisms.',
    detail: 'The British Empire grew through different combinations of settlement, slavery, conquest, company sovereignty, alliances, and indirect rule. Its institutions and afterlives varied widely.',
    evidenceLevel: 'strong', caution: 'There is no single balance sheet that can commensurate violence, wealth, institutions, and lived experience.', sourceRefs: ['swingen-2015', 'marriott-2025', 'jackson-2013'],
  },
  {
    id: 'kolkata', name: 'Kolkata / Calcutta', coordinates: [88.36, 22.57], kind: 'colonial_port', phase: 'oceanic_industrial', startYear: 1690, endYear: 1911,
    summary: 'A company and colonial capital where commercial privileges became territorial power.',
    detail: 'Revenue collection, law, armies, land settlements, and Indian intermediaries made company rule a political system rather than ordinary trade.',
    evidenceLevel: 'strong', caution: 'Company sovereignty was improvised and contested, not a prewritten British plan.', sourceRefs: ['marriott-2025', 'jackson-2013'],
  },
  {
    id: 'batavia', name: 'Batavia / Jakarta', coordinates: [106.85, -6.2], kind: 'colonial_port', phase: 'oceanic_industrial', startYear: 1619, endYear: 1949,
    summary: 'A Dutch company capital in an archipelagic system of monopoly, treaty, warfare, and forced cultivation.',
    detail: 'Commercial empire relied on Asian partners and rivals while imposing highly unequal labor and commodity regimes.',
    evidenceLevel: 'strong', caution: 'European company records systematically center the corporation’s view of plural Asian worlds.', sourceRefs: ['burbank-cooper-2010'],
  },
  {
    id: 'paris', name: 'Paris', coordinates: [2.35, 48.86], kind: 'imperial_core', phase: 'oceanic_industrial', startYear: 1830, endYear: 1962,
    summary: 'A metropolitan center of a French empire spanning conquest, settler colonialism, federation, and assimilationist claims.',
    detail: 'Formal doctrines of citizenship and civilization coexisted with racialized legal distinctions and coercion.',
    evidenceLevel: 'strong', caution: 'French imperial institutions differed sharply between Algeria, West Africa, Indochina, and other territories.', sourceRefs: ['burbank-cooper-2010', 'pahuja-2011'],
  },
  {
    id: 'new-york-un', name: 'United Nations, New York', coordinates: [-73.97, 40.75], kind: 'legacy_system', phase: 'modern_systems', startYear: 1945, endYear: 2026,
    summary: 'The headquarters of an interstate institution founded after world war around sovereign equality, security, rights, and unequal great-power authority.',
    detail: 'The UN became an arena for decolonization and new-state membership, while the Security Council preserved a hierarchy among the victorious powers of 1945.',
    evidenceLevel: 'strong', caution: 'Legal sovereign equality does not erase inequalities in military, economic, or institutional power.', sourceRefs: ['un-charter', 'un-decolonization', 'pahuja-2011'],
  },
  {
    id: 'delhi-modern', name: 'New Delhi', coordinates: [77.21, 28.61], kind: 'legacy_system', phase: 'modern_systems', startYear: 1947, endYear: 2026,
    summary: 'A postcolonial capital of a federal republic formed through anti-colonial struggle, partition, constitutional design, and integration of princely states.',
    detail: 'India demonstrates how a successor state could reuse rail, law, bureaucracy, and territorial frames while rejecting imperial sovereignty and building new democratic institutions.',
    evidenceLevel: 'strong', caution: 'Institutional inheritance does not make the republic a simple continuation of British India or the Mughal Empire.', sourceRefs: ['pahuja-2011', 'nations-states-empires-2014'],
  },
  {
    id: 'addis-au', name: 'African Union, Addis Ababa', coordinates: [38.76, 9.03], kind: 'legacy_system', phase: 'modern_systems', startYear: 1963, endYear: 2026,
    summary: 'A continental institution born from independent states, Pan-African movements, and unfinished decolonization.',
    detail: 'The OAU prioritized sovereignty and liberation; its AU successor expanded ambitions for integration, peace, rights, and development among 55 member states.',
    evidenceLevel: 'strong', caution: 'Continental institutions do not dissolve states or eliminate the colonial formation of many borders.', sourceRefs: ['au-history', 'un-decolonization'],
  },
  {
    id: 'brussels-eu', name: 'European Union, Brussels', coordinates: [4.35, 50.85], kind: 'legacy_system', phase: 'modern_systems', startYear: 1951, endYear: 2026,
    summary: 'A treaty-based regional system that pooled selected sovereign powers after catastrophic European wars.',
    detail: 'Coal and steel integration grew into a legal, political, and economic union. It developed during decolonization and the Cold War, not outside those histories.',
    evidenceLevel: 'strong', caution: 'The EU is neither a restored empire nor a frictionless post-national state; comparison must preserve its voluntary treaty basis and internal asymmetries.', sourceRefs: ['eu-history', 'nations-states-empires-2014'],
  },
  {
    id: 'beijing-modern', name: 'Beijing', coordinates: [116.4, 39.9], kind: 'legacy_system', phase: 'modern_systems', startYear: 1912, endYear: 2026,
    summary: 'A capital across republican, revolutionary, and state-socialist projects formed amid Qing collapse, war, and territorial consolidation.',
    detail: 'Modern Chinese state formation drew on, contested, and reorganized Qing imperial space through nationalism, civil war, revolution, and international recognition.',
    evidenceLevel: 'strong', caution: 'Dynastic succession and modern sovereignty are different political logics; continuity claims are historically produced.', sourceRefs: ['nations-states-empires-2014'],
  },
];

export const EMPIRE_NODE_MAP = new Map(EMPIRE_NODES.map((node) => [node.id, node]));

export const EMPIRE_ROUTES: EmpireRoute[] = [
  {
    id: 'akkadian-conquest', title: 'City-states subordinated to a royal center', source: 'akkad', target: 'northern-mesopotamia', waypoints: [[45, 34.5]], kind: 'conquest', phase: 'first_empires', startYear: -2334, endYear: -2200,
    summary: 'Military victories and loyal appointments linked older cities to a new dynastic center.', detail: 'The Sargonic state projected unprecedented regional sovereignty, but imperial reach varied between directly supervised institutions, tributary relationships, and claims in royal texts.', evidenceLevel: 'moderate', caution: 'This line is a mechanism and direction of pressure, not a precise campaign route or border.', sourceRefs: ['radner-akkad-2020', 'morris-scheidel-2009'],
  },
  {
    id: 'akkadian-fragmentation', title: 'Court crisis, revolt, frontier pressure, and regional change', source: 'northern-mesopotamia', target: 'akkad', kind: 'successor_legacy', phase: 'first_empires', startYear: -2200, endYear: -2100,
    summary: 'Akkadian authority fragmented through interacting political and environmental pressures.', detail: 'Succession problems, rebellions, changing regional settlement, external groups, and possible climatic stress resist a single-cause explanation.', evidenceLevel: 'contested', caution: 'Coincidence between a climate event and dynastic collapse is not sufficient evidence of direct causation everywhere.', sourceRefs: ['cookson-2021', 'radner-akkad-2020'], bidirectional: true,
  },
  {
    id: 'assyrian-deportation', title: 'Conquest and forced resettlement as imperial policy', source: 'nineveh', target: 'sardis', waypoints: [[38, 34], [32, 36]], kind: 'coerced_movement', phase: 'first_empires', startYear: -745, endYear: -612,
    summary: 'Assyrian campaigns moved conquered populations while redistributing labor and expertise.', detail: 'Deportation punished resistance, supplied labor, and altered provincial societies; people also rebuilt communities and identities within the imposed system.', evidenceLevel: 'strong', caution: 'The endpoint represents western provinces broadly, not one deportation itinerary.', sourceRefs: ['baker-assyria-2023'],
  },
  {
    id: 'royal-road', title: 'Satrapies joined by royal communication', source: 'persepolis', target: 'sardis', waypoints: [[47, 33], [39, 36]], kind: 'administration', phase: 'first_empires', startYear: -520, endYear: -330,
    summary: 'Road stations, envoys, taxation, and satrapal centers made distance governable.', detail: 'The Achaemenid system combined court oversight with regional languages, elites, and institutions, a repertoire later empires adapted.', evidenceLevel: 'strong', caution: 'Fast elite communication did not mean equal administrative density across the empire.', sourceRefs: ['wiesehofer-2009'],
  },
  {
    id: 'alexander-successors', title: 'Conquest becomes rival successor kingdoms', source: 'persepolis', target: 'alexandria', waypoints: [[40, 35], [33, 34]], kind: 'successor_legacy', phase: 'continental_empires', startYear: -334, endYear: -281,
    summary: 'Alexander destroyed Achaemenid dynastic rule; his successors partitioned and reworked its spaces.', detail: 'Macedonian conquest moved soldiers and settlers, but successor states also depended on inherited fiscal geographies and local institutions.', evidenceLevel: 'strong', caution: 'Political succession is not cultural replacement, and no single Hellenistic empire followed Alexander.', sourceRefs: ['stephens-2008', 'wiesehofer-2009'],
  },
  {
    id: 'hellenistic-interface', title: 'Court and urban culture localized across distance', source: 'alexandria', target: 'ai-khanoum', waypoints: [[39, 35], [53, 35]], kind: 'religion_language', phase: 'continental_empires', startYear: -300, endYear: -145,
    summary: 'Greek-language institutions circulated through unequal but creative interaction with local worlds.', detail: 'Cities, courts, coinage, education, military settlement, and intermarriage carried forms that communities translated rather than merely received.', evidenceLevel: 'moderate', caution: 'The line connects examples; it is not evidence of a continuous Greek cultural corridor.', sourceRefs: ['stephens-2008'], bidirectional: true,
  },
  {
    id: 'maurya-communication', title: 'Edicts and officials project imperial ethics', source: 'pataliputra', target: 'ai-khanoum', waypoints: [[77, 30]], kind: 'administration', phase: 'continental_empires', startYear: -268, endYear: -232,
    summary: 'Ashokan inscriptions used multiple scripts and languages to address varied imperial publics.', detail: 'Ethical claims, welfare measures, revenue, diplomacy, and officials formed different dimensions of Mauryan governance.', evidenceLevel: 'strong', caution: 'A westward line represents multilingual inscriptional reach, not direct Mauryan rule at Ai Khanoum.', sourceRefs: ['thapar-2006'],
  },
  {
    id: 'han-frontier', title: 'Military-agricultural frontier and corridor exchange', source: 'changan', target: 'dunhuang', kind: 'administration', phase: 'continental_empires', startYear: -121, endYear: 220,
    summary: 'Garrisons, commanderies, settlers, diplomacy, and trade reshaped Han northwestern frontiers.', detail: 'Expansion both secured corridors and generated recurring costs and conflict, while frontier societies retained agency.', evidenceLevel: 'strong', caution: 'This does not map a stable national border or a single Silk Road.', sourceRefs: ['li-feng-2012'],
  },
  {
    id: 'rome-east-successor', title: 'Western court fragments; eastern empire continues', source: 'rome', target: 'constantinople', kind: 'successor_legacy', phase: 'continental_empires', startYear: 330, endYear: 800,
    summary: 'Institutions and identities diverged across Roman successor worlds instead of disappearing at one date.', detail: 'The eastern empire retained Roman state structures; western kingdoms, bishoprics, and legal traditions recombined Roman practices with new political orders.', evidenceLevel: 'strong', caution: 'The route marks transformation across centuries, not a transfer of Rome from one city to another.', sourceRefs: ['watts-2021'], bidirectional: true,
  },
  {
    id: 'caliphate-network', title: 'Conquest, Arabicization, Islamization, and exchange', source: 'baghdad', target: 'cordoba', waypoints: [[35, 33], [15, 36]], kind: 'religion_language', phase: 'connected_worlds', startYear: 750, endYear: 1031,
    summary: 'Rival courts remained connected by texts, travelers, commerce, pilgrimage, and scholarly debate.', detail: 'Arabic became a major language of government and learning, while conversion and local cultural change followed varied regional chronologies.', evidenceLevel: 'strong', caution: 'Shared scholarly language did not erase political rivalry, religious plurality, or local languages.', sourceRefs: ['burbank-cooper-2010'], bidirectional: true,
  },
  {
    id: 'mongol-conquest', title: 'Conquest creates successor khanates', source: 'karakorum', target: 'samarkand', waypoints: [[84, 46], [73, 42]], kind: 'conquest', phase: 'connected_worlds', startYear: 1206, endYear: 1300,
    summary: 'Rapid conquest shattered states and then generated multiple Mongol-ruled successor systems.', detail: 'Khanates developed distinct fiscal, religious, and political arrangements while retaining dynastic connections and exchange.', evidenceLevel: 'strong', caution: '“Pax Mongolica” can conceal warfare, epidemic vulnerability, and uneven security.', sourceRefs: ['allsen-mongol-2001'],
  },
  {
    id: 'mali-sahara', title: 'Gold, scholarship, pilgrimage, and Saharan commerce', source: 'timbuktu', target: 'cordoba', waypoints: [[-5, 26], [-2, 33]], kind: 'trade_exchange', phase: 'connected_worlds', startYear: 1200, endYear: 1500,
    summary: 'West African polities participated in Islamic and commercial networks while resting on regional institutions.', detail: 'Trade and pilgrimage connected rulers and scholars beyond the Sahara, but imperial resources also came from agriculture, tribute, and control along the Niger.', evidenceLevel: 'moderate', caution: 'The endpoint represents North African and Mediterranean exchange, not a direct Timbuktu–Córdoba route.', sourceRefs: ['conrad-2010'], bidirectional: true,
  },
  {
    id: 'american-conquests', title: 'Iberian invasion exploits imperial rivals and local alliances', source: 'tenochtitlan', target: 'cusco', waypoints: [[-86, 9], [-78, -2]], kind: 'successor_legacy', phase: 'connected_worlds', startYear: 1519, endYear: 1572,
    summary: 'Two American imperial systems fell through different combinations of war, alliance, epidemic, and internal conflict.', detail: 'Colonial regimes appropriated tribute and labor institutions while Indigenous communities survived, negotiated, resisted, and remade them.', evidenceLevel: 'strong', caution: 'The connecting line is comparative, not a pre-conquest route or claim that the Aztec and Inka cases were identical.', sourceRefs: ['covey-aland-2017', 'rostworowski-morris-1999', 'cooley-2025'],
  },
  {
    id: 'persianate-rivalry-west', title: 'Ottoman–Safavid rivalry and exchange', source: 'constantinople', target: 'isfahan', waypoints: [[40, 39]], kind: 'religion_language', phase: 'connected_worlds', startYear: 1501, endYear: 1722,
    summary: 'War, diplomacy, merchants, scholars, and artists connected rival imperial courts.', detail: 'Confessional projects hardened some boundaries while Persianate and Islamic forms continued to circulate.', evidenceLevel: 'strong', caution: 'Neither “gunpowder empire” nor Sunni–Shiʿi rivalry fully explains these states.', sourceRefs: ['mortimer-2017'], bidirectional: true,
  },
  {
    id: 'persianate-rivalry-east', title: 'Safavid–Mughal frontier and Persianate circulation', source: 'isfahan', target: 'agra', waypoints: [[62, 31], [70, 30]], kind: 'religion_language', phase: 'connected_worlds', startYear: 1526, endYear: 1707,
    summary: 'Court personnel, texts, art, diplomacy, and warfare crossed an often-contested frontier.', detail: 'Shared cultural repertoires did not create political unity; Mughal institutions were also deeply grounded in South Asian histories.', evidenceLevel: 'strong', caution: 'Persianate influence should not erase non-Persian languages, regions, or actors.', sourceRefs: ['mortimer-2017'], bidirectional: true,
  },
  {
    id: 'portuguese-sea-lanes', title: 'Fortified sea lanes and negotiated ports', source: 'lisbon', target: 'goa', waypoints: [[-15, 20], [18, -34], [45, -20]], kind: 'trade_exchange', phase: 'oceanic_industrial', startYear: 1498, endYear: 1650,
    summary: 'Portuguese power sought strategic choke points within older African and Asian commercial systems.', detail: 'Naval force, cartaz passes, fortresses, alliances, and private trade sustained a dispersed empire whose control was always partial.', evidenceLevel: 'strong', caution: 'This line marks imperial ambition and recurring traffic, not exclusive control of the route.', sourceRefs: ['elliott-2015'], bidirectional: true,
  },
  {
    id: 'atlantic-forced-movement', title: 'Enslaved people forced across the Atlantic', source: 'luanda', target: 'seville', waypoints: [[-10, 0], [-35, 5], [-50, 20], [-30, 35]], kind: 'coerced_movement', phase: 'oceanic_industrial', startYear: 1500, endYear: 1867,
    summary: 'Imperial commerce and plantation systems coerced millions across oceanic routes.', detail: 'European demand, colonial law, African warfare and political economies, and American plantation systems interacted in a vast human catastrophe with durable demographic and institutional effects.', evidenceLevel: 'strong', caution: 'The target stands for an Atlantic imperial system, not the principal destination of enslaved Africans.', sourceRefs: ['nunn-2008', 'elliott-2015'],
  },
  {
    id: 'silver-world-system', title: 'Andean silver joins Atlantic and Pacific markets', source: 'potosi', target: 'seville', waypoints: [[-75, -5], [-80, 15], [-55, 30], [-25, 35]], kind: 'extraction', phase: 'oceanic_industrial', startYear: 1545, endYear: 1800,
    summary: 'Coerced mining and fiscal systems turned Potosí silver into an intercontinental commodity.', detail: 'Silver financed imperial states and moved onward through European and Asian markets, making early globalization inseparable from local labor regimes.', evidenceLevel: 'strong', caution: 'A global commodity chain is not evidence of equal global integration.', sourceRefs: ['elliott-2015', 'cooley-2025'],
  },
  {
    id: 'company-india', title: 'Commercial privilege becomes territorial sovereignty', source: 'london', target: 'kolkata', waypoints: [[20, 35], [55, 18]], kind: 'administration', phase: 'oceanic_industrial', startYear: 1757, endYear: 1858,
    summary: 'A chartered company acquired revenue, armies, courts, and territory before Crown rule.', detail: 'The East India Company’s expansion depended on Indian financiers, soldiers, administrators, alliances, and fractured regional politics as well as British naval and fiscal power.', evidenceLevel: 'strong', caution: 'Neither trade nor technological superiority alone explains the company-state.', sourceRefs: ['marriott-2025', 'jackson-2013'],
  },
  {
    id: 'company-indonesia', title: 'Monopoly, conquest, and coerced production', source: 'london', target: 'batavia', waypoints: [[25, 30], [65, 5]], kind: 'extraction', phase: 'oceanic_industrial', startYear: 1602, endYear: 1949,
    summary: 'European corporate and colonial systems forced commodities through unequal global markets.', detail: 'The Dutch case shows how treaties, violence, local intermediaries, cultivation regimes, and metropolitan finance formed an imperial political economy.', evidenceLevel: 'strong', caution: 'London is used here as a comparative European finance node; Dutch command centered on Amsterdam and The Hague.', sourceRefs: ['burbank-cooper-2010'],
  },
  {
    id: 'world-war-rupture', title: 'World wars fracture empires and reorder power', source: 'london', target: 'new-york-un', waypoints: [[-35, 48]], kind: 'successor_legacy', phase: 'modern_systems', startYear: 1914, endYear: 1945,
    summary: 'Industrial war weakened European empires, mobilized colonial subjects, and produced new international institutions.', detail: 'The League and then UN translated competing projects—great-power management, national self-determination, imperial preservation, and anti-colonial sovereignty—into an unequal interstate order.', evidenceLevel: 'strong', caution: 'Decolonization was driven by colonized peoples and political movements, not granted automatically by war or the UN.', sourceRefs: ['un-charter', 'pahuja-2011'],
  },
  {
    id: 'decolonization-india', title: 'Anti-colonial sovereignty and partition', source: 'london', target: 'delhi-modern', waypoints: [[35, 45], [65, 35]], kind: 'successor_legacy', phase: 'modern_systems', startYear: 1947, endYear: 1950,
    summary: 'British withdrawal, mass politics, partition, and constitution-making formed new successor states.', detail: 'India and Pakistan inherited and transformed colonial institutions amid displacement and violence. National boundaries were political settlements, not the recovery of timeless nations.', evidenceLevel: 'strong', caution: 'The route should not center London: South Asian movements and decisions were constitutive, not peripheral.', sourceRefs: ['pahuja-2011', 'un-decolonization'],
  },
  {
    id: 'decolonization-africa', title: 'Independence states build continental coordination', source: 'new-york-un', target: 'addis-au', waypoints: [[-20, 25], [15, 15]], kind: 'successor_legacy', phase: 'modern_systems', startYear: 1960, endYear: 2002,
    summary: 'New African states used UN membership and continental institutions to defend sovereignty and support liberation.', detail: 'The OAU and AU emerged from Pan-African thought, anti-colonial struggle, state interests, and debates over borders and integration.', evidenceLevel: 'strong', caution: 'Keeping inherited borders reduced some interstate conflicts while preserving many colonial territorial problems.', sourceRefs: ['un-decolonization', 'au-history'], bidirectional: true,
  },
  {
    id: 'european-integration', title: 'Former imperial powers pool selected sovereignty', source: 'london', target: 'brussels-eu', kind: 'successor_legacy', phase: 'modern_systems', startYear: 1951, endYear: 2026,
    summary: 'Western European integration tied strategic industries and later widened into a treaty-based union.', detail: 'Reconstruction, Cold War alignment, fear of renewed continental war, economic interests, and decolonization all shaped the new regional system.', evidenceLevel: 'strong', caution: 'European integration did not replace colonial power everywhere or include the whole continent at once.', sourceRefs: ['eu-history', 'nations-states-empires-2014'], bidirectional: true,
  },
  {
    id: 'global-state-system', title: 'Sovereign states, unequal power, overlapping regional systems', source: 'new-york-un', target: 'beijing-modern', waypoints: [[-25, 50], [30, 55], [75, 50]], kind: 'successor_legacy', phase: 'modern_systems', startYear: 1945, endYear: 2026,
    summary: 'The modern world is organized through states and institutions whose forms emerged from imperial collapse, revolution, war, and decolonization.', detail: 'UN membership, borders, passports, citizenship, federal systems, security alliances, and regional unions overlap. Some preserve imperial infrastructures; others deliberately constrain or reverse them.', evidenceLevel: 'strong', caution: 'No modern country is the inevitable endpoint of an ancient empire, and sovereignty remains unevenly realized.', sourceRefs: ['un-charter', 'nations-states-empires-2014'], bidirectional: true,
  },
];

export const EMPIRE_ROUTE_MAP = new Map(EMPIRE_ROUTES.map((route) => [route.id, route]));

export const EMPIRE_CHAPTERS: EmpireChapter[] = [
  {
    id: 'akkad-first-experiment', title: 'Akkad: inventing a territorial claim', period: 'c. 2334–2100 BCE', phase: 'first_empires', cycleStage: 'formation',
    thesis: 'Akkadian rulers scaled older city-state institutions into a new claim of universal dynastic rule; its fragmentation shows why “first empire” is a model, not a permanent template.',
    question: 'Which mattered more to Akkad’s reach: conquest, loyal office-holders, resource flows, or royal claims—and what evidence could separate them?',
    nodeIds: ['akkad', 'northern-mesopotamia'], routeIds: ['akkadian-conquest', 'akkadian-fragmentation'], sourceRefs: ['radner-akkad-2020', 'cookson-2021', 'morris-scheidel-2009'], view: { longitude: 43, latitude: 34, zoom: 4.2 },
  },
  {
    id: 'assyria-persia', title: 'From deportation empire to satrapal empire', period: 'c. 911–330 BCE', phase: 'first_empires', cycleStage: 'consolidation',
    thesis: 'Neo-Assyrian and Achaemenid rulers used different mixtures of coercion, mobility, roads, provincial offices, local elites, and royal performance to hold large, diverse territories.',
    question: 'When is governing difference more durable than imposing uniformity—and who bears the cost of either strategy?',
    nodeIds: ['nineveh', 'persepolis', 'sardis'], routeIds: ['assyrian-deportation', 'royal-road'], sourceRefs: ['baker-assyria-2023', 'wiesehofer-2009', 'burbank-cooper-2010'], view: { longitude: 40, latitude: 34, zoom: 3.6 },
  },
  {
    id: 'hellenistic-successors', title: 'Alexander’s conquest, plural successor worlds', period: '334–145 BCE', phase: 'continental_empires', cycleStage: 'fragmentation',
    thesis: 'A rapid conquest destroyed one dynasty but produced several rival states whose cultures emerged from interaction, migration, inherited institutions, and local agency.',
    question: 'Does cultural spread require political unity, or can fragmentation intensify translation and exchange?',
    nodeIds: ['persepolis', 'alexandria', 'ai-khanoum'], routeIds: ['alexander-successors', 'hellenistic-interface'], sourceRefs: ['stephens-2008', 'wiesehofer-2009'], view: { longitude: 47, latitude: 34, zoom: 2.7 },
  },
  {
    id: 'maurya-han', title: 'Maurya and Han: governing continental scale', period: '322 BCE–220 CE', phase: 'continental_empires', cycleStage: 'consolidation',
    thesis: 'Separated imperial systems used inscriptions, officials, revenue, corridors, and frontier policies to coordinate diversity—without converging on one administrative formula.',
    question: 'How much of an empire is created at the capital, and how much at the provincial and frontier interfaces that adapt its demands?',
    nodeIds: ['pataliputra', 'ai-khanoum', 'changan', 'dunhuang'], routeIds: ['maurya-communication', 'han-frontier'], sourceRefs: ['thapar-2006', 'li-feng-2012'], view: { longitude: 86, latitude: 31, zoom: 2.6 },
  },
  {
    id: 'rome-transformed', title: 'Rome did not fall once', period: '27 BCE–800 CE', phase: 'continental_empires', cycleStage: 'fragmentation',
    thesis: 'Western imperial government fragmented while eastern Roman government continued and successor communities selectively preserved, rejected, and reinvented Roman institutions.',
    question: 'What changes when “fall” is treated as a bundle of transformations rather than a date?',
    nodeIds: ['rome', 'constantinople'], routeIds: ['rome-east-successor'], sourceRefs: ['watts-2021', 'burbank-cooper-2010'], view: { longitude: 20, latitude: 42, zoom: 3.5 },
  },
  {
    id: 'caliphate-worlds', title: 'Caliphates: conquest is not conversion', period: '632–1031 CE', phase: 'connected_worlds', cycleStage: 'consolidation',
    thesis: 'Early conquests reorganized rule across old imperial zones, while Arabicization, conversion, scholarship, and commerce followed distinct and regionally variable paths.',
    question: 'Which connections survived political fragmentation because scholars, merchants, pilgrims, and communities sustained them?',
    nodeIds: ['baghdad', 'cordoba', 'constantinople'], routeIds: ['caliphate-network'], sourceRefs: ['burbank-cooper-2010'], view: { longitude: 20, latitude: 34, zoom: 2.7 },
  },
  {
    id: 'mongol-successors', title: 'Mongol conquest and the mobility paradox', period: '1206–1405', phase: 'connected_worlds', cycleStage: 'fragmentation',
    thesis: 'Extreme violence and intensified Eurasian mobility were produced by the same imperial expansion, then reconfigured through successor khanates rather than one lasting unity.',
    question: 'How should exchange be analyzed when its infrastructure was built through coercion and war?',
    nodeIds: ['karakorum', 'samarkand', 'baghdad'], routeIds: ['mongol-conquest'], sourceRefs: ['allsen-mongol-2001'], view: { longitude: 75, latitude: 43, zoom: 3.1 },
  },
  {
    id: 'many-imperial-ecologies', title: 'West Africa and the Americas: different imperial ecologies', period: 'c. 1200–1572', phase: 'connected_worlds', cycleStage: 'consolidation',
    thesis: 'Mali–Songhai, the Mexica-led alliance, and Tawantinsuyu built power through distinct ecologies, institutions, and tributary relationships; none is a peripheral copy of Eurasia.',
    question: 'Which comparisons clarify imperial mechanisms, and which erase differences in environment, evidence, and political form?',
    nodeIds: ['timbuktu', 'tenochtitlan', 'cusco'], routeIds: ['mali-sahara', 'american-conquests'], sourceRefs: ['conrad-2010', 'covey-aland-2017', 'rostworowski-morris-1999'], view: { longitude: -45, latitude: 12, zoom: 1.45 },
  },
  {
    id: 'early-modern-rivals', title: 'Ottoman, Safavid, Mughal: connected rivals', period: '1453–1722', phase: 'connected_worlds', cycleStage: 'consolidation',
    thesis: 'Three major empires developed through rivalry, frontier bargaining, gunpowder warfare, fiscal institutions, and shared Persianate and Islamic cultural repertoires.',
    question: 'How can shared culture intensify competition rather than dissolve political boundaries?',
    nodeIds: ['constantinople', 'isfahan', 'agra'], routeIds: ['persianate-rivalry-west', 'persianate-rivalry-east'], sourceRefs: ['mortimer-2017'], view: { longitude: 52, latitude: 34, zoom: 3.0 },
  },
  {
    id: 'ibero-atlantic', title: 'Oceanic empires and coerced circulation', period: '1492–1825', phase: 'oceanic_industrial', cycleStage: 'expansion',
    thesis: 'Iberian empires connected oceans through forts, negotiated ports, conquest, mission, silver, ecological transfer, and forced labor—producing a patchwork, not one seamless world system.',
    question: 'Who appears as an agent, and who disappears, when global history is drawn only as routes of commodities?',
    nodeIds: ['lisbon', 'seville', 'luanda', 'goa', 'potosi', 'tenochtitlan', 'cusco'], routeIds: ['portuguese-sea-lanes', 'atlantic-forced-movement', 'silver-world-system'], sourceRefs: ['elliott-2015', 'cooley-2025', 'nunn-2008'], view: { longitude: -18, latitude: 6, zoom: 1.55 },
  },
  {
    id: 'company-industrial', title: 'Companies become states; industry widens the gap', period: '1600–1914', phase: 'oceanic_industrial', cycleStage: 'expansion',
    thesis: 'Corporate privilege, fiscal-military states, industrial power, law, local alliances, and coercive labor regimes created heterogeneous modern empires.',
    question: 'When does a trading company become a government, and why did local collaboration never eliminate coercion?',
    nodeIds: ['london', 'kolkata', 'batavia', 'paris'], routeIds: ['company-india', 'company-indonesia'], sourceRefs: ['swingen-2015', 'marriott-2025', 'jackson-2013', 'burbank-cooper-2010'], view: { longitude: 48, latitude: 22, zoom: 1.7 },
  },
  {
    id: 'world-war-rupture', title: 'World wars break some empires and harden others', period: '1914–1945', phase: 'modern_systems', cycleStage: 'fragmentation',
    thesis: 'Mass war, revolution, colonial mobilization, economic crisis, fascism, and anti-colonial politics shifted world power and produced a new international organization still structured by great-power hierarchy.',
    question: 'Did the interstate order replace empire, or translate parts of imperial hierarchy into new institutions?',
    nodeIds: ['london', 'paris', 'new-york-un'], routeIds: ['world-war-rupture'], sourceRefs: ['un-charter', 'pahuja-2011', 'nations-states-empires-2014'], view: { longitude: -25, latitude: 45, zoom: 2.1 },
  },
  {
    id: 'decolonization-states', title: 'Decolonization: sovereignty with inherited structures', period: '1945–1994', phase: 'modern_systems', cycleStage: 'afterlife',
    thesis: 'Anti-colonial movements made new states through struggle, negotiation, partition, federation, and constitution-making, often within inherited borders and infrastructures they then transformed.',
    question: 'How can a state reject empire while using its railways, law, bureaucracy, language, and territorial frame?',
    nodeIds: ['new-york-un', 'delhi-modern', 'addis-au'], routeIds: ['decolonization-india', 'decolonization-africa'], sourceRefs: ['un-decolonization', 'pahuja-2011', 'au-history'], view: { longitude: 22, latitude: 24, zoom: 1.65 },
  },
  {
    id: 'modern-systems', title: 'Modern systems: states, federations, unions, institutions', period: '1945–present', phase: 'modern_systems', cycleStage: 'afterlife',
    thesis: 'Today’s political map arose contingently from imperial breakup, surviving continental states, revolution, decolonization, federal bargains, and regional institutions—not from one march toward the nation-state.',
    question: 'Which imperial afterlives remain embedded in borders and institutions, and which modern systems were designed to constrain imperial behavior?',
    nodeIds: ['new-york-un', 'delhi-modern', 'addis-au', 'brussels-eu', 'beijing-modern'], routeIds: ['european-integration', 'global-state-system', 'decolonization-africa'], sourceRefs: ['un-charter', 'un-decolonization', 'eu-history', 'au-history', 'nations-states-empires-2014'], view: { longitude: 20, latitude: 28, zoom: 1.45 },
  },
];
