'use client';

import { AddPlaceModal } from '../AddPlace/AddPlaceModal/index.tsx';
import { Body, ChevronIcon } from '../ui/index.ts';
import './AiSuggestions.css';
import { SearchHereButton } from './SearchHereButton/index.tsx';
import { SuggestionsPanel } from './SuggestionsPanel/index.tsx';
import { useExploreAdd } from './useExploreAdd.ts';
import type { ExploreMap } from './useExploreMap.ts';

const PANEL_ID = 'explore-places-panel';
const ZOOM_IN_MESSAGE = 'Zoom in to explore places and get suggestions.';

interface AiSuggestionsProps {
  exploreMap: ExploreMap;
}

export const AiSuggestions = ({ exploreMap }: AiSuggestionsProps) => {
  const { panel, suggestions, explore, searchHere } = exploreMap;
  const { isOpen, open, close } = panel;
  const { categories, status, canSearch, search, retry } = suggestions;
  const add = useExploreAdd();

  const handleToggle = () => {
    if (isOpen) {
      close();
      return;
    }

    open();
  };

  return (
    <>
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
        {isOpen && !canSearch && (
          <div className="ai-suggestions__hint" id={PANEL_ID}>
            <Body text={ZOOM_IN_MESSAGE} size="sm" isMuted />
          </div>
        )}
        {isOpen && canSearch && (
          <SuggestionsPanel
            id={PANEL_ID}
            explore={explore}
            selectedPreviewId={exploreMap.selectedPreviewId}
            onSelectPreview={exploreMap.selectPreview}
            addedIds={add.addedIds}
            onAdd={add.pick}
            categories={categories}
            status={status}
            onSearch={search}
            onRetry={retry}
          />
        )}
      </section>
      {isOpen && canSearch && searchHere.hasMoved && (
        <SearchHereButton
          isLoading={searchHere.isLoading}
          onClick={searchHere.searchHere}
        />
      )}
      <AddPlaceModal
        key={add.suggestion?.googlePlaceId ?? 'closed'}
        suggestion={add.suggestion}
        dayOptions={add.dayOptions}
        defaultDay={add.defaultDay}
        isAlreadyAdded={add.isAlreadyAdded}
        isSaving={add.isSaving}
        hasError={add.hasError}
        onConfirm={add.handleConfirm}
        onClose={add.handleClose}
      />
    </>
  );
};
