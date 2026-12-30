import type { AiFailure } from '../../../../../../services/aiRequestError.ts';
import {
  ErrorMessage,
  SecondaryButton,
  type ErrorMessageProps,
} from '../../../../../ui/index.ts';
import { ERROR_LABEL, RETRY_TEXT } from '../constants.ts';
import './DayPlanError.css';

interface DayPlanErrorProps {
  failure: AiFailure;
  onRetry: () => void;
}

interface FailureView extends ErrorMessageProps {
  canRetry: boolean;
}

const FAILURE_VIEWS: Record<AiFailure, FailureView> = {
  allowance_spent: {
    type: 'warning',
    message: 'You’ve used today’s AI planning. Try again tomorrow.',
    canRetry: false,
  },
  rate_limited: {
    type: 'warning',
    message: 'Too many requests at once. Wait a minute and try again.',
    canRetry: true,
  },
  failed: {
    type: 'error',
    message: 'This day couldn’t be planned. Try again.',
    canRetry: true,
  },
};

export const DayPlanError = ({ failure, onRetry }: DayPlanErrorProps) => (
  <section className="day-plan-error" aria-label={ERROR_LABEL}>
    <ErrorMessage
      type={FAILURE_VIEWS[failure].type}
      message={FAILURE_VIEWS[failure].message}
    />
    {FAILURE_VIEWS[failure].canRetry && (
      <SecondaryButton text={RETRY_TEXT} size="sm" onClick={onRetry} />
    )}
  </section>
);
