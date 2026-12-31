import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowUpRight, Info, Loader2 } from 'lucide-react';
import { GENRES, MOODS, PLATFORMS } from '../lib/constants';

const DEMO_PRESETS = {
  Indie: {
    titles: [
      'After the Last Train Leaves — Official 35mm Music Video',
      '2:14 AM on the Empty Line (Indie Session)',
      'We Filmed an Entire Single on the Final Metro Crossing',
      'Where Quiet Cities Go After Midnight — Short Visual',
      'Analog Tape & Window Rain: The Making of “Late Crossing”',
    ],
    description:
      'Recorded live to tape and captured on a single midnight transit line.\n\nTwo commuters share wired headphones while warm sodium reflections dissolve across rain-streaked glass. Every ambient chime and brake hiss was woven directly into the arrangement.\n\nListen / Watch:\nFull visual premiere and lossless audio available below.\n\nIf this found you at the right hour, leave a note about the city you’re listening from.',
    hashtags: [
      '#IndieMusic',
      '#MusicVideo',
      '#35mmFilm',
      '#AnalogSynth',
      '#LateNightDrive',
      '#IndependentArtist',
      '#VisualAlbum',
      '#LoFiIndie',
      '#Filmmaking',
      '#MidnightMood',
      '#NewMusic',
      '#CreativeStudio',
    ],
    thumbnail: ['2:14 AM.', 'LAST TRAIN', 'NO WORDS'],
    creative_note:
      'Open on four seconds of untouched metro ambience before the first chord enters. Keep the typography whisper-thin on the cover frame and let warm tungsten light anchor the palette during release week.',
  },
  Electronic: {
    titles: [
      'Shortwave Signals & Juno-60: A Midnight Club Cut',
      'Intercepted 1980s Weather Radio Turned Into a Breakbeat',
      'Velvet Signal — Full Visualizer (Spatial Mix)',
      'Built for Dimly Lit Listening Bars & Late Highway Miles',
      'Inside the Hardware Session Behind “Velvet Signal”',
    ],
    description:
      'A rolling nocturnal breakbeat shaped from archived shortwave transmissions and warm analog polyphony.\n\nMixed with wide headphone separation so static grain, sub weight, and distant beacon tones breathe cleanly from start to finish.\n\nStream / Download:\nStems and high-resolution master available below.\n\nSubscribe for upcoming hardware sessions and visualizers.',
    hashtags: [
      '#ElectronicMusic',
      '#AnalogSynth',
      '#Breakbeat',
      '#Juno60',
      '#SoundDesign',
      '#MusicProducer',
      '#MidnightMix',
      '#ListeningBar',
      '#ClubCulture',
      '#AudioVisual',
      '#HardwareJam',
      '#NewRelease',
    ],
    thumbnail: ['SIGNAL FOUND', '1984 TAPE', 'PURE SUB'],
    creative_note:
      'Frame the teaser around a single overhead shot of patch cables and glowing level meters. Release a 20-second vertical cut highlighting the radio sample transition 48 hours ahead of launch.',
  },
  Documentary: {
    titles: [
      'Forty Days to Carve One Guitar — Kyoto Workshop Portrait',
      'Inside a Third-Generation Luthier’s Quiet Craft',
      'Reclaimed Spruce, Hand Planes & Natural Light (Short Film)',
      'Why This Builder Still Works Without Power Tools',
      'The Sound of Wood Shavings: A Short Documentary',
    ],
    description:
      'Shot with natural window light over six quiet weeks in a wooden workshop.\n\nFollow the patient transformation of reclaimed spruce timber into a resonant acoustic instrument, guided almost entirely by foley, grain, and unhurried hands.\n\nCredits:\nDirected, filmed, and edited as an independent short documentary.\n\nShare this with someone who respects slow craft.',
    hashtags: [
      '#ShortDocumentary',
      '#Craftsmanship',
      '#AcousticGuitar',
      '#Luthier',
      '#IndieFilm',
      '#Cinematography',
      '#SoundDesign',
      '#SlowCinema',
      '#Filmmakers',
      '#VisualStorytelling',
      '#DocShort',
      '#CreativeProcess',
    ],
    thumbnail: ['40 DAYS', 'BY HAND', 'STILL QUIET'],
    creative_note:
      'Lead with rhythmic wood-planing foley before any music cue appears. Let your thumbnail showcase a tight macro of curled spruce shavings against deep shadow to stop scrolling viewers instantly.',
  },
};

