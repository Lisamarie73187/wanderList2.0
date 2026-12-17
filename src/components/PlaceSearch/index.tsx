'use client';

import { useId, type SubmitEvent } from 'react';
import type { Coordinate } from '../../types/coordinate.ts';
import { SearchInput } from '../ui/index.ts';
import { SuggestionList } from './SuggestionList/index.tsx';
import { SEARCH_LABEL, SEARCH_PLACEHOLDER } from './constants.ts';
import './PlaceSearch.css';
import { usePlaceSearch, type PickHandler } from './usePlaceSearch.ts';

interface PlaceSearchProps {
  bias: Coordinate | null;
  onPick: PickHandler;
}

export const PlaceSearch = ({ bias, onPick }: PlaceSearchProps) => {
  const inputId = useId();
  const listId = useId();
  const search = usePlaceSearch(bias, onPick);
  const activeOptionId =
    search.activeIndex >= 0
      ? `${listId}-option-${search.activeIndex}`
      : undefined;
  const isExpanded = search.isOpen && search.status === 'ready';

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form className="place-search" role="search" onSubmit={handleSubmit}>
      <SearchInput
        id={inputId}
        label={SEARCH_LABEL}
        value={search.query}
        placeholder={SEARCH_PLACEHOLDER}
        listboxId={listId}
        isExpanded={isExpanded}
        activeOptionId={activeOptionId}
        onChange={search.handleChange}
        onKeyDown={search.handleKeyDown}
      />
      <SuggestionList
        id={listId}
        isOpen={search.isOpen}
        status={search.status}
        suggestions={search.suggestions}
        activeIndex={search.activeIndex}
        onPick={search.handlePick}
      />
    </form>
  );
};
