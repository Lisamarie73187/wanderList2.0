import { useContext } from 'react';
import { SessionContext } from '../components/AuthProvider/context.ts';

export const useSession = () => {
  const state = useContext(SessionContext);

  if (!state) {
    throw new Error('useSession must be used inside AuthProvider');
  }

  return state;
};
