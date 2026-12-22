const branchShots = ['rejection', 'reflection-on-argument', 'anomaly'];
const branchCueLines = [3, 9, 14];
const phonePhases = new Set(['clock-thought', 'phone-anomaly', 'puzzle-lead', 'puzzle']);
const blackoutPhases = new Set(['prologue', 'after-puzzle', 'chapter-end', 'chapter-checkpoint']);

export function chapterOnePresentation({ phase, lineIndex }) {
  if (phase === 'chapter-checkpoint' || (phase === 'chapter-end' && lineIndex >= 4)) return 'chapter-card';
  if (blackoutPhases.has(phase)) return 'blackout';
  if (phase === 'choice-prompt' && lineIndex > 0) return 'choices';
  if (phase === 'puzzle') return 'puzzle';
  if (phonePhases.has(phase)) return 'smartphone';
  return 'dialogue';
}

export function chapterOneView({ phase, lineIndex, reactionIndex }) {
  if (phase === 'reaction') {
    return lineIndex >= branchCueLines[reactionIndex] ? branchShots[reactionIndex] : '';
  }
  if (phase === 'promise') return branchShots[reactionIndex] || '';
  if (phase === 'branch-thought') return 'window';
  if (phase === 'alone') return lineIndex >= 2 ? 'phone' : 'window';
  if (phonePhases.has(phase)) return 'phone-screen';
  if (blackoutPhases.has(phase)) return 'blackout';
  return '';
}
