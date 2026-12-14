import './ErrorMessage.css';

type MessageType = 'warning' | 'error';

export interface ErrorMessageProps {
  type: MessageType;
  message: string;
}

const LABELS: Record<MessageType, string> = {
  warning: 'Warning',
  error: 'Error',
};

const ROLES: Record<MessageType, 'alert' | 'status'> = {
  warning: 'status',
  error: 'alert',
};

export const ErrorMessage = ({ type, message }: ErrorMessageProps) => (
  <div className={`error-message error-message--${type}`} role={ROLES[type]}>
    <strong>{LABELS[type]}:</strong> {message}
  </div>
);
