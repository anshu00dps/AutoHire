import { useLocalStorageState } from './useLocalStorageState';

export function useSavedJobs() {
  const [savedJobIds, setSavedJobIds] = useLocalStorageState<string[]>('jobflow.savedJobIds', ['j1']);

  const isSaved = (jobId: string) => savedJobIds.includes(jobId);

  const toggleSave = (jobId: string) => {
    setSavedJobIds((current) =>
      current.includes(jobId) ? current.filter((id) => id !== jobId) : [...current, jobId],
    );
  };

  return { savedJobIds, isSaved, toggleSave };
}
