import type { ComponentType } from 'react';
import type { PlaceSuggestion } from '../../../types/placeSuggestion.ts';
import { Body, ErrorMessage } from '../../ui/index.ts';
import { EMPTY_MESSAGE, ERROR_MESSAGE, LOADING_MESSAGE } from '../constants.ts';
import type { SearchStatus } from '../types.ts';
import './SuggestionList.css';

interface SuggestionListProps {
  id: string;
  isOpen: boolean;
  status: SearchStatus;
  suggestions: PlaceSuggestion[];
  activeIndex: number;
  onPick: (suggestion: PlaceSuggestion) => void;
}

const MESSAGE_VIEWS: Record<
  Exclude<SearchStatus, 'idle' | 'ready'>,
  ComponentType
> = {
  loading: () => <Body text={LOADING_MESSAGE} isMuted />,
  empty: () => <Body text={EMPTY_MESSAGE} isMuted />,
  error: () => <ErrorMessage type="error" message={ERROR_MESSAGE} />,
};

export const SuggestionList = ({
  id,
  isOpen,
  status,
  suggestions,
  activeIndex,
  onPick,
}: SuggestionListProps) => {
  if (!isOpen || status === 'idle') {
    return null;
  }
  if (status !== 'ready') {
    const MessageView = MESSAGE_VIEWS[status];

    return (
      <div className="suggestion-list suggestion-list--message" role="status">
        <MessageView />
      </div>
    );
  }

  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-to-interactive-role
    <ul className="suggestion-list" id={id} role="listbox">
      {suggestions.map((suggestion, index) => (
        // oxlint-disable-next-line jsx-a11y/click-events-have-key-events
        <li
          key={suggestion.googlePlaceId}
          id={`${id}-option-${index}`}
          className="suggestion-list__option"
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-to-interactive-role
          role="option"
          aria-selected={index === activeIndex}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onPick(suggestion)}
        >
          <span className="suggestion-list__name">{suggestion.name}</span>
          <Body text={suggestion.address} isMuted isTruncated />
        </li>
      ))}
    </ul>
  );
};
