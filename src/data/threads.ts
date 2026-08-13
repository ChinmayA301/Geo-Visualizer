import { HistoricalThread } from '../types/threads';

export const THREADS: HistoricalThread[] = [
  // ─── TRADE ───────────────────────────────────────────────────
  {
    id: 'indus-mesopotamia-trade',
    title: 'Indus–Mesopotamia Maritime Trade',
    category: 'trade',
    source: 'lothal',
    target: 'hormuz',
    waypoints: [
      [66.0, 24.5],
      [58.5, 25.0],
    ],
    startYear: -2600,
    endYear: -1900,
    summary:
      'Maritime trade route connecting Indus Valley ports to Mesopotamia via the Persian Gulf.',
    longSummary:
      'The Indus Valley Civilization maintained a sophisticated maritime trade network with Mesopotamia (modern Iraq). Ships from ports like Lothal carried carnelian beads, shell artifacts, weights, and textiles westward through the Persian Gulf. Mesopotamian texts refer to a land called "Meluhha" — widely identified as the Indus region. This trade relationship, spanning roughly 700 years, represents one of the earliest documented long-distance maritime exchange systems in human history.',
    modernLegacy:
      'The standardized weights and measures developed for this trade may have influenced later commercial systems. Gujarat\'s continued role as a maritime trade hub echoes this ancient tradition.',
    importance: 3,
    bidirectional: true,
  },
  {
    id: 'silk-road-taxila',
    title: 'Silk Road — Central Asia to Taxila',
    category: 'trade',
    source: 'samarkand',
    target: 'taxila',
    waypoints: [
      [68.5, 37.0],
      [69.5, 35.5],
    ],
    startYear: -200,
    endYear: 1400,
    summary:
      'The southern branch of the Silk Road connecting Central Asia to the Indian subcontinent through the Khyber Pass.',
    longSummary:
      'The Silk Road\'s southern branch connected Samarkand and other Central Asian cities to the Indian subcontinent via the mountain passes of the Hindu Kush and Karakoram. Taxila served as the primary receiving point. Goods flowing south included silk, jade, horses, and lapis lazuli; northward went spices, cotton, gemstones, and ivory. Beyond trade goods, this route carried ideas — Greek philosophy, Buddhist art, Persian administrative systems, and Indian mathematics all traveled this corridor.',
    modernLegacy:
      'The Karakoram Highway (China-Pakistan) roughly follows this ancient route. The cultural fusion visible in Gandharan Buddhist art — Greek bodies with Indian spiritual expressions — is a direct product of this exchange.',
    importance: 3,
    bidirectional: true,
  },
  {
    id: 'spice-route-calicut-aden',
    title: 'Indian Ocean Spice Route',
    category: 'trade',
    source: 'calicut',
    target: 'aden',
    waypoints: [
      [72.0, 10.0],
      [55.0, 12.0],
    ],
    startYear: 800,
    endYear: 1800,
    summary:
      'Maritime spice trade connecting the Malabar Coast to Arabia, East Africa, and beyond.',
    longSummary:
      'The Malabar Coast of Kerala, centered on Calicut, was the world\'s primary source of black pepper, cardamom, and other spices for over a millennium. Arab, Persian, Chinese, and later European traders sailed monsoon-driven routes across the Indian Ocean. The Zamorin rulers of Calicut encouraged this cosmopolitan trade. When Vasco da Gama arrived in 1498, he disrupted but did not destroy this network — it adapted and persisted for centuries.',
    modernLegacy:
      'Kerala\'s cosmopolitan identity — its Christian, Muslim, Hindu, and Jewish communities — is a direct legacy of centuries of Indian Ocean trade. The word "calico" derives from Calicut.',
    importance: 3,
    bidirectional: true,
  },
  {
    id: 'surat-hormuz-trade',
    title: 'Surat–Persian Gulf Trade',
    category: 'trade',
    source: 'surat',
    target: 'hormuz',
    startYear: 1500,
    endYear: 1750,
    summary:
      'Major Mughal-era trade route connecting Gujarat\'s premier port to the Persian Gulf.',
    longSummary:
      'Surat rose to become the Mughal Empire\'s most important port in the 16th century. Its merchants traded textiles, indigo, and spices through Hormuz to Persian and Ottoman markets. The port\'s wealth attracted the British and Dutch East India Companies. At its peak, Surat handled more trade volume than any port in the Indian Ocean, and its merchants were among the richest in the world.',
    modernLegacy:
      'Surat\'s entrepreneurial culture persists — it remains a global center of diamond cutting and textile production. The Parsi community, which arrived from Persia, has profoundly shaped modern Indian industry.',
    importance: 2,
    bidirectional: true,
  },
  {
    id: 'pallava-southeast-asia',
    title: 'Pallava Maritime Expansion to Southeast Asia',
    category: 'trade',
    source: 'mamallapuram',
    target: 'malacca',
    waypoints: [
      [85.0, 8.0],
      [95.0, 5.0],
    ],
    startYear: 300,
    endYear: 900,
    summary:
      'Pallava-era maritime trade and cultural expansion from South India to Southeast Asia.',
    longSummary:
      'The Pallava dynasty of Kanchipuram used Mamallapuram as their primary port for Southeast Asian trade. Beyond goods, this route carried Hindu and Buddhist religious ideas, Sanskrit language, Indian art and architecture, and administrative systems to the Malay Peninsula, Java, Sumatra, and Cambodia. The Dravidian architectural style of Mamallapuram directly influenced temples at Angkor Wat, Borobudur, and Prambanan.',
    modernLegacy:
      'The Hindu temples of Angkor, the Buddhist Borobudur in Java, and the Sanskrit elements in Thai, Khmer, and Malay languages are all legacies of this cultural transmission.',
    importance: 3,
    bidirectional: false,
  },

  // ─── RELIGION ────────────────────────────────────────────────
  {
    id: 'buddhism-to-sri-lanka',
    title: 'Ashoka\'s Buddhist Mission to Sri Lanka',
    category: 'religion',
    source: 'pataliputra',
    target: 'anuradhapura',
    waypoints: [
      [82.0, 20.0],
      [80.5, 13.0],
    ],
    startYear: -250,
    endYear: -200,
    summary:
      'Ashoka sent his son Mahinda to bring Theravada Buddhism to Sri Lanka, where it took permanent root.',
    longSummary:
      'Around 250 BCE, Emperor Ashoka dispatched his son Mahinda and daughter Sanghamitta to the court of King Devanampiya Tissa in Anuradhapura. They brought not only Buddhist teachings but also a sapling from the original Bodhi Tree. This mission established Theravada Buddhism as Sri Lanka\'s dominant faith — a tradition that has continued unbroken for over 2,200 years, making it the longest-surviving Buddhist lineage in the world.',
    modernLegacy:
      'Sri Lanka remains the heartland of Theravada Buddhism. The Bodhi Tree sapling brought by Sanghamitta, the Sri Maha Bodhi, is the oldest verified human-planted tree in the world.',
    importance: 3,
    bidirectional: false,
  },
  {
    id: 'buddhism-gandhara-bamiyan',
    title: 'Buddhist Expansion Along the Silk Road',
    category: 'religion',
    source: 'taxila',
    target: 'bamiyan',
    startYear: -200,
    endYear: 600,
    summary:
      'Buddhism spread from Gandhara northward through the Hindu Kush to Central Asia via the Silk Road.',
    longSummary:
      'The Gandhara region around Taxila became a crucible of Buddhist art and theology. From here, Buddhist monks and merchants carried the faith along Silk Road routes through Bamiyan, where colossal Buddha statues were carved into sandstone cliffs. The Gandharan style — blending Greek, Persian, and Indian artistic traditions — created the first human representations of the Buddha. This artistic and philosophical tradition continued northward into Central Asia, China, Korea, and Japan.',
    modernLegacy:
      'The image of the Buddha that most of the world recognizes — seated, serene, with robed figure — originated in Gandharan workshops. This style traveled east to become the dominant Buddhist iconographic tradition.',
    importance: 3,
    bidirectional: false,
  },
  {
    id: 'buddhism-to-tibet',
    title: 'Indian Buddhism to Tibet',
    category: 'religion',
    source: 'vikramashila',
    target: 'lhasa',
    waypoints: [
      [87.5, 27.5],
      [89.0, 28.5],
    ],
    startYear: 700,
    endYear: 1200,
    summary:
      'Indian Buddhist scholars from Nalanda and Vikramashila carried Mahayana and Tantric Buddhism to Tibet.',
    longSummary:
      'The transmission of Buddhism from India to Tibet occurred in two major waves. The first, in the 7th-8th centuries, brought scholars like Padmasambhava and Shantaraksita. The second wave, in the 10th-11th centuries, was led by Atisha from Vikramashila. Tibetan translators worked systematically to render the entire Indian Buddhist canon — philosophy, logic, medicine, astronomy — into Tibetan. When many of these original Sanskrit texts were later destroyed during the Islamic conquests of Bihar, the Tibetan translations became the sole surviving record.',
    modernLegacy:
      'Tibetan Buddhism preserves Indian intellectual traditions that were lost in India itself. The Dalai Lama institution, Tibetan medicine, and Buddhist philosophy all trace directly to these Indian transmissions.',
    importance: 3,
    bidirectional: false,
  },
  {
    id: 'sufi-spread',
    title: 'Sufi Movement Across the Subcontinent',
    category: 'religion',
    source: 'multan',
    target: 'delhi',
    startYear: 1000,
    endYear: 1500,
    summary:
      'Sufi saints spread a mystical, inclusive Islam across the Indian subcontinent from early centers in Sindh and Multan.',
    longSummary:
      'Sufi orders entered the subcontinent through Sindh and Multan from the 10th century onward. The Chishti order, founded by Moinuddin Chishti in Ajmer, became the most influential, emphasizing music, poetry, and inclusivity. Sufi khanqahs (centers) served as nodes of cultural synthesis — adopting local music traditions, engaging with Hindu yogic practices, and creating a shared devotional culture. Saints like Nizamuddin Auliya in Delhi and Bulleh Shah in Punjab became beloved figures across religious lines.',
    modernLegacy:
      'Qawwali music, the tradition of shrine devotion (dargah culture), and the syncretic Sufi-Bhakti poetry of Kabir, Guru Nanak, and Bulleh Shah all emerge from this tradition and remain vibrant across South Asia.',
    importance: 3,
    bidirectional: false,
  },
  {
    id: 'buddha-first-sermon',
    title: 'The Buddha\'s First Sermon at Sarnath',
    category: 'religion',
    source: 'bodhgaya',
    target: 'varanasi',
    startYear: -528,
    endYear: -500,
    summary:
      'After attaining enlightenment at Bodh Gaya, the Buddha traveled to Sarnath near Varanasi to deliver his first sermon.',
    longSummary:
      'After his enlightenment under the Bodhi Tree, Siddhartha Gautama walked to the Deer Park at Sarnath near Varanasi, where he delivered the Dhammacakkappavattana Sutta — "Setting the Wheel of Dharma in Motion." This first sermon to his five former companions established the core Buddhist teachings: the Four Noble Truths and the Eightfold Path. From this moment, Buddhism began its spread as an organized religion.',
    modernLegacy:
      'The Ashoka Pillar at Sarnath with its four-lion capital became the national emblem of India. The Dharma Chakra (wheel) from the same pillar is at the center of India\'s national flag.',
    importance: 3,
    bidirectional: false,
  },

  // ─── POLITICAL ───────────────────────────────────────────────
  {
    id: 'mauryan-expansion',
    title: 'Mauryan Imperial Expansion',
    category: 'political',
    source: 'pataliputra',
    target: 'taxila',
    waypoints: [
      [80.0, 27.0],
      [75.0, 30.0],
    ],
    startYear: -322,
    endYear: -185,
    summary:
      'The Mauryan Empire expanded from Pataliputra to control nearly the entire subcontinent.',
    longSummary:
      'Chandragupta Maurya founded the empire in 322 BCE with the strategic guidance of Kautilya (Chanakya). At its zenith under Ashoka, the Mauryan Empire stretched from Afghanistan to Bengal, from the Himalayas to Karnataka — the largest empire in Indian history until the British. Ashoka\'s conversion to Buddhism after the Kalinga War transformed his governance philosophy. His edicts, carved on rocks and pillars across the subcontinent, represent the first recorded articulation of non-violence and religious tolerance as state policy.',
    modernLegacy:
      'Kautilya\'s "Arthashastra" remains studied in political science and international relations. Ashoka\'s symbols — the lion capital and dharma wheel — are India\'s national emblems.',
    importance: 3,
    bidirectional: false,
  },
  {
    id: 'ghaznavid-raids',
    title: 'Ghaznavid Campaigns into India',
    category: 'political',
    source: 'ghazni',
    target: 'delhi',
    waypoints: [
      [69.0, 34.0],
      [72.0, 31.0],
    ],
    startYear: 1001,
    endYear: 1030,
    summary:
      'Mahmud of Ghazni\'s 17 raids into India brought wealth westward and Persianate culture southward.',
    longSummary:
      'Between 1001 and 1027 CE, Mahmud of Ghazni conducted 17 military campaigns into the Indian subcontinent, raiding wealthy temple cities including Somnath, Mathura, and Kannauj. The immense wealth seized funded Ghazni\'s transformation into a major center of Persian-Islamic culture. Mahmud\'s court attracted scholars like al-Biruni, who wrote the first systematic study of Indian civilization, and Firdausi, author of the Shahnameh. These raids inaugurated a new era of Central Asian–Indian interaction.',
    modernLegacy:
      'Al-Biruni\'s "Kitab al-Hind" remains one of the most perceptive accounts of Indian civilization by an outsider. The Persianate literary and administrative tradition inaugurated by the Ghaznavids shaped the Delhi Sultanate and Mughal court culture.',
    importance: 2,
    bidirectional: false,
  },
  {
    id: 'mughal-founding',
    title: 'Babur\'s Founding of the Mughal Empire',
    category: 'political',
    source: 'kabul',
    target: 'delhi',
    startYear: 1526,
    endYear: 1530,
    summary:
      'Babur marched from Kabul to Delhi, defeating the Lodi Sultanate at Panipat and founding the Mughal dynasty.',
    longSummary:
      'Zahir ud-Din Muhammad Babur, a Timurid prince who had lost his ancestral domains in Central Asia, used Kabul as a base for his invasion of India. At the Battle of Panipat in 1526, his smaller but technologically superior force defeated Ibrahim Lodi\'s army, founding the Mughal Empire that would rule much of the subcontinent for over three centuries. The Mughals brought Persian artistic traditions, administrative innovations, and a cosmopolitan court culture that synthesized Central Asian, Persian, and Indian elements.',
    modernLegacy:
      'Mughal architecture (Taj Mahal, Red Fort), the Urdu language, Mughal miniature painting, and North Indian cuisine (biryani, kebabs) are all direct legacies of this dynasty.',
    importance: 3,
    bidirectional: false,
  },
  {
    id: 'vijayanagara-empire',
    title: 'Rise of the Vijayanagara Empire',
    category: 'political',
    source: 'hampi',
    target: 'kanchipuram',
    startYear: 1336,
    endYear: 1565,
    summary:
      'The Vijayanagara Empire united much of South India, serving as a bulwark of Hindu culture and Dravidian architecture.',
    longSummary:
      'Founded by Harihara and Bukka, the Vijayanagara Empire at Hampi became the last great Hindu kingdom of peninsular India. At its height under Krishnadevaraya (1509-1529), the empire controlled most of South India. Its capital at Hampi was described by visiting Portuguese and Persian travelers as larger and more prosperous than contemporary Lisbon or Rome. The empire patronized Dravidian temple architecture, Carnatic music, and Sanskrit and Telugu literature.',
    modernLegacy:
      'Carnatic music, Bharatanatyam dance, and the grand temple complexes of South India all flourished under Vijayanagara patronage and continue as living traditions.',
    importance: 2,
    bidirectional: false,
  },

  // ─── MIGRATION ───────────────────────────────────────────────
  {
    id: 'indo-aryan-migration',
    title: 'Indo-Aryan Migration into the Subcontinent',
    category: 'migration',
    source: 'samarkand',
    target: 'hastinapura',
    waypoints: [
      [66.0, 37.0],
      [69.0, 34.5],
      [72.0, 32.0],
    ],
    startYear: -1500,
    endYear: -1000,
    summary:
      'Indo-Aryan-speaking peoples migrated into the Indian subcontinent via Central Asia, bringing Vedic culture.',
    longSummary:
      'Between roughly 1500 and 1000 BCE, groups speaking Indo-Aryan languages migrated from Central Asian steppes into the subcontinent through the Hindu Kush passes. They brought with them Proto-Vedic Sanskrit, horse-drawn chariot technology, pastoral traditions, and the religious hymns that became the Rigveda. This migration was not a single invasion but a gradual process of cultural absorption, intermarriage, and synthesis with existing populations. The fusion of these incoming and indigenous cultures produced the complex Vedic civilization.',
    modernLegacy:
      'Sanskrit and its descendants (Hindi, Bengali, Marathi, Gujarati, etc.) are spoken by over a billion people today. The Vedic hymns composed during this period remain central to Hindu religious practice.',
    importance: 3,
    bidirectional: false,
  },
  {
    id: 'chola-southeast-asia',
    title: 'Chola Maritime Expansion',
    category: 'migration',
    source: 'kanchipuram',
    target: 'malacca',
    waypoints: [
      [82.0, 8.0],
      [92.0, 6.0],
    ],
    startYear: 1000,
    endYear: 1200,
    summary:
      'The Chola dynasty launched naval expeditions to Southeast Asia, establishing Tamil cultural influence across the region.',
    longSummary:
      'Under Rajendra Chola I, the Chola navy conducted unprecedented maritime expeditions across the Bay of Bengal. In 1025 CE, Rajendra launched a massive naval raid against the Srivijaya Empire in Sumatra and Malaya, the only recorded Indian naval invasion of Southeast Asia. These campaigns extended Tamil commercial and cultural networks throughout the region. Tamil merchant guilds established permanent trading communities in ports across Southeast Asia.',
    modernLegacy:
      'Tamil diaspora communities across Malaysia, Singapore, and Indonesia trace their cultural roots to Chola-era connections. Hindu temple traditions in Bali, Indonesia preserve ancient Tamil ritual practices.',
    importance: 2,
    bidirectional: false,
  },

  // ─── LANGUAGE ────────────────────────────────────────────────
  {
    id: 'sanskrit-spread',
    title: 'Spread of Sanskrit Literary Culture',
    category: 'language',
    source: 'varanasi',
    target: 'kanchipuram',
    startYear: -500,
    endYear: 500,
    summary:
      'Sanskrit spread as the language of learning, liturgy, and literature from the Gangetic plains across all of India.',
    longSummary:
      'Sanskrit evolved from a spoken Vedic language to a refined literary and scholarly lingua franca. The grammarian Panini (c. 500 BCE) codified its rules in the Ashtadhyayi, creating the world\'s first formal grammar. Sanskrit became the language of philosophy (Upanishads), epic poetry (Mahabharata, Ramayana), drama (Kalidasa), science (Aryabhatta), and political theory (Arthashastra). It spread not through conquest but through the prestige of its intellectual traditions, adopted by elites across the entire subcontinent.',
    modernLegacy:
      'Sanskrit\'s grammatical framework influenced modern linguistics. Its descendant languages (Hindi, Bengali, Marathi, etc.) are spoken by over 1 billion people. Its script system (Brahmi → Devanagari) is the ancestor of most South and Southeast Asian writing systems.',
    importance: 3,
    bidirectional: false,
  },
  {
    id: 'persian-influence',
    title: 'Persian Language Influence in India',
    category: 'language',
    source: 'ghazni',
    target: 'lahore',
    startYear: 1000,
    endYear: 1800,
    summary:
      'Persian became the language of administration, literature, and elite culture across the subcontinent.',
    longSummary:
      'From the Ghaznavid period through the Mughal Empire, Persian served as the lingua franca of administration, diplomacy, and high culture in the subcontinent. The Delhi Sultanate adopted Persian as the official court language. Mughal courts in Delhi, Agra, and Lahore produced masterpieces of Persian poetry and prose. The interaction of Persian with local Prakrit languages eventually gave birth to Urdu — literally "the language of the camp" — a new literary language that synthesized Persian and Hindi vocabularies with Khariboli grammar.',
    modernLegacy:
      'Urdu — spoken by ~230 million people as a first or second language — and its Persianized vocabulary in Hindi are direct products of this linguistic influence. Persian loanwords permeate everyday South Asian languages.',
    importance: 3,
    bidirectional: false,
  },

  // ─── ART & ARCHITECTURE ──────────────────────────────────────
  {
    id: 'gandhara-art',
    title: 'Gandhara Art Tradition',
    category: 'art_architecture',
    source: 'taxila',
    target: 'bamiyan',
    startYear: -100,
    endYear: 500,
    summary:
      'The Gandhara region produced a unique fusion of Greek and Indian artistic traditions that redefined Buddhist iconography.',
    longSummary:
      'Following Alexander\'s campaigns and the establishment of Greek kingdoms in the region, Gandharan workshops created a revolutionary artistic synthesis. Greek sculptural techniques — naturalistic anatomy, draped clothing, classical proportions — were applied to Buddhist subjects. For the first time, the Buddha was depicted in human form rather than through symbols. This Gandharan style, centered in Taxila and extending through the Bamiyan valley, became the template for Buddhist art across all of East Asia.',
    modernLegacy:
      'The seated Buddha image recognizable worldwide — serene expression, monk\'s robes, meditation posture — was first created by Gandharan artists 2,000 years ago.',
    importance: 3,
    bidirectional: false,
  },
  {
    id: 'mughal-architecture',
    title: 'Mughal Architectural Flourishing',
    category: 'art_architecture',
    source: 'agra',
    target: 'lahore',
    startYear: 1526,
    endYear: 1700,
    summary:
      'The Mughal emperors created a distinctive architectural style blending Persian, Central Asian, and Indian traditions.',
    longSummary:
      'Mughal architecture represents one of the finest architectural traditions in world history. Beginning with Babur\'s Persian-influenced garden tombs and reaching its apex under Shah Jahan with the Taj Mahal (1632-1653), the Mughals developed a distinctive vocabulary: symmetrical gardens, white marble inlaid with semi-precious stones (pietra dura), bulbous domes, and minarets. Each emperor added their own innovations — Akbar\'s syncretic red sandstone at Fatehpur Sikri, Jahangir\'s naturalistic garden designs, and Shah Jahan\'s white marble perfection.',
    modernLegacy:
      'Mughal architectural influence is visible in buildings across the world — from the Taj Mahal replicas to the dome and minaret vocabulary adopted in mosques worldwide. The Red Fort\'s design influenced colonial-era British architecture in India.',
    importance: 3,
    bidirectional: true,
  },
  {
    id: 'dravidian-temple-spread',
    title: 'Dravidian Temple Architecture Diffusion',
    category: 'art_architecture',
    source: 'kanchipuram',
    target: 'mamallapuram',
    startYear: 300,
    endYear: 1300,
    summary:
      'The Dravidian architectural tradition, originating in Tamil Nadu, spread across South India and to Southeast Asia.',
    longSummary:
      'The Pallava dynasty developed the rock-cut and structural temple forms at Kanchipuram and Mamallapuram. The Chola dynasty refined these into the towering gopuram (gateway tower) form. This architectural tradition — with its emphasis on temple-cities, sculptural abundance, and cosmic symbolism — became the dominant religious architecture of South India. Through maritime trade, Pallava and Chola craftsmen exported this tradition to Cambodia (Angkor), Indonesia (Prambanan), and Vietnam (Champa).',
    modernLegacy:
      'The grand temple complexes of Madurai, Thanjavur, and Srirangam continue as living centers of worship. The gopuram form remains the defining feature of South Indian temples worldwide — from Singapore to London.',
    importance: 2,
    bidirectional: false,
  },

  // ─── KNOWLEDGE & SCIENCE ─────────────────────────────────────
  {
    id: 'nalanda-knowledge-network',
    title: 'Nalanda\'s Knowledge Network',
    category: 'knowledge_science',
    source: 'nalanda',
    target: 'taxila',
    startYear: 400,
    endYear: 1100,
    summary:
      'Nalanda and Taxila formed the anchors of an intellectual network spanning the subcontinent and beyond.',
    longSummary:
      'Nalanda University, established around the 5th century CE, became the world\'s preeminent center of learning. Its curriculum encompassed Buddhist philosophy, logic (Nyaya), grammar, medicine (Ayurveda), astronomy, and mathematics. Students and scholars traveled from China (Xuanzang), Korea, Japan, Tibet, Central Asia, and Persia. At its peak, Nalanda housed 10,000 students and 2,000 teachers in a planned campus of monasteries, lecture halls, and libraries. Its intellectual traditions profoundly shaped Buddhist philosophy across East Asia.',
    modernLegacy:
      'Nalanda\'s model of the residential university — with organized faculties, libraries, and interdisciplinary study — prefigured the modern university by over a millennium. UNESCO designated it a World Heritage Site in 2016.',
    importance: 3,
    bidirectional: true,
  },
  {
    id: 'indian-math-to-persia',
    title: 'Indian Mathematics to the Islamic World',
    category: 'knowledge_science',
    source: 'ujjain',
    target: 'samarkand',
    waypoints: [
      [72.0, 28.0],
      [65.0, 33.0],
    ],
    startYear: 500,
    endYear: 1200,
    summary:
      'Indian mathematical innovations — including the decimal system and zero — traveled to the Islamic world and onward to Europe.',
    longSummary:
      'Indian mathematicians and astronomers, particularly Aryabhata (Pataliputra, 476 CE) and Brahmagupta (Ujjain, 628 CE), developed foundational mathematical concepts including the decimal place-value system, the concept of zero as a number, negative numbers, and early algebra. These innovations were transmitted to Baghdad\'s House of Wisdom through Arabic translations during the Abbasid Caliphate. Arab scholars like al-Khwarizmi adopted and extended Indian numerals, which then reached Europe as "Arabic numerals."',
    modernLegacy:
      'The numerals we use worldwide (0-9) are Indian in origin. The decimal system, zero, and the algebraic methods developed at Ujjain and Pataliputra underpin all modern mathematics, computing, and engineering.',
    importance: 3,
    bidirectional: false,
  },
  {
    id: 'persian-indian-science',
    title: 'Al-Biruni\'s Study of India',
    category: 'knowledge_science',
    source: 'ghazni',
    target: 'varanasi',
    waypoints: [
      [72.0, 32.0],
      [78.0, 28.0],
    ],
    startYear: 1017,
    endYear: 1030,
    summary:
      'Al-Biruni traveled across India to write one of the most comprehensive medieval studies of Indian science, philosophy, and culture.',
    longSummary:
      'Abu Rayhan al-Biruni, a polymath from Khwarezm (modern Uzbekistan) who worked at Mahmud of Ghazni\'s court, spent 13 years traveling across the Indian subcontinent. Learning Sanskrit, he wrote "Kitab al-Hind" (c. 1030 CE), a systematic study of Indian philosophy, mathematics, astronomy, geography, and social customs. Unlike other medieval intercultural accounts, al-Biruni approached Indian knowledge with scientific rigor and genuine intellectual curiosity, comparing Indian and Greek philosophical traditions.',
    modernLegacy:
      'Al-Biruni\'s work remains a primary source for understanding medieval Indian civilization. His comparative methodology prefigured modern anthropology and cross-cultural studies.',
    importance: 2,
    bidirectional: false,
  },

  // ─── MYTH, TEXT & RECEPTION RESEARCH ROUTE ────────────────────
  {
    id: 'deep-inheritance-east',
    title: 'Shared Inheritance — Eastern Branches',
    category: 'myth_literature',
    source: 'steppe-caucasus',
    target: 'vedic-punjab',
    waypoints: [[57.0, 43.0], [67.0, 37.0]],
    startYear: -2500,
    endYear: -1200,
    summary:
      'A model of language and population movement behind Indo-Iranian inheritance—not a route traced from a single scripture.',
    longSummary:
      'Greek and Sanskrit are branches of the Indo-European language family. Regular sound correspondences allow linguists to reconstruct parts of a proto-language; comparative poetics cautiously reconstructs some formulas and mythic structures. Ancient DNA and archaeology add evidence for population movements, but genes, languages, and stories do not travel as one indivisible package. This line therefore marks a scholarly model at continental scale, not an itinerary, ethnicity, or claim that later Hinduism arrived fully formed from outside South Asia.',
    modernLegacy:
      'The best conclusion is layered: inherited materials entered South Asia and were transformed amid older and continuing South Asian languages, practices, ecologies, and institutions.',
    importance: 3,
    bidirectional: false,
    evidenceLevel: 'moderate',
    mechanism: 'shared_inheritance',
    evidenceNote:
      'Language-family descent is strong; reconstructing specific myths and matching them to demographic movements is less certain.',
    counterpoint:
      'Population ancestry is not cultural essence. Similar stories can also arise through borrowing, convergence, or later recomposition.',
    sourceRefs: ['narasimhan-2019', 'lazaridis-2025', 'west-2007', 'watkins-1995'],
  },
  {
    id: 'deep-inheritance-west',
    title: 'Shared Inheritance — Greek Branch',
    category: 'myth_literature',
    source: 'steppe-caucasus',
    target: 'mycenae',
    waypoints: [[34.0, 44.0], [26.0, 41.0]],
    startYear: -2500,
    endYear: -1200,
    summary:
      'Greek inherited language and some poetic materials while continuously absorbing Aegean and Near Eastern traditions.',
    longSummary:
      'The Greek branch preserves Indo-European linguistic and poetic inheritance, but Greek mythology is not a fossil. Aegean continuities, Anatolian and Mesopotamian contact, local cult, performance, and centuries of oral composition all shaped the surviving corpus. The western and eastern lines should be read as two divergent branches from older interaction zones—not as a direct Hindu–Greek exchange.',
    modernLegacy:
      'Comparing mature pantheons deity-by-deity overstates continuity. The strongest cases combine cognate names, formulas, functions, and multiple related traditions.',
    importance: 3,
    bidirectional: false,
    evidenceLevel: 'moderate',
    mechanism: 'shared_inheritance',
    evidenceNote:
      'Greek–Sanskrit linguistic kinship is secure; the recoverable mythic inventory is partial and debated.',
    counterpoint:
      'Greek religion also has major pre-Greek Aegean and Near Eastern components that an Indo-European-only account obscures.',
    sourceRefs: ['west-2007', 'puhvel-1987', 'nagy-2020'],
  },
  {
    id: 'sky-dawn-twins-comparison',
    title: 'Sky, Dawn & Divine Twins',
    category: 'myth_literature',
    source: 'vedic-punjab',
    target: 'mycenae',
    waypoints: [[55.0, 39.0], [38.0, 40.0]],
    startYear: -1300,
    endYear: -700,
    summary:
      'Dyaus/Zeus, Uṣas/Eos, and Aśvins/Dioscuri form a comparative cluster best explained primarily through inheritance.',
    longSummary:
      'The names Vedic Dyaus and Greek Zeus reflect the reconstructed daylight-sky root *dyeu-. Uṣas and Eos are cognate dawn goddesses, and their poetic language retains related formulas such as a "daughter of the sky." The horse-associated rescuing twins—the Aśvins and Dioscuri—preserve a broader comparative complex. These are not proof that one finished pantheon copied the other; each tradition reassigned roles, kinship, ritual importance, and narrative detail.',
    modernLegacy:
      'The comparison demonstrates how a motif can remain recognizable while its theological importance changes radically in each descendant tradition.',
    importance: 3,
    bidirectional: true,
    evidenceLevel: 'strong',
    mechanism: 'shared_inheritance',
    evidenceNote:
      'Cognate divine names and formulaic language provide stronger evidence than visual resemblance or shared personality traits alone.',
    counterpoint:
      'Indra is not simply Zeus, and the Aśvins are not simply Castor and Pollux; one-to-one equivalence erases historical development.',
    sourceRefs: ['nagy-2020', 'frame-twins', 'west-2007', 'watkins-1995'],
  },
  {
    id: 'epic-catastrophe-mosaic',
    title: 'The Epic Catastrophe Mosaic',
    category: 'myth_literature',
    source: 'vedic-punjab',
    target: 'athens',
    waypoints: [[60.0, 34.0], [44.4, 33.3], [31.0, 36.0]],
    startYear: -900,
    endYear: -400,
    summary:
      'The Mahābhārata, Greek Epic Cycle, and Mesopotamian traditions share a catastrophe pattern with no single sufficient explanation.',
    longSummary:
      'A divine decision to relieve an overburdened earth through an epoch-ending war appears in Greek and Indian epic traditions, while Mesopotamian traditions frame related cosmic crises through flood, famine, and war. Recent scholarship argues for a mosaic: deep inherited story frameworks, areal diffusion, independent development, and later reassimilation. The route bends through Mesopotamia to make the model explicit—not because a recoverable manuscript followed this exact path.',
    modernLegacy:
      'The case is methodologically valuable precisely because it resists a winner-takes-all origin claim.',
    importance: 2,
    bidirectional: true,
    evidenceLevel: 'contested',
    mechanism: 'convergent_pattern',
    evidenceNote:
      'The parallel is substantial, but its chronology and mixture of inheritance, contact, and convergence remain debated.',
    counterpoint:
      'Selecting only similar episodes can manufacture a stronger parallel than the full narrative traditions support.',
    sourceRefs: ['kelly-2025', 'west-2007'],
  },
  {
    id: 'indo-greek-contact',
    title: 'Indo-Greek Contact Becomes Visible',
    category: 'myth_literature',
    source: 'ai-khanoum',
    target: 'vidisha',
    waypoints: [[71.0, 34.0], [72.79, 33.75]],
    startYear: -250,
    endYear: -50,
    summary:
      'Bilingual coins, inscriptions, kingdoms, diplomacy, and Buddhist texts replace inferred resemblance with documented contact.',
    longSummary:
      'After Alexander and the Seleucids, Greco-Bactrian and Indo-Greek rulers governed culturally mixed territories. Bilingual coinage addressed Greek- and Indian-language publics. Menander appears as Milinda in a Buddhist dialogue tradition. At Vidisha, the Heliodorus pillar records a Greek ambassador from Taxila dedicating a column to Vāsudeva. These sources establish contact and participation, but they do not prove every later Hindu–Greek resemblance arose in this period.',
    modernLegacy:
      'Material evidence shifts the question from "did cultures meet?" to "which institutions, forms, and practices changed, for whom, and at what scale?"',
    importance: 3,
    bidirectional: true,
    evidenceLevel: 'strong',
    mechanism: 'documented_contact',
    evidenceNote:
      'Coins, archaeology, and inscriptions securely demonstrate sustained interaction across the Hindu Kush and northwest South Asia.',
    counterpoint:
      'The Milindapañha is layered and literary; it should not be read as a verbatim transcript of Menander’s conversations.',
    sourceRefs: ['bopearachchi-2004', 'mairs-2016', 'harvey-2013'],
  },
  {
    id: 'gandhara-selection',
    title: 'Gandhara: Form Changes the Message',
    category: 'art_architecture',
    source: 'taxila',
    target: 'kizil',
    waypoints: [[67.83, 34.83], [73.0, 39.0]],
    startYear: 50,
    endYear: 650,
    summary:
      'Buddhist patrons and workshops selected Hellenistic, Roman, Iranian, Indian, and Central Asian forms to make new sacred images.',
    longSummary:
      'In Gandhara, classical drapery, bodies, narrative devices, and architectural forms were used to express Buddhist subjects. This was neither Greek art wearing an Indian label nor a passive import. Mathura developed a different anthropomorphic Buddha at roughly the same time. As Buddhist art moved through Bamiyan and Kizil, workshops again selected and recombined styles, pigments, costumes, and devotional needs.',
    modernLegacy:
      'The globally familiar robed Buddha owes much to these connected workshops, but no single region alone invented the entire image tradition.',
    importance: 3,
    bidirectional: false,
    evidenceLevel: 'strong',
    mechanism: 'local_adaptation',
    evidenceNote:
      'Objects, workshop styles, trade routes, and archaeological contexts make artistic hybridity directly observable.',
    counterpoint:
      'The older claim that Greeks simply "invented the Buddha image" understates simultaneous Mathuran innovation and Buddhist agency.',
    sourceRefs: ['met-gandhara', 'unesco-kizil', 'mairs-2016'],
  },
  {
    id: 'epics-to-southeast-asia',
    title: 'Epics Become Southeast Asian',
    category: 'myth_literature',
    source: 'kanchipuram',
    target: 'central-java',
    waypoints: [[90.0, 8.0], [103.87, 13.41]],
    startYear: 400,
    endYear: 1400,
    summary:
      'Sanskrit prestige, trade, courts, temples, and performance carried epic repertoires east, where they became local traditions.',
    longSummary:
      'The Ramayana and Mahabharata spread through maritime networks and a wider Sanskrit cosmopolis. Khmer, Javanese, Thai, Lao, Malay, and Balinese creators did not merely translate: they changed names, plots, characters, ethics, political meanings, and performance conventions. Angkorian reliefs and Javanese wayang are evidence of localization, not cultural duplication.',
    modernLegacy:
      'Many communities now treat these adaptations as integral national or regional heritage—a reminder that cultural belonging can be created through long use rather than exclusive origin.',
    importance: 3,
    bidirectional: true,
    evidenceLevel: 'strong',
    mechanism: 'local_adaptation',
    evidenceNote:
      'Inscriptions, manuscripts, temple programs, languages, and living performance traditions document long-term adaptation.',
    counterpoint:
      'The older label "Indianization" can hide Southeast Asian agency, selective adoption, and feedback into Indian Ocean networks.',
    sourceRefs: ['pollock-1996', 'unesco-epics'],
  },
  {
    id: 'panchatantra-westward',
    title: 'Panchatantra → Kalila wa Dimna → Europe',
    category: 'myth_literature',
    source: 'varanasi',
    target: 'toledo',
    waypoints: [[63.0, 29.0], [44.58, 33.09], [44.36, 33.32], [15.0, 38.0]],
    startYear: 550,
    endYear: 1300,
    summary:
      'Animal-statecraft tales moved through Middle Persian and Arabic into many European languages, changing at every translation.',
    longSummary:
      'A Sanskrit story complex commonly called the Panchatantra was translated into now-lost Middle Persian, then remade in Arabic by Ibn al-Muqaffaʿ as Kalila wa Dimna. Arabic, Persian, Hebrew, Latin, Castilian, and other versions reordered, added, illustrated, moralized, and politicized the material. The route is unusually well documented, yet no surviving modern version is a transparent copy of an "original."',
    modernLegacy:
      'The tradition helped shape global fable, advice literature, children’s publishing, and political allegory; influence is best traced story by story, not assigned wholesale to "Aesop" or "India."',
    importance: 3,
    bidirectional: true,
    evidenceLevel: 'strong',
    mechanism: 'translation',
    evidenceNote:
      'Named translations, manuscript families, and explicit prefaces allow a comparatively secure textual route.',
    counterpoint:
      'Individual fable motifs circulated orally and can have multiple sources; not every similar animal tale descends from the Panchatantra.',
    sourceRefs: ['buchthal-1941', 'gabbay-2024'],
  },
  {
    id: 'buddha-to-saint',
    title: 'A Buddha Biography Becomes Christian Saints’ Lives',
    category: 'myth_literature',
    source: 'bodhgaya',
    target: 'mount-athos',
    waypoints: [[64.0, 29.0], [44.36, 33.32], [41.7, 41.7]],
    startYear: 750,
    endYear: 1250,
    summary:
      'Elements of the Buddha’s life passed through Iranian, Arabic, Georgian, and Greek transformations into Barlaam and Josaphat.',
    longSummary:
      'A prince sheltered from suffering encounters sickness, age, and death, then chooses a religious path. Through Manichaean Middle Persian and Arabic recensions, the Buddhist-life narrative was Christianized in Georgian and Greek as Barlaam and Josaphat and spread widely in medieval Europe. Names themselves preserve a transformation of "bodhisattva." This is not a shared prehistoric myth but a chain of radical religious translation.',
    modernLegacy:
      'The story entered medieval Christian literature so successfully that its protagonists were treated as saints—a striking case of a tradition crossing doctrinal boundaries by changing identity.',
    importance: 2,
    bidirectional: false,
    evidenceLevel: 'strong',
    mechanism: 'translation',
    evidenceNote:
      'The narrative sequence, transformed names, and recoverable language chain make transmission much more likely than convergence.',
    counterpoint:
      'No single clean stemma explains every recension; Manichaean, Islamic, Georgian, and Christian authors each substantially rebuilt the tale.',
    sourceRefs: ['lang-barlaam'],
  },
  {
    id: 'hellenistic-astrology-india',
    title: 'Astrology as a Hybrid Knowledge System',
    category: 'knowledge_science',
    source: 'alexandria',
    target: 'ujjain',
    waypoints: [[44.0, 31.0], [63.0, 29.0]],
    startYear: -100,
    endYear: 650,
    summary:
      'Horoscopic astrology reached India through Hellenistic and West Asian networks and was reworked with Indian astral science.',
    longSummary:
      'The twelve-sign zodiac, planetary iconography, and horoscopic techniques provide evidence of Hellenistic transmission into Sanskrit jyotiṣa. Texts associated with the Yavanajātaka preserve the memory of "Yavana" knowledge, while Indian authors integrated imported techniques with nakṣatras, karma, medicine, ritual timing, and local cosmologies. The same wider network later carried Indian astronomy and calculation westward into Sasanian and Abbasid scholarship.',
    modernLegacy:
      'Modern "Western" and "Vedic" astrology are both historically composite. Present-day branding often draws boundaries that ancient practitioners crossed.',
    importance: 2,
    bidirectional: true,
    evidenceLevel: 'moderate',
    mechanism: 'documented_contact',
    evidenceNote:
      'Technical vocabulary and structures support transmission; dates and textual layers of the Yavanajātaka remain under revision.',
    counterpoint:
      'Astral observation long predates Hellenistic contact in India, and later Indian astrology cannot be reduced to a Greek import.',
    sourceRefs: ['pingree-1978', 'mak-2013'],
  },
  {
    id: 'upanishads-europe-america',
    title: 'Persian, Latin & Transatlantic Upanishads',
    category: 'myth_literature',
    source: 'delhi',
    target: 'concord',
    waypoints: [[2.35, 48.86], [11.33, 50.98], [-35.0, 47.0]],
    startYear: 1650,
    endYear: 1900,
    summary:
      'Dara Shikoh’s Persian Upanishads fed a Latin version read by Schopenhauer; Asian texts also entered American Transcendentalism.',
    longSummary:
      'Dara Shikoh sponsored a Persian Upanishad translation in the seventeenth century. Anquetil-Duperron rendered that Persian text into Latin as the Oupnek’hat, which became important to Schopenhauer. English and French translations of Indian texts also circulated among Emerson, Thoreau, and Transcendentalist networks. Each reader fitted the texts to local debates about self, nature, religion, and modernity.',
    modernLegacy:
      'These receptions influenced philosophy and literature but often universalized selective passages while detaching them from Sanskrit, commentary, ritual, caste, and colonial power.',
    importance: 3,
    bidirectional: false,
    evidenceLevel: 'strong',
    mechanism: 'translation',
    evidenceNote:
      'Translation histories, publication records, notebooks, and libraries document the route and reception.',
    counterpoint:
      'Influence did not erase European intellectual sources; Indian materials were incorporated into already developing Romantic and idealist projects.',
    sourceRefs: ['sep-schopenhauer'],
  },
  {
    id: 'greek-myth-modern-reception',
    title: 'Greek Myth Through Roman & Renaissance Filters',
    category: 'myth_literature',
    source: 'athens',
    target: 'global-media',
    waypoints: [[12.5, 41.9], [11.25, 43.77], [2.35, 48.86], [-8.0, 35.0]],
    startYear: -100,
    endYear: 2025,
    summary:
      'What modern audiences call "Greek myth" often reaches them through Roman poetry, Renaissance art, schools, archaeology, and mass media.',
    longSummary:
      'Greek stories were continually reframed by Roman authors such as Ovid and Virgil, medieval allegory, Renaissance courts and artists, neoclassical education, archaeology, nationalism, psychoanalysis, film, comics, and games. The modern canon privileges some ancient variants while forgetting ritual, local cult, and contradictory tellings. This route parallels—but does not equate with—the modern media remaking of Hindu epics.',
    modernLegacy:
      'A myth’s apparent timelessness is often the product of institutions that repeatedly select, standardize, teach, illustrate, and commercialize it.',
    importance: 3,
    bidirectional: false,
    evidenceLevel: 'strong',
    mechanism: 'modern_reception',
    evidenceNote:
      'The reception chain is extensively documented, though "impact" varies by language, class, institution, and medium.',
    counterpoint:
      'Modern retellings are new works, not degraded copies; canon formation also silences non-elite, local, and competing variants.',
    sourceRefs: ['west-2007', 'nagy-2020'],
  },
  {
    id: 'hindu-epic-broadcast',
    title: 'Epic Becomes Broadcast Public Culture',
    category: 'myth_literature',
    source: 'delhi',
    target: 'global-media',
    waypoints: [[63.0, 35.0], [25.0, 35.0]],
    startYear: 1987,
    endYear: 2025,
    summary:
      'Television, comics, cinema, diaspora, and digital platforms turn plural epic traditions into shared—and contested—mass culture.',
    longSummary:
      'Ramanand Sagar’s Ramayan (1987–1989) created an unprecedented synchronized television public in India while overlapping with the political rise of the Ram Janmabhoomi movement. Amar Chitra Katha, regional cinema, devotional media, diaspora performance, animation, streaming, games, and social platforms continue to standardize some images and multiply others. Media do not merely transmit myth; they change authority, scale, memory, and political use.',
    modernLegacy:
      'Today’s "traditional" visual language may be only decades old, even when it presents itself as direct antiquity. Digital media accelerate both plural reinterpretation and polarizing certainty.',
    importance: 3,
    bidirectional: true,
    evidenceLevel: 'strong',
    mechanism: 'modern_reception',
    evidenceNote:
      'Broadcast history and political chronology are clear; causal claims require care because media, organizations, institutions, and audiences interact.',
    counterpoint:
      'No television serial, political movement, or national canon exhausts the many Ramayanas and Mahabharatas in South Asia and beyond.',
    sourceRefs: ['rajagopal-2001', 'pollock-1993'],
  },
];

export const THREAD_MAP = new Map(THREADS.map(t => [t.id, t]));
