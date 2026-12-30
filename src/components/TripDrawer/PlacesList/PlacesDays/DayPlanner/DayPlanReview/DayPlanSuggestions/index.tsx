import type { SuggestionGroup } from '../../../../../../../types/dayPlan.ts';
import { Body } from '../../../../../../ui/index.ts';
import { SUGGESTIONS_TEXT, SUGGESTIONS_TITLE } from '../../constants.ts';
import { SuggestionCard } from './SuggestionCard/index.tsx';
import './DayPlanSuggestions.css';

interface DayPlanSuggestionsProps {
  groups: SuggestionGroup[];
  onToggle: (id: string) => void;
}

export const DayPlanSuggestions = ({
  groups,
  onToggle,
}: DayPlanSuggestionsProps) => {
  if (!groups.length) {
    return null;
  }

  return (
    <section className="day-plan-suggestions" aria-label={SUGGESTIONS_TITLE}>
      <h3 className="day-plan-suggestions__title">{SUGGESTIONS_TITLE}</h3>
      <Body text={SUGGESTIONS_TEXT} size="sm" isMuted />
      {groups.map((group) => (
        <section
          key={group.gap}
          className="day-plan-suggestions__gap"
          aria-label={group.gap}
        >
          <h4 className="day-plan-suggestions__gap-title">{group.gap}</h4>
          <ul className="day-plan-suggestions__places">
            {group.rows.map((row) => (
              <SuggestionCard key={row.id} row={row} onToggle={onToggle} />
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
};
