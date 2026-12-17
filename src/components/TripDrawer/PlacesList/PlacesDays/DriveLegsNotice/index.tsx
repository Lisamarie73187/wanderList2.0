import { ErrorMessage } from '../../../../ui/index.ts';

interface DriveLegsNoticeProps {
  hasError: boolean;
}

export const DriveLegsNotice = ({ hasError }: DriveLegsNoticeProps) => {
  if (!hasError) {
    return null;
  }

  return (
    <ErrorMessage
      type="warning"
      message="Some drive times couldn’t be loaded."
    />
  );
};
