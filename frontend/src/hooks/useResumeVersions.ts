import { mockResumeVersions } from '../data/mockResumes';
import type { ResumeVersion } from '../data/types';
import { useLocalStorageState } from './useLocalStorageState';

export function useResumeVersions() {
  const [versions, setVersions] = useLocalStorageState<ResumeVersion[]>(
    'jobflow.resumeVersions',
    mockResumeVersions,
  );
  const [compareSelection, setCompareSelection] = useLocalStorageState<string[]>(
    'jobflow.compareSelection',
    [],
  );

  const addUpload = () => {
    const entry: ResumeVersion = {
      id: 'r' + Date.now(),
      name: 'New_Resume_Upload.pdf',
      tag: 'Base',
      createdAt: 'Today',
      size: '134 KB',
    };
    setVersions((current) => [entry, ...current]);
  };

  const deleteVersion = (id: string) => {
    setVersions((current) => current.filter((v) => v.id !== id));
    setCompareSelection((current) => current.filter((v) => v !== id));
  };

  const toggleCompare = (id: string) => {
    setCompareSelection((current) => {
      if (current.includes(id)) return current.filter((v) => v !== id);
      if (current.length >= 2) return [current[1], id];
      return [...current, id];
    });
  };

  return { versions, addUpload, deleteVersion, compareSelection, toggleCompare };
}
