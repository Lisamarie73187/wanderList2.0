import { SecondaryButton } from '../../../ui/index.ts';
import { ExploreForm } from '../ExploreForm/index.tsx';
import './ExploreToolbar.css';

const BACK_LABEL = 'Back to categories';

type ToolbarPlacement = 'top' | 'bottom';

const TOOLBAR_PLACEMENT: Record<'true' | 'false', ToolbarPlacement> = {
  true: 'top',
  false: 'bottom',
};

interface ExploreToolbarProps {
  isExploring: boolean;
  draft: string;
  canSubmit: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onBack: () => void;
}

export const ExploreToolbar = ({
  isExploring,
  draft,
  canSubmit,
  onChange,
  onSubmit,
  onBack,
}: ExploreToolbarProps) => (
  <div
    className="explore-toolbar"
    data-placement={TOOLBAR_PLACEMENT[String(isExploring) as 'true' | 'false']}
  >
    <ExploreForm
      draft={draft}
      canSubmit={canSubmit}
      onChange={onChange}
      onSubmit={onSubmit}
    />
    {isExploring && (
      <SecondaryButton text={BACK_LABEL} size="sm" onClick={onBack} />
    )}
  </div>
);
