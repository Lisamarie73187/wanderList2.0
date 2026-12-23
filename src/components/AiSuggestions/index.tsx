'use client';

import { useDisclosure } from '../../hooks/useDisclosure.ts';
import type { MapArea } from '../../types/mapArea.ts';
import { ChevronIcon } from '../ui/index.ts';
import './AiSuggestions.css';
import { SuggestionsPanel } from './SuggestionsPanel/index.tsx';
import { useAiSuggestions } from './useAiSuggestions.ts';

const PANEL_ID = 'explore-places-panel';

interface AiSuggestionsProps {
  area: MapArea | null;
}

export const AiSuggestions = ({ area }: AiSuggestionsProps) => {
  const { isOpen, open, close } = useDisclosure();
  const { categories, status, canSearch, search, retry } =
    useAiSuggestions(area);

  const handleToggle = () => {
    if (isOpen) {
      close();
      return;
    }

    open();
    search();
  };

  if (!canSearch) {
    return null;
  }

  return (
    <section className="ai-suggestions">
      <h2 className="ai-suggestions__heading">
        <button
          type="button"
          className="ai-suggestions__toggle"
          aria-expanded={isOpen}
          aria-controls={PANEL_ID}
          onClick={handleToggle}
        >
          Explore places
          <ChevronIcon />
        </button>
      </h2>
      {isOpen && (
        <SuggestionsPanel
          id={PANEL_ID}
          categories={categories}
          status={status}
          onSearch={search}
          onRetry={retry}
        />
      )}
    </section>
  );
};
