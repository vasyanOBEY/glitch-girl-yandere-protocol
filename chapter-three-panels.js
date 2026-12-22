import { ANOMALY_ENTRIES } from './chapter-three.js';

export function unlockAnomalies(state, ids) {
  state.anomalyEntries = [...new Set([...(state.anomalyEntries ?? []), ...ids])].sort((a, b) => a - b);
}

export function anomalyEntriesMarkup(ids = []) {
  return ids.filter(id => ANOMALY_ENTRIES[id - 1]).map(id => {
    const [title, text] = ANOMALY_ENTRIES[id - 1];
    return '<article class="history-entry"><strong>ЗАПИСЬ ' + String(id).padStart(2, '0') + '. ' +
      title + '</strong><p>' + text + '</p></article>';
  }).join('');
}

export function chapterThreeMemoryFragments(authenticLines) {
  return [
    ['РАЗГОВОР О КАНТЕ', [authenticLines[0], 'Кант считал, что ради достижения цели можно использовать других людей.'], 0],
    ['ОБЕЩАНИЕ', ['Я никогда не обещал тебе прийти.', authenticLines[1]], 1],
    ['ТЕЛЕФОННЫЙ РАЗГОВОР', ['Да, это я отправил тебе сообщения.', authenticLines[2]], 1]
  ];
}

function newMemoryPuzzle() {
  return {
    order: Array.from({ length: 3 }, () => Math.random() < .5 ? [0, 1] : [1, 0]),
    answers: [null, null, null],
    hint: false,
    feedback: '',
    solved: false
  };
}

export function createMemoryPuzzle(panel, fragments, { getState, onChange, onContinue, isActive }) {
  const heading = panel.querySelector('h2');
  const description = panel.querySelector('.memory-description');
  const form = panel.querySelector('form');
  const feedback = panel.querySelector('.memory-feedback');
  const hint = panel.querySelector('.memory-hint');
  const hintToggle = panel.querySelector('.memory-hint-toggle');
  const submit = panel.querySelector('[type="submit"]');
  const next = panel.querySelector('.memory-next');

  function activePuzzle() {
    return isActive() && getState().memoryPuzzle;
  }

  function update(puzzle) {
    form.hidden = puzzle.solved;
    description.hidden = puzzle.solved;
    heading.textContent = puzzle.solved ? 'MEMORY_RESTORED' : 'MEMORY_RECONSTRUCTION';
    feedback.textContent = puzzle.solved ? 'Подлинные воспоминания восстановлены.' : puzzle.feedback;
    next.hidden = !puzzle.solved;
    hint.hidden = !puzzle.hint;
    hintToggle.setAttribute('aria-expanded', String(puzzle.hint));
    submit.disabled = puzzle.answers.some(answer => answer === null);
  }

  form.onchange = ({ target }) => {
    const puzzle = activePuzzle();
    if (!puzzle || puzzle.solved || target.type !== 'radio') return;
    puzzle.answers[Number(target.dataset.fragment)] = Number(target.value);
    puzzle.feedback = '';
    update(puzzle);
    onChange();
  };

  form.onsubmit = event => {
    event.preventDefault();
    const puzzle = activePuzzle();
    if (!puzzle || puzzle.solved || puzzle.answers.some(answer => answer === null)) return;
    puzzle.solved = fragments.every(([, , authentic], index) => puzzle.order[index][puzzle.answers[index]] === authentic);
    puzzle.feedback = puzzle.solved ? '' : 'Обнаружено несоответствие. Не все воспоминания являются подлинными.';
    update(puzzle);
    onChange(puzzle.solved);
    if (puzzle.solved) next.focus();
    else feedback.scrollIntoView({ block: 'nearest' });
  };

  hintToggle.onclick = () => {
    const puzzle = activePuzzle();
    if (!puzzle || puzzle.solved) return;
    puzzle.hint = !puzzle.hint;
    update(puzzle);
    onChange();
    if (puzzle.hint) hint.scrollIntoView({ block: 'nearest' });
  };

  next.onclick = () => {
    if (activePuzzle()?.solved) onContinue();
  };

  return {
    show({ focus = true } = {}) {
      const state = getState();
      const puzzle = state.memoryPuzzle ??= newMemoryPuzzle();
      const groups = fragments.map(([title, lines], index) => {
        const fieldset = document.createElement('fieldset');
        const legend = document.createElement('legend');
        legend.textContent = 'ФРАГМЕНТ 0' + (index + 1) + '. ' + title;
        fieldset.append(legend);
        puzzle.order[index].forEach((line, position) => {
          const label = document.createElement('label');
          const radio = document.createElement('input');
          radio.type = 'radio';
          radio.name = 'memory-' + index;
          radio.dataset.fragment = index;
          radio.value = position;
          radio.checked = puzzle.answers[index] === position;
          const copy = document.createElement('span');
          copy.textContent = '«' + lines[line] + '»';
          label.append(radio, copy);
          fieldset.append(label);
        });
        return fieldset;
      });
      panel.querySelector('.memory-fragments').replaceChildren(...groups);
      update(puzzle);
      panel.hidden = false;
      panel.scrollTop = 0;
      if (focus) (puzzle.solved ? next : heading).focus({ preventScroll: true });
    },
    hide() { panel.hidden = true; }
  };
}

const SYSTEM_RECORDS = {
  system: ['MEMORY_RESTORED', 'CURRENT_ENTITY: YUNO', 'WORLD_STATE: ACTIVE', 'NARRATIVE_SEQUENCE: CHAPTER_03'],
  protocol: ['YANDERE_PROTOCOL', 'ACCESS: PENDING', 'WORLD_MODIFICATION: AVAILABLE']
};

export function renderChapterThreeDocument(panel, mode, entries, pastChoices, selected) {
  panel.hidden = !mode;
  const signature = JSON.stringify([mode, mode === 'diary' ? entries : selected]);
  if (panel.dataset.content === signature) return;
  panel.dataset.content = signature;
  panel.replaceChildren();
  if (!mode) return;
  panel.scrollTop = 0;
  if (mode === 'diary') {
    panel.setAttribute('aria-label', 'Дневник аномалий');
    panel.innerHTML = '<h2>Дневник аномалий</h2>' + anomalyEntriesMarkup(entries);
    return;
  }
  if (mode === 'recall') {
    panel.setAttribute('aria-label', 'Запись предыдущего выбора');
    const list = document.createElement('ul');
    pastChoices.forEach((text, index) => {
      const item = document.createElement('li');
      item.textContent = text;
      if (selected === index) item.setAttribute('aria-current', 'true');
      list.append(item);
    });
    panel.append(list);
    return;
  }
  const [title, ...lines] = SYSTEM_RECORDS[mode];
  panel.setAttribute('aria-label', title);
  const heading = document.createElement('h2');
  heading.textContent = title;
  const copy = document.createElement('pre');
  copy.textContent = lines.join('\n');
  panel.append(heading, copy);
}
