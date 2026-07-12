import { mockApplications } from '../data/mockApplications';
import type { Application } from '../data/types';

/** Swap for a real API call once the Application Tracker Agent backend exists. */
export function useApplications(): Application[] {
  return mockApplications;
}
