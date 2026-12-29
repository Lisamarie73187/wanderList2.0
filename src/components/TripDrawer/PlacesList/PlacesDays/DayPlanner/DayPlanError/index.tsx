import type { AiFailure } from '../../../../../../services/aiRequestError.ts';
import {
  ErrorMessage,
  type ErrorMessageProps,
} from '../../../../../ui/index.ts';

interface DayPlanErrorProps {
  failure: AiFailure;
}

const FAILURE_MESSAGES: Record<AiFailure, ErrorMessageProps> = {
  allowance_spent: {
    type: 'warning',
    message: 'You’ve used today’s AI planning. Try again tomorrow.',
  },
  rate_limited: {
    type: 'warning',
    message: 'Too many requests at once. Wait a minute and try again.',
  },
  failed: {
    type: 'error',
    message: 'This day couldn’t be planned. Try again.',
  },
};

export const DayPlanError = ({ failure }: DayPlanErrorProps) => (
  <ErrorMessage
    type={FAILURE_MESSAGES[failure].type}
    message={FAILURE_MESSAGES[failure].message}
  />
);
