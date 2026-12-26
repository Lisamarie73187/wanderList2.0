'use client';

import { AddPlaceModal } from '../AddPlace/AddPlaceModal/index.tsx';
import { ChevronIcon } from '../ui/index.ts';
import './AiSuggestions.css';
import { SearchHereButton } from './SearchHereButton/index.tsx';
import { SuggestionsPanel } from './SuggestionsPanel/index.tsx';
import { useExploreAdd } from './useExploreAdd.ts';
import type { ExploreMap } from './useExploreMap.ts';

const PANEL_ID = 'explore-places-panel';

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
    search();
  };

  if (!canSearch) {
    return null;
  }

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
        {isOpen && (
          <SuggestionsPanel
            id={PANEL_ID}
            explore={explore}
            selectedPreviewId={exploreMap.selectedPreviewId}
            onSelectPreview={exploreMap.selectPreview}
            addedIds={add.addedIds}
            onAdd={add.pick}
            categories={categories}
            status={status}
            onRetry={retry}
          />
        )}
      </section>
      {isOpen && searchHere.hasMoved && (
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
