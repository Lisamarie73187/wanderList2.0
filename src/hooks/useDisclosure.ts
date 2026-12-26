import { useState } from 'react';

export const useDisclosure = (startsOpen = false) => {
  const [isOpen, setIsOpen] = useState(startsOpen);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  return { isOpen, open, close };
};
