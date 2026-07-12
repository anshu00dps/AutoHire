import { mockJobs } from '../data/mockJobs';
import type { Job } from '../data/types';

/** Swap for a real API call once the Search/Match Agent backend exists. */
export function useJobs(): Job[] {
  return mockJobs;
}

export function useJob(id: string | undefined): Job | undefined {
  return mockJobs.find((job) => job.id === id);
}
