export interface Tone {
  color: string;
  bg: string;
}

export function scoreTone(score: number): Tone {
  if (score >= 85) return { color: '#34c78e', bg: 'rgba(52,199,142,0.14)' };
  if (score >= 65) return { color: '#e8b23d', bg: 'rgba(232,178,61,0.14)' };
  return { color: '#e0607a', bg: 'rgba(224,96,122,0.14)' };
}

export function statusTone(status: string): Tone {
  if (status === 'Interview') return { color: '#e8b23d', bg: 'rgba(232,178,61,0.14)' };
  if (status === 'Offer') return { color: '#34c78e', bg: 'rgba(52,199,142,0.14)' };
  if (status === 'Rejected') return { color: '#e0607a', bg: 'rgba(224,96,122,0.14)' };
  return { color: '#4ea1f0', bg: 'rgba(78,161,240,0.14)' };
}