function buildDemoOutput({ concept, genre, mood, platform }) {
  const base =
    DEMO_PRESETS[genre] ||
    (genre === 'Cinematic' ? DEMO_PRESETS.Documentary : genre === 'Hip-hop' ? DEMO_PRESETS.Electronic : DEMO_PRESETS.Indie);

  const trimmed = concept.trim();
  const shortLine = trimmed
    ? trimmed.length > 92
      ? `${trimmed.slice(0, 92).trim()}...`
      : trimmed
    : 'An original release crafted for discerning listeners and viewers.';

  return {
    titles: base.titles.map((t, idx) => (idx === 0 ? `${t.split(' — ')[0]} (${mood} · ${platform})` : t)),
    description: `${shortLine}\n\n${base.description}`,
    hashtags: [...base.hashtags.slice(0, 10), `#${genre.replace(/[^a-zA-Z0-9]/g, '')}`, `#${mood.replace(/[^a-zA-Z0-9]/g, '')}`],
    thumbnail: base.thumbnail,
    creative_note: `[${mood} · ${platform}] ${base.creative_note}`,
  };
}

export default function InteractiveDemo({ aiConfigured, onSendToLiveStudio }) {
  const [concept, setConcept] = useState(
    'A lo-fi indie music video filmed entirely on the last metro train crossing the city at 2:14 AM.'
  );
  const [genre, setGenre] = useState('Indie');
  const [mood, setMood] = useState('Nostalgic');
  const [platform, setPlatform] = useState('YouTube');
  const [activeTab, setActiveTab] = useState('titles');
  const [isSimulating, setIsSimulating] = useState(false);
  const [output, setOutput] = useState(() =>
    buildDemoOutput({
      concept: 'A lo-fi indie music video filmed entirely on the last metro train crossing the city at 2:14 AM.',
      genre: 'Indie',
      mood: 'Nostalgic',
      platform: 'YouTube',
    })
  );

  const handlePreviewGenerate = (e) => {
    e.preventDefault();
    setIsSimulating(true);
    setTimeout(() => {
      setOutput(buildDemoOutput({ concept, genre, mood, platform }));
      setIsSimulating(false);
    }, 400);
  };

  return (
    <section
      id="product"
      className="scroll-mt-16 bg-[#ebe3d2] px-3 py-8 sm:px-5 sm:py-12 lg:px-8"
    >
      <div className="book-spread relative mx-auto max-w-[1380px] overflow-hidden rounded-[16px] border border-[#2b241d]/18 px-5 py-10 sm:px-9 sm:py-14 lg:px-14 lg:py-16">
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#766c5c]">
              Interactive Product Preview
            </p>
            <h2 className="mt-2 font-display text-[2.3rem] font-bold tracking-[-0.045em] text-[#1c1a1f]/90 sm:text-[2.95rem]">
              See how the studio <em className="italic">thinks</em>
            </h2>
          </div>

          <div className="paper-pill inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-[11.5px] font-medium text-[#524c40]">
            <Info className="h-3.5 w-3.5 text-[#c96f4e]" />
            <span>
              <strong className="font-bold text-[#1c1a1f]">Demonstration content</strong>
              {aiConfigured
                ? ' · Live AI provider ready below'
                : ' · Add a Gemini or free OpenRouter key for live generation'}
            </span>
          </div>
        </div>

        {/* Archival Press Sheet Preview */}
        <div className="overflow-hidden border border-[#1c1a1f] bg-[#fffdf8]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1c1a1f] bg-[#f3e6d4]/70 px-5 py-2.5">
            <span className="font-typed text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#1c1a1f]">
              studioflow / specimen-sheet
            </span>
            <span className="border border-[#1c1a1f]/40 bg-[#f7f0e0] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#1c1a1f]">
              Demo Preview
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT: Typed Notepad Controls */}
            <form
              onSubmit={handlePreviewGenerate}
              className="space-y-5 border-b border-[#1c1a1f] p-5 sm:p-7 lg:col-span-5 lg:border-b-0 lg:border-r"
            >
              <div>
                <label
                  htmlFor="demo-concept"
                  className="mb-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-[#524c40]"
                >
                  Creative Concept
                </label>
                <textarea
                  id="demo-concept"
                  rows={3}
                  value={concept}
                  onChange={(e) => setConcept(e.target.value)}
                  className="lined-paper font-typed w-full resize-none border-none bg-transparent px-1 py-0 text-[13.5px] font-bold text-[#1c1a1f] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-[#2b241d]/18 pt-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {[
                  { id: 'demo-genre', label: 'Genre', value: genre, set: setGenre, items: GENRES },
                  { id: 'demo-mood', label: 'Mood', value: mood, set: setMood, items: MOODS },
                  { id: 'demo-platform', label: 'Platform', value: platform, set: setPlatform, items: PLATFORMS },
                ].map((sel) => (
                  <div key={sel.id}>
                    <label
                      htmlFor={sel.id}
                      className="mb-1.5 block text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#68625c]"
                    >
                      {sel.label}
                    </label>
                    <select
                      id={sel.id}
                      value={sel.value}
                      onChange={(e) => sel.set(e.target.value)}
                      className="font-typed w-full border border-[#2b241d]/28 bg-[#f7f0e0] px-2.5 py-2 text-[12.5px] font-bold text-[#1c1a1f] focus:border-[#1c1a1f] focus:outline-none"
                    >
                      {sel.items.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                <button
                  type="submit"
                  disabled={isSimulating}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#1c1a1f] px-4 py-3 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#fffdf8] transition-colors hover:bg-[#3a3531] disabled:opacity-75"
                >
                  {isSimulating ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  Preview Sample
                </button>
                <button
                  type="button"
                  onClick={() => onSendToLiveStudio({ concept, genre, mood, platform })}
                  className="inline-flex items-center justify-center gap-1.5 border border-[#1c1a1f] bg-[#f7f0e0] px-4 py-3 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#1c1a1f] transition-colors hover:bg-[#f3e6d4]"
                >
                  Use Live AI
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>

            {/* RIGHT: Sample Output */}
            <div className="p-5 sm:p-7 lg:col-span-7">
              <div className="mb-4 flex gap-5 overflow-x-auto border-b border-[#2b241d]/20">
                {['titles', 'description', 'hashtags', 'thumbnail'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`relative shrink-0 pb-2.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                      activeTab === tab ? 'text-[#1c1a1f]' : 'text-[#766c5c] hover:text-[#1c1a1f]'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <motion.span
                        layoutId="demoPreviewUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#c96f4e]"
                      />
                    )}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeTab}-${genre}-${mood}-${platform}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="min-h-[190px]"
                >
                  {activeTab === 'titles' && (
                    <ul className="divide-y divide-[#2b241d]/14 border-y border-[#2b241d]/14">
                      {output.titles.map((title, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3.5 py-3 text-[13.5px] font-medium text-[#1c1a1f]"
                        >
                          <span className="font-typed text-[11px] font-bold text-[#c96f4e]">
                            0{i + 1}
                          </span>
                          <span>{title}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {activeTab === 'description' && (
                    <div className="paper-well whitespace-pre-line rounded-[8px] p-4 text-[13.5px] leading-[1.68] text-[#1c1a1f]">
                      {output.description}
                    </div>
                  )}

                  {activeTab === 'hashtags' && (
                    <div className="flex flex-wrap gap-2">
                      {output.hashtags.map((tag, i) => (
                        <span
                          key={i}
                          className="paper-pill rounded-full px-3 py-1.5 text-[12.5px] font-medium text-[#1c1a1f]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {activeTab === 'thumbnail' && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {output.thumbnail.map((t, i) => (
                        <div
                          key={i}
                          className={`flex aspect-[16/10] items-end p-4 font-display text-[1.15rem] font-bold italic tracking-[-0.03em] ${
                            i === 0
                              ? 'bg-[#1c1a1f] text-[#fffdf8]'
                              : i === 1
                                ? 'border border-[#1c1a1f]/30 bg-[#f3e6d4] text-[#1c1a1f]'
                                : 'bg-[#c96f4e] text-[#fffdf8]'
                          }`}
                        >
                          {t}
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <p className="mt-4 border-t border-[#2b241d]/18 pt-3.5 text-[12.5px] leading-[1.55] text-[#68625c]">
                <strong className="font-bold text-[#1c1a1f]">Direction note:</strong>{' '}
                {output.creative_note}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between border-t border-[#2b241d]/14 pt-4 text-[11px] font-medium tracking-[0.08em] text-[#68625c]">
          <span>07</span>
          <span className="font-typed hidden uppercase tracking-[0.12em] sm:inline">Studio specimen</span>
          <span>08</span>
        </div>
      </div>
    </section>
  );
}
