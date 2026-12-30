import type { OpenStatus } from './openStatus.ts';

export interface DayPlanStop {
  id: string;
  name: string;
  placeType: string | null;
  summary: string | null;
  hours: string | null;
  address: string;
  lat: number;
  lng: number;
}

export interface DayPlanRequest {
  weekday: string | null;
  stops: DayPlanStop[];
  fixedIds: string[];
}

export interface DayPlanEntry {
  id: string;
  time: string;
}

export interface DayPlan {
  order: DayPlanEntry[];
  reason: string;
}

export type DayPlanCheck =
  { isValid: true; plan: DayPlan } | { isValid: false; problem: string };

export interface OpenHoursAnswer {
  stop_id: string;
  status: OpenStatus;
  open_periods: string[] | null;
}

export type OpenHoursInputCheck =
  | { isValid: true; stop: DayPlanStop; minutes: number }
  | { isValid: false; problem: string };

export interface DayPlanRow {
  id: string;
  number: number;
  name: string;
  photoSrc: string | null;
  timeLabel: string | null;
}

export type PlanStepKind = 'reading' | 'hours' | 'checking' | 'fixing';

export interface PlanStep {
  kind: PlanStepKind;
  stopName: string | null;
}

export type PlanStepListener = (step: PlanStep) => void;

export type PlanStreamEvent =
  | { type: 'step'; step: PlanStep }
  | { type: 'plan'; plan: DayPlan }
  | { type: 'error' };
