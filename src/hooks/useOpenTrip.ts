import { useRouter } from 'next/navigation';
import type { Trip } from '../types/trip.ts';
import { getTripPath } from '../utils/getTripPath.ts';

export const useOpenTrip = () => {
  const router = useRouter();

  const openTrip = ({ id }: Trip) => {
    router.push(getTripPath(id));
  };

  return { openTrip };
};
