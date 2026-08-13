export interface ResearchTrailStep {
  title: string;
  year: number;
  threadId: string;
  companionThreadId?: string;
  thesis: string;
  prompt: string;
  view: { longitude: number; latitude: number; zoom: number };
}

export const RESEARCH_TRAIL: ResearchTrailStep[] = [
  {
    title: 'Begin with divergence, not a direct arrow',
    year: -2200,
    threadId: 'deep-inheritance-east',
    companionThreadId: 'deep-inheritance-west',
    thesis:
      'Greek and Sanskrit traditions share deep linguistic ancestry, but each was rebuilt through different ecologies, neighbors, rituals, and institutions.',
    prompt: 'What is inherited together, and what begins changing immediately?',
    view: { longitude: 49, latitude: 39, zoom: 2.1 },
  },
  {
    title: 'Test the strongest comparative cluster',
    year: -1000,
    threadId: 'sky-dawn-twins-comparison',
    thesis:
      'Cognate names and poetic formulas make Sky, Dawn, and the Divine Twins stronger cases than loose deity-by-deity resemblance.',
    prompt: 'Does the comparison rest on language, structure, function—or appearance alone?',
    view: { longitude: 48, latitude: 36, zoom: 2.2 },
  },
  {
    title: 'Let multiple explanations coexist',
    year: -650,
    threadId: 'epic-catastrophe-mosaic',
    thesis:
      'The Greek–Indic–Mesopotamian catastrophe complex is best modeled as inheritance plus diffusion plus independent development.',
    prompt: 'Would the claim survive if the dissimilar episodes were included too?',
    view: { longitude: 47, latitude: 31, zoom: 2.25 },
  },
  {
    title: 'Move from resemblance to documented contact',
    year: -120,
    threadId: 'indo-greek-contact',
    thesis:
      'Bilingual coins, Indo-Greek rule, Menander traditions, and the Heliodorus pillar establish real participation without explaining every parallel.',
    prompt: 'Which people, institutions, and media can actually be named?',
    view: { longitude: 72, latitude: 29, zoom: 3.0 },
  },
  {
    title: 'Watch form hybridize across workshops',
    year: 400,
    threadId: 'gandhara-selection',
    thesis:
      'Gandharan and Silk Road art is cultural selection: Buddhist needs reorganized classical, Iranian, Indian, and Central Asian forms.',
    prompt: 'Who is adapting the borrowed form, and for which audience?',
    view: { longitude: 73, latitude: 36, zoom: 2.7 },
  },
  {
    title: 'Follow a technical system in both directions',
    year: 350,
    threadId: 'hellenistic-astrology-india',
    thesis:
      'Horoscopic astrology moved east through Hellenistic and West Asian networks, while Indian calculation later moved west through Persian and Arabic scholarship.',
    prompt: 'Is this an imported package, or a locally rebuilt toolkit?',
    view: { longitude: 49, latitude: 27, zoom: 2.4 },
  },
  {
    title: 'Replace “Indianization” with localization',
    year: 1000,
    threadId: 'epics-to-southeast-asia',
    thesis:
      'Southeast Asian courts and performers made the epics locally authoritative by changing them, not by preserving them untouched.',
    prompt: 'At what point does a traveling story become local heritage?',
    view: { longitude: 94, latitude: 7, zoom: 2.7 },
  },
  {
    title: 'Trace a text through named translations',
    year: 900,
    threadId: 'panchatantra-westward',
    thesis:
      'The Panchatantra route is unusually visible: Sanskrit story complex, Middle Persian bridge, Arabic Kalila wa Dimna, then many European rewritings.',
    prompt: 'What changed at each language boundary—genre, politics, audience, or moral?',
    view: { longitude: 39, latitude: 31, zoom: 1.8 },
  },
  {
    title: 'See translation cross a religious boundary',
    year: 1050,
    threadId: 'buddha-to-saint',
    thesis:
      'A Buddhist-life structure became a Christian saints’ narrative through Iranian, Arabic, Georgian, and Greek transformations.',
    prompt: 'How much can identity change while a narrative skeleton remains traceable?',
    view: { longitude: 50, latitude: 31, zoom: 2.0 },
  },
  {
    title: 'Map modern philosophy as mediated reception',
    year: 1815,
    threadId: 'upanishads-europe-america',
    thesis:
      'Persian, Latin, and European-language translations moved selected Indian ideas into German philosophy and American Transcendentalism.',
    prompt: 'What did translation make newly possible—and what context did it remove?',
    view: { longitude: -4, latitude: 42, zoom: 1.25 },
  },
  {
    title: 'End with media, not timeless survival',
    year: 2000,
    threadId: 'hindu-epic-broadcast',
    companionThreadId: 'greek-myth-modern-reception',
    thesis:
      'Television, museums, schools, comics, film, games, diaspora, and platforms manufacture the modern forms that now feel ancient and universal.',
    prompt: 'Which “tradition” was actually standardized by a recent medium?',
    view: { longitude: 15, latitude: 25, zoom: 1.2 },
  },
];
