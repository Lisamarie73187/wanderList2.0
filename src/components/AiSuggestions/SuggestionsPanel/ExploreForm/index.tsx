import { useId, type SubmitEvent } from 'react';
import { IconButton, Input } from '../../../ui/index.ts';
import { MAX_QUERY_LENGTH } from '../../../../utils/parseExploreRequest.ts';
import {
  SEARCH_BUTTON_LABEL,
  SEARCH_LABEL,
  SEARCH_PLACEHOLDER,
} from './constants.ts';
import './ExploreForm.css';

interface ExploreFormProps {
  draft: string;
  canSubmit: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

export const ExploreForm = ({
  draft,
  canSubmit,
  onChange,
  onSubmit,
}: ExploreFormProps) => {
  const inputId = useId();

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form className="explore-form" role="search" onSubmit={handleSubmit}>
      <Input
        id={inputId}
        label={SEARCH_LABEL}
        type="text"
        size="sm"
        value={draft}
        placeholder={SEARCH_PLACEHOLDER}
        isLabelHidden
        maxLength={MAX_QUERY_LENGTH}
        onChange={onChange}
      />
      <IconButton
        label={SEARCH_BUTTON_LABEL}
        icon="search"
        onClick={onSubmit}
        disabled={!canSubmit}
        fit="fill"
      />
    </form>
  );
};
