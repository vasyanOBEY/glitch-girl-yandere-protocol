export const PROTOCOL_COMMANDS = [
  ['INIT', 'Запустить протокол'],
  ['SCAN', 'Найти запись мира'],
  ['VERIFY', 'Сверить найденную запись'],
  ['UNLOCK', 'Открыть проверенный доступ'],
  ['EXECUTE', 'Передать управление в ручной режим']
];

export function createProtocolOrder(random = Math.random) {
  const order = PROTOCOL_COMMANDS.map(([id]) => id);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (isProtocolOrderCorrect(order)) [order[0], order[1]] = [order[1], order[0]];
  return order;
}

export function isProtocolOrderCorrect(order) {
  return order.length === PROTOCOL_COMMANDS.length && PROTOCOL_COMMANDS.every(([id], index) => id === order[index]);
}

export function createProtocolPuzzle(panel, { getState, isActive, onChange, onSolved }) {
  const form = panel.querySelector('form');
  const pool = panel.querySelector('.protocol-pool');
  const sequence = panel.querySelector('.protocol-sequence');
  const feedback = panel.querySelector('[role="status"]');
  const reset = panel.querySelector('.protocol-reset');
  const submit = panel.querySelector('[type="submit"]');

  function render(puzzle, focusId) {
    const buttons = Object.fromEntries(puzzle.pool.map(id => {
      const [, description] = PROTOCOL_COMMANDS.find(([command]) => command === id);
      const placed = puzzle.order.includes(id);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'soft-button protocol-command';
      button.dataset.command = id;
      button.setAttribute('aria-label', `${placed ? 'Убрать' : 'Добавить'} ${id}. ${description}`);
      const code = document.createElement('code');
      code.textContent = id;
      const copy = document.createElement('span');
      copy.textContent = description;
      button.append(code, copy);
      return [id, button];
    }));
    pool.replaceChildren(...puzzle.pool.filter(id => !puzzle.order.includes(id)).map(id => buttons[id]));
    sequence.replaceChildren(...puzzle.order.map(id => {
      const item = document.createElement('li');
      item.append(buttons[id]);
      return item;
    }));
    submit.disabled = puzzle.order.length !== PROTOCOL_COMMANDS.length;
    reset.disabled = puzzle.order.length === 0;
    feedback.textContent = puzzle.feedback;
    if (focusId) (buttons[focusId] ?? reset).focus({ preventScroll: true });
  }

  form.onclick = event => {
    const id = event.target.closest('button[data-command]')?.dataset.command;
    const puzzle = getState().ch4Puzzle;
    if (!isActive() || !puzzle || puzzle.solved || !id || !puzzle.pool.includes(id)) return;
    puzzle.order = puzzle.order.includes(id) ? puzzle.order.filter(command => command !== id) : [...puzzle.order, id];
    puzzle.feedback = '';
    render(puzzle, id);
    onChange();
  };

  reset.onclick = () => {
    const puzzle = getState().ch4Puzzle;
    if (!isActive() || !puzzle || puzzle.solved) return;
    puzzle.order = [];
    puzzle.feedback = '';
    render(puzzle, puzzle.pool[0]);
    onChange();
  };

  form.onsubmit = event => {
    event.preventDefault();
    const puzzle = getState().ch4Puzzle;
    if (!isActive() || !puzzle || puzzle.solved || submit.disabled) return;
    if (isProtocolOrderCorrect(puzzle.order)) {
      puzzle.solved = true;
      puzzle.feedback = '';
      onSolved();
      return;
    }
    puzzle.feedback = 'Доступ закрыт. Проверьте, какая команда должна выполняться первой, а какая последней.';
    render(puzzle);
    onChange();
  };

  return {
    show() {
      const state = getState();
      const puzzle = state.ch4Puzzle ??= { pool: createProtocolOrder(), order: [], feedback: '', solved: false };
      panel.hidden = false;
      panel.scrollTop = 0;
      render(puzzle);
      panel.querySelector('h2').focus({ preventScroll: true });
    },
    hide() { panel.hidden = true; }
  };
}

const PROTOCOL_RECORDS = {
  locked: ['YANDERE_PROTOCOL.exe', 'WORLD_STATE: UNSTABLE', 'ENTITY: YUNO', 'TARGET_ENTITY: ARIME', 'FREE_WILL: ENABLED', 'ACCESS: LOCKED'],
  open: ['YANDERE_PROTOCOL.exe', 'ACCESS: GRANTED', 'MODE: MANUAL', 'WORLD_MODIFICATION: PENDING'],
  trace: ['YANDERE_PROTOCOL.exe', 'RECORD: CHAPTER_01', 'ENTITY: YUNO', 'DECISION_SOURCE: UNRESOLVED'],
  failure: ['YANDERE_PROTOCOL.exe', 'WORLD_STATE: CRITICAL', 'PROTOCOL_FAILURE', 'REALITY_INTEGRITY: LOST'],
  illusion: ['YANDERE_PROTOCOL.exe', 'FREE_WILL: DISABLED']
};

export function renderProtocolDocument(panel, mode, pastChoice) {
  panel.hidden = !mode;
  const signature = mode ? JSON.stringify(['ch4', mode, mode === 'trace' ? pastChoice : '']) : '';
  if (panel.dataset.content === signature) return;
  panel.dataset.content = signature;
  panel.replaceChildren();
  if (!mode) return;
  const [title, ...lines] = PROTOCOL_RECORDS[mode];
  panel.setAttribute('aria-label', title);
  const heading = document.createElement('h2');
  heading.textContent = title;
  const copy = document.createElement('pre');
  if (mode === 'trace' && pastChoice) lines.push('«' + pastChoice + '»');
  copy.textContent = lines.join('\n');
  panel.append(heading, copy);
  panel.scrollTop = 0;
}
