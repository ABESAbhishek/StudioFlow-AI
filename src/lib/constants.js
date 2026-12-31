export const CONTENT_FORMATS = ['Song', 'Short film', 'Music video', 'Podcast'];

export const GENRES = [
  'Indie',
  'Hip-hop',
  'Electronic',
  'Pop',
  'Alternative',
  'Cinematic',
  'Documentary',
  'Other',
];

export const MOODS = [
  'Dreamy',
  'Nostalgic',
  'Energetic',
  'Mysterious',
  'Emotional',
  'Dark',
  'Hopeful',
  'Playful',
];

export const PLATFORMS = ['YouTube', 'YouTube Shorts', 'Instagram'];

export const EXAMPLE_CONCEPTS = [
  {
    id: 'midnight-train',
    label: 'Indie Music Video',
    summary: '35mm film portrait of a late-night commuter',
    concept:
      'A lo-fi indie single and accompanying 35mm music video filmed entirely on the last metro train crossing the city at 2:14 AM. Two strangers share a pair of wired headphones without ever speaking, intercut with rain-streaked glass reflections and soft analog synth swells.',
    format: 'Music video',
    genre: 'Indie',
    mood: 'Nostalgic',
    platform: 'YouTube',
  },
  {
    id: 'quiet-architect',
    label: 'Short Documentary',
    summary: 'Tokyo luthiers building acoustic guitars by hand',
    concept:
      'A 12-minute short film following a third-generation luthier in a quiet Kyoto workshop as he spends forty days carving a single spruce-top acoustic guitar from reclaimed timber. Shot with natural window light, crisp wood-shaving foley, and minimal narration.',
    format: 'Short film',
    genre: 'Documentary',
    mood: 'Hopeful',
    platform: 'YouTube',
  },
  {
    id: 'velvet-signal',
    label: 'Electronic Single',
    summary: 'Analog club track built from shortwave radio loops',
    concept:
      'An atmospheric electronic release anchored by a rolling breakbeat, warm Juno-60 chords, and intercepted 1980s maritime weather broadcasts. Designed for midnight drives, dimly lit listening bars, and headphone rituals.',
    format: 'Song',
    genre: 'Electronic',
    mood: 'Mysterious',
    platform: 'YouTube Shorts',
  },
];

export const STORAGE_KEYS = {
  SAVED_IDEAS: 'studioflow.savedIdeas.v1',
  RECENT_IDEAS: 'studioflow.recentIdeas.v1',
};

export const MAX_CONCEPT_LENGTH = 2000;
export const MIN_CONCEPT_LENGTH = 12;
