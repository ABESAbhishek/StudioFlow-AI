import { useState, useRef, useCallback, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import BookExperience from './components/BookExperience';
import Hero from './components/Hero';
import EditorialIntro from './components/EditorialIntro';
import StudioShowcase from './components/StudioShowcase';
import CreatorCategories from './components/CreatorCategories';
import InteractiveDemo from './components/InteractiveDemo';
import HowItWorks from './components/HowItWorks';
import CreativeWorkspace from './components/CreativeWorkspace';
import SavedIdeas from './components/SavedIdeas';
import ClosingShowcase from './components/ClosingShowcase';
import Footer from './components/Footer';
import Toast from './components/Toast';
import SignInModal from './components/SignInModal';
import { useSavedIdeas } from './hooks/useSavedIdeas';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useToast } from './hooks/useToast';
import { generateMarketingKit } from './lib/api';
import { MIN_CONCEPT_LENGTH, MAX_CONCEPT_LENGTH } from './lib/constants';
import {
  copyToClipboard,
  exportKitAsTxt,
  formatFullKitText,
} from './lib/formatters';

const INITIAL_FORM = {
  concept: '',
  format: 'Music video',
  genre: 'Indie',
  mood: 'Nostalgic',
  platform: 'YouTube',
};

const BOOK_PAGES = [
  { id: 'cover', label: 'Cover' },
  { id: 'about', label: 'Manifesto' },
  { id: 'idea-generator', label: 'Ideas' },
  { id: 'content-studio', label: 'Content' },
  { id: 'release-toolkit', label: 'Toolkit' },
  { id: 'product', label: 'Preview' },
  { id: 'how-it-works', label: 'Process' },
  { id: 'workspace', label: 'Studio' },
  { id: 'saved-ideas', label: 'Archive' },
  { id: 'closing', label: 'Contact' },
];

