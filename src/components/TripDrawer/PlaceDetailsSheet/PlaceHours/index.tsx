import { ChevronIcon, Icon } from '../../../ui/index.ts';
import './PlaceHours.css';
import { usePlaceHours } from './usePlaceHours.ts';

const ROW_CLASS = 'place-hours__row';
const ROW_TODAY_CLASS = 'place-hours__row place-hours__row--today';

interface PlaceHoursProps {
  hours: string;
  weekday: string;
}

export const PlaceHours = ({ hours, weekday }: PlaceHoursProps) => {
  const { rows, highlightedDay, summary } = usePlaceHours(hours, weekday);

  return (
    <details className="place-hours">
      <summary className="place-hours__summary">
        <Icon name="clock" />
        {summary}
        <span className="place-hours__chevron">
          <ChevronIcon />
        </span>
      </summary>
      <ul className="place-hours__list">
        {rows.map(({ day, times }) => (
          <li
            key={day}
            className={day === highlightedDay ? ROW_TODAY_CLASS : ROW_CLASS}
          >
            <span>{day}</span>
            <span>{times}</span>
          </li>
        ))}
      </ul>
      {rows.length === 0 && <p className="place-hours__raw">{hours}</p>}
    </details>
  );
};
