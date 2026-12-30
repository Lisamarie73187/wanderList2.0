import { useState } from 'react';

export const useSuggestionChoices = () => {
  const [chosenIds, setChosenIds] = useState<string[]>([]);

  const toggle = (id: string) =>
    setChosenIds((current) =>
      current.includes(id)
        ? current.filter((chosenId) => chosenId !== id)
        : [...current, id],
    );

  const reset = () => setChosenIds([]);

  return { chosenIds, toggle, reset };
};