export default function App() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [validationErrors, setValidationErrors] = useState({});
  const [activeResult, setActiveResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [aiConfigured, setAiConfigured] = useState(false);
  const [studioUser, setStudioUser] = useLocalStorage('studioflow.user.v1', '');
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [pageDirection, setPageDirection] = useState(1);

  const abortControllerRef = useRef(null);
  const { toast, showToast, dismissToast } = useToast();
  const {
    savedIdeas,
    recentIdeas,
    saveIdea,
    deleteSavedIdea,
    addRecentIdea,
    isIdeaSaved,
  } = useSavedIdeas();

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.aiConfigured === 'boolean') {
          setAiConfigured(data.aiConfigured);
        }
      })
      .catch(() => {
        // Keep false when health endpoint is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollToId = useCallback((id) => {
    const pageIndex = BOOK_PAGES.findIndex((page) => page.id === id || (id === 'features' && page.id === 'idea-generator'));
    if (pageIndex >= 0) {
      setPageDirection(pageIndex >= activePageIndex ? 1 : -1);
      setActivePageIndex(pageIndex);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [activePageIndex]);

  const turnToPage = useCallback((pageIndex) => {
    const nextIndex = Math.max(0, Math.min(BOOK_PAGES.length - 1, pageIndex));
    setPageDirection(nextIndex >= activePageIndex ? 1 : -1);
    setActivePageIndex(nextIndex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePageIndex]);

  const handleFieldChange = useCallback((field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setValidationErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const handleApplyExample = useCallback(
    (example, shouldScroll = false) => {
      setForm({
        concept: example.concept,
        format: example.format,
        genre: example.genre,
        mood: example.mood,
        platform: example.platform,
      });
      setValidationErrors({});
      setError(null);
      if (shouldScroll) {
        scrollToId('workspace');
      }
      showToast(`Loaded "${example.label}" brief`, 'info');
    },
    [scrollToId, showToast]
  );

  const handleSendDemoToStudio = useCallback(
    (demoBrief) => {
      setForm((prev) => ({
        ...prev,
        concept: demoBrief.concept || prev.concept,
        genre: demoBrief.genre || prev.genre,
        mood: demoBrief.mood || prev.mood,
        platform: demoBrief.platform || prev.platform,
      }));
      setValidationErrors({});
      setError(null);
      scrollToId('workspace');
      showToast('Brief sent to live Gemini Studio', 'info');
    },
    [scrollToId, showToast]
  );

  const validateForm = useCallback((values) => {
    const errs = {};
    const trimmed = values.concept.trim();
    if (!trimmed) {
      errs.concept = 'Please enter a creative concept to get started.';
    } else if (trimmed.length < MIN_CONCEPT_LENGTH) {
      errs.concept = `Add a bit more detail (at least ${MIN_CONCEPT_LENGTH} characters).`;
    } else if (trimmed.length > MAX_CONCEPT_LENGTH) {
      errs.concept = `Keep your concept under ${MAX_CONCEPT_LENGTH} characters.`;
    }
    return errs;
  }, []);

  const runGeneration = useCallback(
    async (payload) => {
      const errs = validateForm(payload);
      if (Object.keys(errs).length > 0) {
        setValidationErrors(errs);
        showToast(Object.values(errs)[0], 'error');
        return;
      }

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setValidationErrors({});
      setError(null);
      setIsLoading(true);

      const cleanPayload = {
        concept: payload.concept.trim(),
        format: payload.format,
        genre: payload.genre,
        mood: payload.mood,
        platform: payload.platform,
      };

      try {
        const { kit, model } = await generateMarketingKit(cleanPayload, {
          signal: controller.signal,
        });

        const record = addRecentIdea({
          meta: { ...cleanPayload, model },
          kit,
        });

        setActiveResult(record);
        showToast('Release kit generated', 'success');
      } catch (err) {
        if (err?.name === 'AbortError') return;
        if (err?.fieldErrors) {
          setValidationErrors(err.fieldErrors);
        }
        setError({
          message: err?.message || 'Unable to generate your release kit right now.',
          code: err?.code || 'ERROR',
        });
        showToast('Generation failed — see details', 'error');
      } finally {
        if (abortControllerRef.current === controller) {
          setIsLoading(false);
        }
      }
    },
    [validateForm, addRecentIdea, showToast]
  );

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      runGeneration(form);
    },
    [form, runGeneration]
  );

  const handleRegenerate = useCallback(() => {
    const sourceMeta = activeResult?.meta || form;
    runGeneration(sourceMeta);
  }, [activeResult, form, runGeneration]);

  const handleSave = useCallback(() => {
    if (!activeResult) return;
    if (isIdeaSaved(activeResult.id)) {
      showToast('Already in your saved kits', 'info');
      return;
    }
    saveIdea(activeResult);
    showToast('Saved to your library', 'success');
  }, [activeResult, isIdeaSaved, saveIdea, showToast]);

  const handleDeleteIdea = useCallback(
    (id) => {
      deleteSavedIdea(id);
      showToast('Removed from saved kits', 'info');
    },
    [deleteSavedIdea, showToast]
  );

  const handleOpenIdea = useCallback(
    (idea) => {
      if (idea.meta) {
        setForm({
          concept: idea.meta.concept || '',
          format: idea.meta.format || INITIAL_FORM.format,
          genre: idea.meta.genre || INITIAL_FORM.genre,
          mood: idea.meta.mood || INITIAL_FORM.mood,
          platform: idea.meta.platform || INITIAL_FORM.platform,
        });
      }
      setError(null);
      setValidationErrors({});
      setActiveResult(idea);
      scrollToId('workspace');
      showToast('Reopened release kit', 'info');
    },
    [scrollToId, showToast]
  );

  const handleExportTxt = useCallback(() => {
    if (!activeResult) return;
    const filename = exportKitAsTxt(activeResult.kit, activeResult.meta);
    showToast(`Exported ${filename}`, 'success');
  }, [activeResult, showToast]);

  const handleCopyAll = useCallback(async () => {
    if (!activeResult) return false;
    const text = formatFullKitText(activeResult.kit, activeResult.meta);
    const ok = await copyToClipboard(text);
    if (ok) {
      showToast('Full release kit copied', 'success');
    } else {
      showToast('Unable to copy automatically', 'error');
    }
    return ok;
  }, [activeResult, showToast]);

  const handleSaveStudioUser = useCallback(
    (name) => {
      setStudioUser(name);
      showToast(name ? `Welcome to the studio, ${name}` : 'Cleared studio name', 'info');
    },
    [setStudioUser, showToast]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#e8dfce] text-[#1c1a1f]">
        <Navbar
          studioUser={studioUser}
          onOpenSignIn={() => setSignInOpen(true)}
          onLaunchStudio={() => scrollToId('workspace')}
          onNavigateSection={scrollToId}
        />

        <BookExperience
          pages={BOOK_PAGES.map((page) => ({ ...page, direction: pageDirection }))}
          activeIndex={activePageIndex}
          onNavigate={turnToPage}
        >
          {activePageIndex === 0 && (
            <Hero
              onStartCreating={() => scrollToId('workspace')}
              onExploreStudio={() => scrollToId('features')}
              onNavigateChapter={scrollToId}
            />
          )}
          {activePageIndex === 1 && <><EditorialIntro /><CreatorCategories /></>}
          {activePageIndex === 2 && <StudioShowcase chapterIndex={0} onLaunchStudio={() => scrollToId('workspace')} />}
          {activePageIndex === 3 && <StudioShowcase chapterIndex={1} onLaunchStudio={() => scrollToId('workspace')} />}
          {activePageIndex === 4 && <StudioShowcase chapterIndex={2} onLaunchStudio={() => scrollToId('workspace')} />}
          {activePageIndex === 5 && (
            <InteractiveDemo aiConfigured={aiConfigured} onSendToLiveStudio={handleSendDemoToStudio} />
          )}
          {activePageIndex === 6 && <HowItWorks />}
          {activePageIndex === 7 && (
            <CreativeWorkspace
              form={form}
              onChangeField={handleFieldChange}
              onApplyExample={(ex) => handleApplyExample(ex, false)}
              onSubmit={handleSubmit}
              validationErrors={validationErrors}
              activeResult={activeResult}
              isLoading={isLoading}
              error={error}
              isSaved={isIdeaSaved(activeResult?.id)}
              onRegenerate={handleRegenerate}
              onSave={handleSave}
              onExportTxt={handleExportTxt}
              onCopyAll={handleCopyAll}
              recentIdeas={recentIdeas}
              onOpenIdea={handleOpenIdea}
              onNotify={showToast}
            />
          )}
          {activePageIndex === 8 && (
            <SavedIdeas
              savedIdeas={savedIdeas}
              activeId={activeResult?.id}
              onOpenIdea={handleOpenIdea}
              onDeleteIdea={handleDeleteIdea}
              onNotify={showToast}
            />
          )}
          {activePageIndex === 9 && (
            <>
              <ClosingShowcase onLaunchStudio={() => scrollToId('workspace')} />
              <Footer onNavigateSection={scrollToId} onLaunchStudio={() => scrollToId('workspace')} />
            </>
          )}
        </BookExperience>

        <SignInModal
          isOpen={signInOpen}
          onClose={() => setSignInOpen(false)}
          studioUser={studioUser}
          onSaveStudioUser={handleSaveStudioUser}
          onLaunchStudio={() => scrollToId('workspace')}
        />

        <Toast toast={toast} onDismiss={dismissToast} />
      </div>
    </MotionConfig>
  );
}
