import { createBlink } from './cinematic-effects.js';
import { chapterOnePresentation, chapterOneView } from './chapter-one-visuals.js';
import { chapterTwoScene, chapterTwoLines, chapterTwoFrame, NULL_CHOICES } from './chapter-two.js';
import { chapterTwoCinema, createRainPerspective } from './chapter-two-cinema.js';
import { chapterThreeScene, chapterThreeLines, chapterThreeFrame, CHAPTER_THREE_CHOICES } from './chapter-three.js';
import { anomalyEntriesMarkup, chapterThreeMemoryFragments, createMemoryPuzzle, renderChapterThreeDocument, unlockAnomalies } from './chapter-three-panels.js';
import { applyArimeConversation, chapterFourFrame, chapterFourLines, chapterFourScene, CHAPTER_FOUR_ENDINGS, resolveChapterFourEnding } from './chapter-four.js';
import { createProtocolPuzzle, renderProtocolDocument } from './chapter-four-panels.js';
import { createChapterFourCinema, ENDING_ART } from './chapter-four-cinema.js';

const $ = (s) => document.querySelector(s);
const scene = $('#scene');
const speakerEl = $('#speaker');
const textEl = $('#dialogueText');
const dialogue = $('#dialogue');
const interstitial = $('#interstitial');
const interstitialText = $('#interstitialText');
const choicesEl = $('#choices');
const menuScreen = $('#menuScreen');
const modalBackdrop = $('#modalBackdrop');
const modal = $('#modal');
const glitchLayer = $('#glitchLayer');
const STORAGE = { auto: 'ggyp.autosave.v1', slots: 'ggyp.slots.v1', settings: 'ggyp.settings.v1', endings: 'ggyp.endings.v1' };
const OPENING = [
  ['Юно', 'Скажи, ты считаешь себя свободным человеком?'],
  ['Ариме', 'Смотря что ты подразумеваешь под свободой.'],
  ['Юно', 'Возможность самостоятельно принимать решения. Не потому, что от тебя этого ожидают, а потому, что ты сам этого хочешь.'],
  ['Ариме', 'Наши желания тоже формируются под влиянием обстоятельств. Это не делает любое решение несвободным.'],
  ['Юно', 'Допустим. Тогда насколько сложно повлиять на чужой выбор?'],
  ['Ариме', 'Зависит от человека и обстоятельств.'],
  ['Юно', 'А если человек даже не подозревает, что на его решение повлияли? Можно ли считать такой выбор его собственным?'],
  ['Ариме', 'Ты пытаешься оправдать манипуляцию?'],
  ['Юно', 'Пока лишь задаю вопросы. Не стоит так рано делать выводы обо мне.'],
  ['Юно', '~ Хотя, надо признать, он довольно быстро уловил суть. Именно поэтому мне и нравится с ним разговаривать. ~'],
  ['Ариме', 'Кант рассматривал человека как цель, а не только как средство. Полагаю, ты знакома с этой мыслью.'],
  ['Юно', 'Разумеется. Просто мне интересно, насколько последовательно люди придерживаются этого принципа в личных отношениях.'],
  ['Ариме', 'Например?'],
  ['Юно', 'Любовь. Разве желание быть любимым не является в некоторой степени эгоистичным?'],
  ['Ариме', 'Желание взаимности само по себе не проблема. Вопрос в том, готова ли ты принять её отсутствие.'],
  ['Юно', '~ Какой неприятно точный ответ. ~']
];
const TABLE_GREETING = [
  ['Юно', 'Что читаешь? Давненько я тебя здесь не видела.'],
  ['Ариме', 'Последние несколько дней был за городом. Работал над школьным проектом.'],
  ['Юно', 'И как успехи?'],
  ['Ариме', 'Основную часть закончил. Осталось разобраться с некоторыми теоретическими вопросами.'],
  ['Юно', 'Гейзенберг? Решил посвятить дождливый вечер квантовой механике?'],
  ['Ариме', 'В том числе. Кое-что из этой книги пригодится мне для проекта.'],
  ['Юно', 'Как предусмотрительно. Даже в такую погоду умудряешься заниматься чем-то полезным.'],
  ['Ариме', 'А ты, видимо, пришла исключительно ради удовольствия?'],
  ['Юно', 'Разумеется. Хотя одно другому не мешает.'],
  ['Юно', '~ Всё такой же. Иногда мне кажется, что этот человек способен превратить даже обычную прогулку в исследовательский проект. ~'],
  ['Ариме', 'Ты что-то хотела?'],
  ['Юно', 'Какой нетерпеливый. Неужели для разговора с тобой обязательно нужен повод?'],
  ['Ариме', 'Обычно у тебя он есть.'],
  ['Юно', 'Наблюдательный.'],
  ['Юно', 'Нашла сегодня Канта. «Основы метафизики нравственности». Подумала, что с тобой было бы интересно обсудить некоторые его идеи.'],
  ['Ариме', 'Какие именно?'],
  ['Юно', 'Например, свободу выбора.']
];
const PROLOGUE = [
  ['', 'Я всегда была довольно любопытным человеком.'],
  ['', 'Мне нравилось наблюдать за людьми, слушать их разговоры и пытаться понять, почему они поступают именно так, а не иначе.'],
  ['', 'Хотя иногда мне казалось, что люди сами не знают ответа на этот вопрос.'],
  ['', 'Меня зовут Юно Такимисоу. Мне восемнадцать.'],
  ['', 'Большую часть свободного времени я провожу за книгами. Пожалуй, это одна из немногих привычек, которые мне пока не надоели.'],
  ['', 'Сегодня я снова задержалась в школьной библиотеке.']
];
const BOOKSHELF = [
  ['Юно', '~ Последнюю книгу я закончила ещё вчера. Нужно выбрать что-нибудь на ближайшие пару вечеров. ~'],
  ['Юно', '~ Посмотрим… Что у нас здесь? ~'],
  ['Юно', '~ Харуки Мураками. «Норвежский лес». ~'],
  ['Юно', '~ Неплохой выбор, но сегодня мне хочется чего-нибудь другого. ~'],
  ['Юно', '~ Достоевский… Нет, пожалуй, не сегодня. ~'],
  ['Юно', '~ Так… А вот это уже интереснее. ~'],
  ['Юно', '~ Иммануил Кант. «Основы метафизики нравственности». ~'],
  ['Юно', '~ Сколько бы я его ни читала, каждый раз нахожу повод с ним поспорить. Возможно, поэтому он мне и нравится. ~'],
  ['Юно', '~ Решено. Возьму эту. ~'],
  ['Юно', '~ Хм?.. ~'],
  ['Юно', '~ Ариме? Не думала, что он ещё здесь. ~'],
  ['Юно', '~ Как обычно, читает. Кажется, даже не замечает, что происходит вокруг. ~'],
  ['Юно', '~ Может, подойти? ~'],
  ['Юно', '~ Хотя зачем я вообще об этом размышляю? Это всего лишь разговор. ~'],
  ['Юно', '~ Забавно. С другими людьми у меня подобных затруднений не возникает. ~'],
  ['Юно', '~ Ладно. Посмотрим, что он сегодня читает. ~']
];
const LIBRARY_CONVERSATION = new Set(['yuno-intro', 'table-cut', 'table-greeting', 'opening', 'choice-prompt', 'reaction', 'promise', 'branch-thought', 'alone', 'clock-thought', 'phone-anomaly', 'puzzle-lead', 'puzzle-intro', 'puzzle', 'after-puzzle']);
const RESPONSES = [
  { proximity: 5, glitch: 5, lines: [['Юно', 'А если бы ты мог выбрать меня?'], ['Ариме', 'Если бы я этого действительно хотел, мне не понадобилось бы твоё разрешение.'], ['Юно', 'Значит, дело в отсутствии желания?'], ['Ариме', 'Юно, я не хотел бы давать тебе ложную надежду.'], ['Юно', 'Как благородно с твоей стороны.'], ['Ариме', 'Я просто стараюсь быть честным с тобой.'], ['Юно', 'Знаю. Не стоит воспринимать мои слова слишком серьёзно.'], ['Юно', '~ Как же глупо. Я ведь прекрасно понимала, каким может быть его ответ. ~'], ['Юно', '~ Разумеется, он имеет полное право ничего ко мне не чувствовать. Почему же меня это так раздражает? ~'], ['Ариме', 'Всё в порядке?'], ['Юно', 'Вполне. Просто задумалась.'], ['Юно', '~ Иногда я предпочла бы, чтобы он был немного менее честным. ~']] },
  { proximity: 0, glitch: 15, lines: [['Юно', 'Свобода делает людей несчастными.'], ['Ариме', 'Скорее, неспособность принять то, что другие люди тоже обладают свободой.'], ['Юно', 'Даже если их решения причиняют тебе боль?'], ['Ариме', 'Даже в таком случае.'], ['Юно', 'Удобная позиция для человека, которому не приходится ничего терять.'], ['Ариме', 'Ты ведь не знаешь, что мне приходилось терять.'], ['Юно', 'Справедливое замечание.'], ['Юно', '~ Пожалуй, это было лишнее. Хотя извиняться мне совершенно не хочется. ~'], ['Юно', 'Но разве ты никогда не хотел, чтобы кто-то принял другое решение? Просто потому, что так было бы лучше для тебя?'], ['Ариме', 'Хотел. Но мои желания не создают обязательств для других людей.'], ['Юно', 'Какая прекрасная принципиальность.'], ['Ариме', 'Тебе не обязательно со мной соглашаться.'], ['Юно', 'Поверь, я и не собиралась.'], ['Юно', '~ Он прав. И именно это мне в данный момент не нравится. ~']] },
  { proximity: 0, glitch: 25, worldSuspicion: true, lines: [['Юно', 'А если правила этого мира можно изменить?'], ['Ариме', 'Странно. Я думал, ты ещё не заметила.'], ['Юно', 'Не заметила чего?'], ['Ариме', 'Который сейчас час?'], ['Юно', 'Семнадцать сорок две.'], ['Ариме', 'Когда ты подошла ко мне, было столько же.'], ['Юно', 'И? Часы имеют свойство ломаться.'], ['Ариме', 'Проверь телефон.'], ['Юно', '~ Семнадцать сорок две… ~'], ['Юно', 'Любопытное совпадение.'], ['Ариме', 'Я заметил это ещё вчера.'], ['Юно', 'И ты совершенно спокойно сидишь здесь и читаешь книгу?'], ['Ариме', 'А что, по-твоему, я должен делать?'], ['Юно', 'Как минимум попытаться выяснить причину.'], ['Ариме', 'Именно этим я и занимаюсь.'], ['Юно', 'Подожди. Это как-то связано с твоим проектом?'], ['Ариме', 'Пока рано об этом говорить.'], ['Юно', 'Не знала, что школьные проекты требуют такой секретности.'], ['Ариме', 'Возможно, завтра у меня будет что тебе показать.'], ['Юно', 'Теперь ты меня действительно заинтриговал.'], ['Юно', '~ Не похоже, чтобы он шутил. Да и чувство юмора у него несколько иного рода. ~']] }
];
const REACTION_EXPRESSIONS = ['disappointment', 'melancholy', 'unease'];
const PROMISE = [['Ариме', 'Ладно. Мне пора.'], ['Юно', 'Уже?'], ['Ариме', 'Нужно закончить кое-что дома.'], ['Юно', 'Ты завтра будешь здесь?'], ['Ариме', 'Да, после занятий.'], ['Юно', 'Тогда продолжим наш разговор?'], ['Ариме', 'Хорошо. Встретимся здесь.'], ['Юно', 'Договорились. Только не забудь.'], ['Ариме', 'Не забуду. До завтра, Юно.'], ['Юно', 'До завтра.']];
const FIRST_CHOICES = RESPONSES.map(({ lines }) => lines[0][1]);
const memoryConversations = [OPENING, PROMISE, chapterTwoScene('ch2_phone_call').lines];
const authenticMemories = [OPENING[10][1], PROMISE[8][1], memoryConversations[2][12][1]];
const BRANCH_THOUGHTS = [
  [['Юно', '~ Интересно, почему я продолжаю искать встречи с человеком, который только что дал мне понять, что не испытывает ко мне ничего подобного? ~'], ['Юно', '~ Впрочем, чувства имеют свойство меняться. ~']],
  [['Юно', '~ Чужие желания не создают для нас обязательств… ~'], ['Юно', '~ Хорошо. Но ведь никто не запрещает мне попытаться изменить его мнение. ~']],
  [['Юно', '~ Что же он обнаружил? И почему не захотел рассказать мне об этом сегодня? ~'], ['Юно', '~ Пожалуй, впервые мне действительно хочется узнать что-то о его проекте. ~']]
];
const ALONE = [['Юно', '~ Что ж, пора и мне собираться. ~'], ['Юно', '~ Надеюсь, дождь хотя бы немного стих. Зонт я, разумеется, оставила дома. ~'], ['Юно', '~ Посмотрим, когда будет ближайший автобус. ~']];
const PHONE_ANOMALY = [['Юно', '~ Что?.. ~'], ['Юно', '~ Наверное, телефон опять чудит. Пора бы его обновить. ~'], ['Юно', '~ Ариме? Он ведь только что ушёл. ~']];
const PUZZLE_LEAD = [['Юно', '~ Странно. Почему сообщения отображаются в таком порядке? ~'], ['Юно', '~ И когда мы успели об этом поговорить? ~']];
const PUZZLE_AFTER = [
  ['Юно', '~ Завтра?.. ~'],
  ['Юно', '~ Нет. Должно быть, просто сбилась дата. ~'],
  ['Юно', '~ Но почему тогда остальные сообщения отображаются правильно? ~'],
  ['Юно', '~ И время… Сначала 17:43, а потом снова 17:42. ~'],
  ['Юно', '~ Не понимаю. ~'],
  ['Юно', '~ Почему мне вдруг стало так не по себе? ~'],
  ['Юно', '~ Ладно. Завтра я спрошу Ариме. ~']
];
const FUTURE_MESSAGE_INTERFERENCE = [.2, .3, .45, .6, .72, .86, 1];
const CLOSING_INTERFERENCE = [.67, .45, .24, .1];
const CHAPTER_END = [['', 'Я всегда считала, что любому событию можно найти объяснение.'], ['', 'Иногда для этого просто нужно немного больше времени.'], ['', 'Как бы то ни было, завтра мы снова встретимся.'], ['', 'Он ведь обещал.'], ['', 'КОНЕЦ ГЛАВЫ I'], ['', 'FREE WILL'], ['', 'CHAPTER II'], ['', 'BROKEN PROMISE'], ['', 'Нарушенное обещание']];
const TOMORROW_THOUGHTS = [['Юно', '~ Семнадцать сорок три. Значит, время всё-таки идёт. ~']];
const puzMessages = [
  { id: 'm3', speaker: 'Ариме', time: '17:42', text: 'Мне нужно кое-что спросить.' },
  { id: 'm1', speaker: 'Юно', time: '17:35', text: 'Ты уже в библиотеке?' },
  { id: 'm2', speaker: 'Ариме', time: '17:40', text: 'Да. Жду тебя у окна.' }
];
const solution = ['m1', 'm2', 'm3'];
let state = freshState();
let typeTimer = null;
let stageTimer = null;
let stagePaused = false;
let rewoundState = null;
let typing = false;
let displayedLine = -1;
let selectedCard = null;
let toastTimer;
let menuGlitchTimer = null;
let menuGlitchEndTimer = null;
let chapterThreeModalFocus = null;
let chapterThreeModalBackground = [];
let settings = loadJSON(STORAGE.settings, { speed: 34, effects: true });
let puzzleOrder = puzMessages.map(x => x.id);
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const menuBlink = createBlink($('.menu-eyes'), {
  canPlay: () => !menuScreen.classList.contains('closed') && modalBackdrop.hidden,
  blocked: () => menuScreen.classList.contains('menu-glitch'),
  firstDelay: 2400
});
const conversationBlinks = [$('.library-yuno-eyes'), $('.library-arime-eyes')].map((eye, index) =>
  createBlink(eye, {
    canPlay: () => scene.classList.contains('library-encounter') && menuScreen.classList.contains('closed') && modalBackdrop.hidden,
    firstDelay: 1700 + index * 2100
  })
);
const memoryPanel = $('#memoryPuzzle');
const protocolPanel = $('#protocolPuzzle');
const chapterFourCinema = createChapterFourCinema(scene);
const memoryPuzzle = createMemoryPuzzle(memoryPanel, chapterThreeMemoryFragments(authenticMemories), {
  getState: () => state,
  isActive: () => state.phase === 'ch3_memory_puzzle' && modalBackdrop.hidden && menuScreen.classList.contains('closed'),
  onChange: solved => {
    if (solved) unlockAnomalies(state, [7]);
    persist();
  },
  onContinue: () => {
    onPhaseComplete();
    $('#dialogueNext').focus({ preventScroll: true });
  }
});
const protocolPuzzle = createProtocolPuzzle(protocolPanel, {
  getState: () => state,
  isActive: () => state.phase === 'ch4_protocol_puzzle' && modalBackdrop.hidden && menuScreen.classList.contains('closed'),
  onChange: persist,
  onSolved: () => {
    enterChapterFourScene('ch4_access');
    $('#dialogueNext').focus({ preventScroll: true });
  }
});

function freshState() {
  return { chapter: 0, scene: 'prologue', phase: 'prologue', lineIndex: 0, reactionIndex: 0, closeness: 0, proximity: 0, obsession: 0, glitch: 0, decisions: [], history: [], puzzleSolved: false, ended: false, lastLineKey: '' };
}
function loadJSON(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
function persist() {
  try { state.puzzleOrder = [...puzzleOrder]; localStorage.setItem(STORAGE.auto, JSON.stringify(state)); }
  catch {}
  refreshContinue();
}
function refreshContinue() {
  const button = document.querySelector('[data-action="continue"]');
  if (button) { button.disabled = !getAuto(); button.setAttribute('aria-disabled', String(button.disabled)); }
}
function getAuto() { return loadJSON(STORAGE.auto, null); }
function unlockedEndings() {
  const saved = loadJSON(STORAGE.endings, []);
  return new Set(Array.isArray(saved) ? saved : []);
}
function unlockEnding(id) {
  if (!CHAPTER_FOUR_ENDINGS.some(ending => ending.id === id)) return;
  const endings = unlockedEndings();
  if (endings.has(id)) return;
  endings.add(id);
  try { localStorage.setItem(STORAGE.endings, JSON.stringify([...endings])); } catch {}
}
function record(s, text) {
  const key = s + '|' + text;
  if (state.lastLineKey === key) return;
  state.history.push({ speaker: s, text, at: Date.now() });
  if (!chapterThreeScene(state.phase) && !chapterFourScene(state.phase) && state.history.length > 200) state.history = state.history.slice(-200);
  state.lastLineKey = key;
}
function showToast(message) {
  const el = $('#toast'); el.textContent = message; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 1900);
}
function scheduleMenuGlitch() {
  menuGlitchTimer = setTimeout(() => {
    if (!menuScreen.classList.contains('closed') && !menuBlink.active) {
      menuScreen.classList.add('menu-glitch');
      menuGlitchEndTimer = setTimeout(() => menuScreen.classList.remove('menu-glitch'), 720);
    }
    scheduleMenuGlitch();
  }, 11000 + Math.random() * 9000);
}
function syncMenuEffects() {
  clearTimeout(menuGlitchTimer);
  clearTimeout(menuGlitchEndTimer);
  menuGlitchTimer = null;
  menuGlitchEndTimer = null;
  const disabled = !settings.effects || motionPreference.matches;
  menuScreen.classList.toggle('effects-off', disabled);
  menuScreen.classList.remove('menu-glitch');
  if (!disabled) scheduleMenuGlitch();
  syncCinematicEffects();
}
function syncCinematicEffects() {
  const enabled = settings.effects && !motionPreference.matches;
  const menuVisible = !menuScreen.classList.contains('closed');
  menuBlink.setEnabled(enabled && menuVisible);
  conversationBlinks.forEach((blink, index) => blink.setEnabled(enabled && !menuVisible
    && scene.classList.contains('library-encounter')
    && !(index === 1 && scene.dataset.ch4Ending === 'perfect-illusion')));
}
function setGlitch(value) {
  state.glitch = Math.max(0, Math.min(100, value));
  const level = state.glitch >= 81 ? 4 : state.glitch >= 61 ? 3 : state.glitch >= 41 ? 2 : state.glitch >= 21 ? 1 : 0;
  const reduced = !settings.effects || motionPreference.matches;
  scene.dataset.glitchBand = String(level);
  scene.classList.toggle('effects-off', reduced);
  scene.classList.remove('glitch-1','glitch-2','glitch-3');
  if (level >= 2) scene.classList.add('glitch-' + (level >= 4 ? 3 : level));
  glitchLayer.style.setProperty('--glitch', String(state.glitch / 100));
  speakerEl.style.setProperty('--speaker-glitch', String(state.endingId === 'love-restored' ? 0 : state.glitch / 100));
}
function getLine() {
  if (chapterFourScene(state.phase)) return chapterFourLines(state)[state.lineIndex];
  if (chapterThreeScene(state.phase)) {
    const line = chapterThreeLines(state)[state.lineIndex];
    if (line?.[2]?.recall) {
      const selected = firstChoiceIndex();
      return selected === undefined ? null : [line[0], FIRST_CHOICES[selected], line[2]];
    }
    return line;
  }
  if (chapterTwoScene(state.phase)) return chapterTwoLines(state)[state.lineIndex];
  if (state.phase === 'prologue') return PROLOGUE[state.lineIndex];
  if (state.phase === 'bookshelf') return BOOKSHELF[state.lineIndex];
  if (state.phase === 'table-greeting') return TABLE_GREETING[state.lineIndex];
  if (state.phase === 'table-cut') return ['', 'Ариме дочитал страницу и придержал её пальцем.'];
  if (state.phase === 'opening') return OPENING[state.lineIndex];
  if (state.phase === 'choice-prompt') return ['Юно', '~ Что же ему ответить? ~'];
  if (state.phase === 'reaction') return RESPONSES[state.reactionIndex].lines[state.lineIndex];
  if (state.phase === 'promise') return PROMISE[state.lineIndex];
  if (state.phase === 'branch-thought') return BRANCH_THOUGHTS[state.reactionIndex][state.lineIndex];
  if (state.phase === 'alone') return ALONE[state.lineIndex];
  if (state.phase === 'clock-thought') return TOMORROW_THOUGHTS[state.lineIndex];
  if (state.phase === 'phone-anomaly') return PHONE_ANOMALY[state.lineIndex];
  if (state.phase === 'puzzle-lead') return PUZZLE_LEAD[state.lineIndex];
  if (state.phase === 'puzzle-intro') return [
    ['Ариме', 'В этой переписке нарушена последовательность. Восстанови её — если уверена, что помнишь, что было первым.']
  ][0];
  if (state.phase === 'after-puzzle') return PUZZLE_AFTER[state.lineIndex];
  if (state.phase === 'chapter-end') return CHAPTER_END[state.lineIndex];
  return null;
}
function firstChoiceIndex() {
  return [state.decisions?.[0], state.reactionIndex].find(index => Number.isInteger(index) && index >= 0 && index < FIRST_CHOICES.length);
}
function getCharacterBeat() {
  const beat = { yuno: { visible: false, pose: 'standing', expression: 'neutral', position: 'left', scale: 1 }, arime: { visible: false, pose: 'standing', expression: 'neutral', position: 'right', scale: 1 } };
  if (state.phase === 'prologue' || state.phase === 'bookshelf' || LIBRARY_CONVERSATION.has(state.phase) || chapterTwoScene(state.phase) || chapterThreeScene(state.phase) || chapterFourScene(state.phase)) return beat;
  Object.assign(beat.yuno, state.characterBeat?.yuno);
  Object.assign(beat.arime, state.characterBeat?.arime);
  return beat;
}
function applyCharacterState(id, actor, beat, speaker) {
  const element = $('#' + id);
  const sprite = $('#' + id + 'Sprite');
  element.classList.toggle('visible', beat.visible);
  const isSpeaking = (actor === 'yuno' && speaker === 'Юно') || (actor === 'arime' && speaker === 'Ариме');
  element.classList.toggle('is-speaking', Boolean(speaker) && isSpeaking);
  element.classList.toggle('is-listening', Boolean(speaker) && !isSpeaking && beat.visible);
  element.dataset.pose = beat.pose;
  element.dataset.expression = beat.expression;
  element.dataset.position = beat.position;
  const shift = beat.position === 'approach' ? (actor === 'yuno' ? '14%' : '-14%') : beat.position === 'recede' ? (actor === 'yuno' ? '-8%' : '8%') : '0%';
  element.style.setProperty('--character-shift', shift);
  element.style.setProperty('--character-scale', String(beat.scale));
  element.style.setProperty('--character-tilt', beat.pose === 'lean-in' ? '-1deg' : beat.pose === 'reserved' ? '1deg' : '0deg');
  if (actor === 'yuno') {
    const expressionAsset = { neutral: 'neutral', ironic: 'joy', thoughtful: 'neutral', intense: 'irritated', uneasy: 'sad' }[beat.expression] || 'neutral';
    const nextSprite = 'assets/yuno-' + expressionAsset + '.png';
    if (sprite.getAttribute('src') !== nextSprite) sprite.src = nextSprite;
    $('#yunoGlitchCyan').src = nextSprite;
    $('#yunoGlitchRose').src = nextSprite;
    element.style.setProperty('--transformation', beat.transformation === true ? '1' : '0');
  } else {
    const nextSprite = beat.pose === 'seated' ? 'assets/arime-seated.png' : 'assets/arime-neutral.png';
    if (sprite.getAttribute('src') !== nextSprite) sprite.src = nextSprite;
  }
}
function updateCharacters(speaker = '') {
  const frame = chapterTwoFrame(state);
  const third = chapterThreeFrame(state);
  const fourth = chapterFourFrame(state);
  const cue = frame ? getLine()?.[2] : null;
  const cinema = chapterTwoCinema(state, frame);
  if (third) {
    cinema.shot = third.view === 'library' ? 'guarded' : third.nullVisible ? 'null' : '';
    cinema.intensity = third.pressure;
  }
  if (fourth) {
    cinema.shot = fourth.view === 'null' ? 'null' : '';
    cinema.intensity = fourth.pressure;
  }
  const transition = scene.dataset.ch2Transition || '';
  const phoneMode = ['thread', 'preview'].includes(cinema.phone);
  const view = cinema.shot === 'null' ? 'ch2-null'
    : phoneMode ? 'phone-screen'
    : fourth?.view === 'alone' ? 'window'
    : (fourth || third || frame) ? ((fourth || third || frame).view === 'blackout' ? 'blackout' : '') : chapterOneView(state);
  const presentation = fourth?.presentation ?? third?.presentation ?? (frame ? chapterTwoPresentation(frame, phoneMode) : chapterOnePresentation(state));
  const interstitialFrame = presentation === 'blackout';
  const darkScene = interstitialFrame || presentation === 'chapter-card';
  const reaction = state.phase === 'reaction';
  scene.dataset.presentation = presentation;
  scene.dataset.scene = frame || third || fourth ? state.phase : 'library';
  scene.dataset.ch2Shot = cinema.shot;
  scene.dataset.ch2Mood = cinema.mood;
  scene.style.setProperty('--null-pressure', String(cinema.intensity));
  scene.style.setProperty('--ch2-phone-noise', String(cinema.phoneNoise));
  scene.dataset.ch2Breach = String(cinema.phoneNoise > .8 || transition === 'emerge');
  const fourthDigitalView = fourth?.digital ? 'digital' : '';
  scene.dataset.ch3View = third?.view ?? fourthDigitalView ?? '';
  scene.dataset.ch3Document = third?.document ?? '';
  scene.dataset.ch3Stranger = third?.stranger ?? '';
  scene.dataset.ch3Yuno = third?.transformation ?? fourth?.yuno ?? '';
  scene.dataset.ch3Hands = third?.handPulse ?? '';
  scene.style.setProperty('--ch3-pressure', String(third?.pressure ?? fourth?.pressure ?? 0));
  scene.classList.toggle('ch3-distortion', Boolean(third?.distortion));
  scene.classList.toggle('ch3-attention', Boolean(third?.attention));
  scene.dataset.ch4View = fourth?.view ?? '';
  scene.dataset.ch4Document = fourth?.document ?? '';
  scene.dataset.ch4Ending = fourth?.ending?.id ?? '';
  scene.dataset.ch4Shot = fourth?.shot ?? '';
  scene.dataset.ch4Digital = String(Boolean(fourth?.digital));
  scene.dataset.ch4Gothic = String(Boolean(fourth?.gothic));
  scene.style.setProperty('--ch4-intensity', fourth?.intensity ?? 0);
  scene.style.setProperty('--ch4-push', fourth?.push ?? 0);
  chapterFourCinema.show(fourth);
  if (fourth) renderProtocolDocument($('#chapterThreeDocument'), fourth.document, FIRST_CHOICES[firstChoiceIndex()]);
  else renderChapterThreeDocument($('#chapterThreeDocument'), third?.document, state.anomalyEntries, FIRST_CHOICES, firstChoiceIndex());
  if (presentation !== 'memory-puzzle') memoryPuzzle.hide();
  if (presentation !== 'protocol-puzzle') protocolPuzzle.hide();
  scene.classList.toggle('prologue-dark', darkScene);
  scene.classList.toggle('library-shelves', state.phase === 'bookshelf');
  scene.classList.toggle('library-encounter', fourth?.view === 'library' || (!reaction && !view && LIBRARY_CONVERSATION.has(state.phase)));
  scene.classList.toggle('library-reaction-shot', (reaction && !view) || (frame?.view === 'solo' && !cinema.shot));
  scene.dataset.chapterView = view;
  scene.dataset.reactionExpression = reaction && state.lineIndex >= 2
    ? REACTION_EXPRESSIONS[state.reactionIndex] : '';
  const phoneClock = $('#phoneClock');
  if (transition !== 'emerge') {
    phoneClock.hidden = Boolean(frame && !frame.clock);
    phoneClock.textContent = frame ? frame.clock
      : state.phase === 'clock-thought' || scene.classList.contains('phone-rewind-pending') ? '17:43' : '17:42';
    renderChapterTwoPhone(phoneMode ? { ...frame, view: cinema.phone } : null, cue);
  }
  $('#phoneNotification').hidden = state.phase !== 'phone-anomaly' || state.lineIndex < 2;
  $('#phoneThread').hidden = state.phase !== 'puzzle-lead';
  $('#phoneView').inert = (!phoneMode && view !== 'phone-screen') || !menuScreen.classList.contains('closed');
  renderChapterCard();
  dialogue.hidden = darkScene || ['puzzle', 'memory-puzzle', 'protocol-puzzle'].includes(presentation) || Boolean(phoneMode && isPhoneBeat(cue)) || Boolean(transition) || scene.classList.contains('opening-dissolve');
  interstitial.hidden = !interstitialFrame || !$('#puzzlePanel').hidden;
  if (darkScene) {
    speakerEl.hidden = true;
    hideChoices();
  }
  const interference = fourth?.interference ?? third?.interference ?? (state.phase === 'after-puzzle'
    ? FUTURE_MESSAGE_INTERFERENCE[state.lineIndex]
    : state.phase === 'chapter-end' ? CLOSING_INTERFERENCE[state.lineIndex]
    : state.phase === 'ch2_ending' ? .2 + state.lineIndex * .13 : 0);
  scene.style.setProperty('--interference', String(interference ?? 0));
  scene.classList.toggle('interstitial-distortion', interstitialFrame && !['prologue', 'ch2_opening'].includes(state.phase));
  scene.classList.toggle('ch2-closing', state.phase === 'ch2_ending');
  scene.classList.toggle('ch2-distortion', Boolean(cue?.glitch));
  scene.dataset.ch2Memory = cue?.memory ? (cue.flag ? 'corrupted' : 'original') : '';
  if (frame) {
    $('#chapterLabel').textContent = 'ГЛАВА II · BROKEN PROMISE';
    $('#locationLabel').textContent = frame.clock ? 'БИБЛИОТЕКА · ' + frame.clock : 'БИБЛИОТЕКА';
  }
  if (third) {
    $('#chapterLabel').textContent = 'ГЛАВА III · THE OUTSIDER';
    $('#locationLabel').textContent = third.view === 'library' ? 'БИБЛИОТЕКА' : '';
  }
  if (fourth) {
    $('#chapterLabel').textContent = 'ГЛАВА IV · YANDERE PROTOCOL';
    $('#locationLabel').textContent = ['alone', 'library'].includes(fourth.view) ? 'БИБЛИОТЕКА · ' + fourth.clock : '';
  }
  scene.classList.toggle('yuno-cg-smile', (state.phase === 'table-greeting' && state.lineIndex === 4) || (state.phase === 'opening' && state.lineIndex === 4)
    || (['love-restored', 'perfect-illusion'].includes(fourth?.ending?.id) && state.lineIndex >= 3));
  scene.classList.toggle('yuno-cg-tension', state.phase === 'reaction' && state.reactionIndex === 2);
  startRain();
  syncCinematicEffects();
  const beat = getCharacterBeat();
  applyCharacterState('yuno', 'yuno', beat.yuno, speaker);
  applyCharacterState('arime', 'arime', beat.arime, speaker);
}
function chapterTwoPresentation(frame, phoneMode) {
  if (state.phase === 'ch2_complete' || state.phase === 'ch3_checkpoint') return 'chapter-card';
  if (frame.view === 'blackout') return 'blackout';
  if (state.phase === 'ch2_choice' && state.lineIndex > 0) return 'choices';
  if (phoneMode) return 'smartphone';
  return 'dialogue';
}
function isPhoneBeat(cue) {
  return Boolean(cue?.message || cue?.display || cue?.previewMessage);
}
function renderChapterTwoPhone(frame, cue) {
  scene.dataset.ch2Phone = frame?.view ?? '';
  $('#chapterTwoPhone').hidden = !frame;
  if (!frame) return;
  const notice = $('#chapterTwoPhoneNotice');
  notice.textContent = frame.notice || (frame.view === 'call' ? 'Ариме' : '');
  notice.hidden = !notice.textContent;
  const thread = $('#chapterTwoThread');
  const signature = JSON.stringify(frame.messages);
  if (thread.dataset.messages !== signature) {
    thread.dataset.messages = signature;
    const messages = frame.messages.map(({ speaker, text, time }) => {
      const row = document.createElement('div');
      row.className = 'phone-notification' + (speaker === 'Юно' ? ' outgoing' : '');
      const sender = document.createElement('small');
      sender.textContent = time ? speaker + ' · ' + time : speaker;
      const copy = document.createElement('span');
      copy.textContent = text;
      row.append(sender, copy);
      return row;
    });
    thread.replaceChildren(...messages);
  }
  const next = $('#chapterTwoPhoneNext');
  next.hidden = !isPhoneBeat(cue);
  if (!next.hidden) next.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
function renderChapterCard() {
  const chapterTwoCard = state.phase === 'ch2_complete' || state.phase === 'ch3_checkpoint';
  const chapterThreeCard = chapterThreeScene(state.phase)?.presentation === 'chapter-card';
  const endingCard = state.phase === 'ch4_summary';
  const checkpoint = state.phase === 'chapter-checkpoint';
  const isCard = endingCard || chapterTwoCard || chapterThreeCard || checkpoint || (state.phase === 'chapter-end' && state.lineIndex >= 4);
  scene.classList.toggle('chapter-card-open', isCard);
  $('#chapterTitleCard').hidden = !isCard;
  if (!isCard) return;
  if (endingCard) {
    const ending = CHAPTER_FOUR_ENDINGS.find(({ id }) => id === state.endingId);
    $('#chapterCardLabel').textContent = 'КОНЦОВКА';
    $('#chapterCardTitle').textContent = ending?.title ?? 'YANDERE PROTOCOL';
    $('#chapterCardSubtitle').textContent = ending?.subtitle ?? '';
    $('#chapterCardSubtitle').hidden = !ending;
    $('#chapterCardNext').textContent = 'В главное меню';
    return;
  }
  if (chapterThreeCard) {
    const chapterFour = state.phase === 'ch4_checkpoint';
    $('#chapterCardLabel').textContent = chapterFour ? 'CHAPTER IV' : 'КОНЕЦ ГЛАВЫ III';
    $('#chapterCardTitle').textContent = chapterFour ? 'YANDERE PROTOCOL' : 'THE OUTSIDER';
    $('#chapterCardSubtitle').hidden = true;
    $('#chapterCardNext').textContent = 'Продолжить ↗';
    return;
  }
  if (chapterTwoCard) {
    const chapterThree = state.phase === 'ch3_checkpoint';
    $('#chapterCardLabel').textContent = chapterThree ? 'CHAPTER III' : 'КОНЕЦ ГЛАВЫ II';
    $('#chapterCardTitle').textContent = chapterThree ? 'THE OUTSIDER' : 'BROKEN PROMISE';
    $('#chapterCardSubtitle').textContent = chapterThree ? 'Незнакомец' : '';
    $('#chapterCardSubtitle').hidden = !chapterThree;
    $('#chapterCardNext').textContent = 'Продолжить ↗';
    return;
  }
  const chapterTwo = checkpoint || state.lineIndex >= 6;
  $('#chapterCardLabel').textContent = CHAPTER_END[chapterTwo ? 6 : 4][1];
  $('#chapterCardTitle').textContent = CHAPTER_END[chapterTwo ? 7 : 5][1];
  $('#chapterCardSubtitle').textContent = CHAPTER_END[8][1];
  $('#chapterCardSubtitle').hidden = !chapterTwo;
  $('#chapterCardNext').textContent = 'Продолжить ↗';
}
function waitForStage(delay, callback) {
  clearTimeout(stageTimer);
  stagePaused = true;
  stageTimer = setTimeout(() => {
    stagePaused = false;
    callback();
  }, delay);
}
function resetStage() {
  clearTimeout(stageTimer);
  stagePaused = false;
  scene.classList.remove('phone-rewind-pending', 'puzzle-revealed', 'opening-dissolve', 'interstitial-outro', 'chapter-four-outro');
  scene.dataset.ch2Transition = '';
}
function renderLine(resuming = false) {
  clearInterval(typeTimer); typing = false;
  if (state.phase === 'phone-anomaly' && state.lineIndex === 0 && rewoundState !== state) {
    rewoundState = state;
    scene.classList.add('phone-rewind-pending');
    updateCharacters();
    persist();
    waitForStage(860, () => {
      scene.classList.remove('phone-rewind-pending');
      renderLine();
    });
    return;
  }
  const third = chapterThreeScene(state.phase);
  const fourth = chapterFourScene(state.phase);
  if (fourth?.presentation === 'protocol-puzzle') {
    updateCharacters();
    protocolPuzzle.show();
    persist();
    return;
  }
  if (third?.presentation === 'memory-puzzle') {
    updateCharacters();
    memoryPuzzle.show();
    persist();
    return;
  }
  if ((state.phase === 'chapter-end' && state.lineIndex >= 4) || ['ch2_complete', 'ch3_checkpoint'].includes(state.phase) || third?.presentation === 'chapter-card' || fourth?.presentation === 'chapter-card') {
    updateCharacters();
    persist();
    if (state.phase === 'ch4_summary') {
      unlockEnding(state.endingId);
      $('#chapterCardNext').focus({ preventScroll: true });
    }
    return;
  }
  const pair = getLine();
  if (!pair) { onPhaseComplete(); return; }
  const [who, fullText, cue] = pair;
  const cinematic = state.phase === 'ch2_null_encounter' && state.lineIndex === 0 ? 'emerge'
    : state.phase === 'ch2_memory_anomaly' && state.lineIndex === 14 ? 'depart' : '';
  if (cinematic && !resuming && settings.effects && !motionPreference.matches) {
    scene.dataset.ch2Transition = cinematic;
    updateCharacters();
    persist();
    waitForStage(cinematic === 'emerge' ? 1700 : 1150, () => {
      scene.dataset.ch2Transition = '';
      renderLine(true);
    });
    return;
  }
  if (cue?.pause && !resuming) {
    waitForStage(cue.pause, () => renderLine(true));
    return;
  }
  if (cue?.flag) state[cue.flag] = true;
  if (cue?.entries) unlockAnomalies(state, cue.entries);
  speakerEl.textContent = who;
  speakerEl.dataset.speaker = who.toLowerCase();
  speakerEl.dataset.name = who;
  speakerEl.hidden = !who;
  dialogue.classList.toggle('narration', !who);
  updateCharacters(who);
  const lineEl = activeText();
  lineEl.classList.toggle('internal-monologue', /^~ .* ~$/.test(fullText));
  lineEl.textContent = '';
  dialogue.classList.remove('no-click');
  $('#advanceHint').style.visibility = 'visible';
  if (displayedLine !== state.phase + ':' + state.lineIndex) {
    if (!cue?.memory && !cue?.previewMessage && !cue?.display && !cue?.recall) record(who, fullText);
    displayedLine = state.phase + ':' + state.lineIndex;
    if (cue?.notify && !resuming) {
      messageAudio.currentTime = 0;
      messageAudio.play().catch(() => {});
    }
  }
  persist();
  if (isPhoneBeat(cue)) return;
  let i = 0;
  const speed = Number(settings.speed) || 34;
  typing = true;
  typeTimer = setInterval(() => {
    lineEl.textContent = fullText.slice(0, ++i);
    if (i >= fullText.length) finishTyping();
  }, speed);
}
function activeText() { return interstitial.hidden ? textEl : interstitialText; }
function finishTyping() { clearInterval(typeTimer); typing = false; const pair = getLine(); if (pair) activeText().textContent = pair[1]; }
function enterChapterTwoScene(phase) {
  const dissolve = state.phase === 'ch2_opening' && phase === 'ch2_arrival';
  state.chapter = 2;
  state.phase = phase;
  state.scene = phase;
  state.lineIndex = 0;
  displayedLine = -1;
  if (dissolve) {
    scene.classList.add('opening-dissolve');
    updateCharacters();
    persist();
    waitForStage(settings.effects && !motionPreference.matches ? 650 : 0, () => {
      scene.classList.remove('opening-dissolve');
      renderLine();
    });
  } else {
    renderLine();
  }
}
function enterChapterThreeScene(phase) {
  state.chapter = phase === 'ch4_checkpoint' ? 4 : 3;
  state.phase = phase;
  state.scene = phase;
  state.lineIndex = 0;
  displayedLine = -1;
  if (phase === 'ch3_library_return' && settings.effects && !motionPreference.matches) {
    scene.classList.add('opening-dissolve');
    updateCharacters();
    persist();
    waitForStage(650, () => {
      scene.classList.remove('opening-dissolve');
      renderLine();
    });
    return;
  }
  renderLine();
}
function enterChapterFourScene(phase) {
  state.chapter = 4;
  state.phase = phase;
  state.scene = phase;
  state.lineIndex = 0;
  displayedLine = -1;
  renderLine();
}
function onPhaseComplete() {
  const fourth = chapterFourScene(state.phase);
  if (fourth) {
    if (fourth.choices) showChoices();
    else if (fourth.next) enterChapterFourScene(fourth.next);
    return;
  }
  const third = chapterThreeScene(state.phase);
  if (third) {
    if (state.phase === 'ch3_choice') { showChoices(); return; }
    if (state.phase === 'ch3_memory_puzzle' && !state.memoryPuzzle?.solved) return;
    if (third.next) enterChapterThreeScene(third.next);
    return;
  }
  const secondChapter = chapterTwoScene(state.phase);
  if (secondChapter) {
    if (state.phase === 'ch2_choice') { showChoices(); return; }
    if (secondChapter.next) enterChapterTwoScene(secondChapter.next);
    return;
  }
  if (state.phase === 'prologue') {
    state.phase = 'bookshelf';
    state.scene = 'library';
    state.lineIndex = 0;
    displayedLine = -1;
    $('#locationLabel').textContent = 'БИБЛИОТЕКА · 17:42';
    scene.classList.add('opening-dissolve');
    updateCharacters();
    persist();
    waitForStage(settings.effects && !motionPreference.matches ? 650 : 0, () => {
      scene.classList.remove('opening-dissolve');
      renderLine();
    });
    return;
  }
  const next = { bookshelf: 'table-greeting', 'yuno-intro': 'table-greeting', 'table-greeting': 'opening', 'table-cut': 'opening' }[state.phase];
  if (next) {
    state.phase = next;
    state.scene = 'library';
    $('#locationLabel').textContent = 'БИБЛИОТЕКА · 17:42';
    state.lineIndex = 0;
    displayedLine = -1;
    renderLine();
    return;
  }
  if (state.phase === 'opening') { state.phase = 'choice-prompt'; state.lineIndex = 0; displayedLine = -1; renderLine(); return; }
  if (state.phase === 'choice-prompt') { showChoices(); return; }
  if (state.phase === 'reaction') { state.phase = 'promise'; state.lineIndex = 0; displayedLine = -1; renderLine(); return; }
  if (state.phase === 'promise') { state.phase = 'branch-thought'; state.lineIndex = 0; displayedLine = -1; renderLine(); return; }
  if (state.phase === 'branch-thought') { state.phase = 'alone'; state.lineIndex = 0; displayedLine = -1; renderLine(); return; }
  if (state.phase === 'alone') { state.phase = state.reactionIndex === 2 ? 'clock-thought' : 'phone-anomaly'; state.lineIndex = 0; displayedLine = -1; renderLine(); return; }
  if (state.phase === 'clock-thought') { state.phase = 'phone-anomaly'; state.lineIndex = 0; displayedLine = -1; renderLine(); return; }
  if (state.phase === 'phone-anomaly') { state.phase = 'puzzle-lead'; state.lineIndex = 0; displayedLine = -1; renderLine(); return; }
  if (state.phase === 'puzzle-lead') { openPuzzle(); return; }
  if (state.phase === 'puzzle-intro') { state.phase = 'phone-anomaly'; state.lineIndex = 0; displayedLine = -1; renderLine(); return; }
  if (state.phase === 'after-puzzle') { state.phase = 'chapter-end'; state.lineIndex = 0; displayedLine = -1; renderLine(); return; }
  if (state.phase === 'chapter-end') {
    state.phase = 'chapter-checkpoint';
    state.chapterComplete = true;
    updateCharacters();
    persist();
  }
}
function advance() {
  if (stagePaused || menuScreen.classList.contains('closed') === false || !modalBackdrop.hidden || $('#puzzlePanel').hidden === false || !memoryPanel.hidden || !protocolPanel.hidden || !choicesEl.hidden || state.ended || ['chapter-checkpoint', 'ch3_checkpoint', 'ch4_checkpoint', 'ch4_summary'].includes(state.phase)) return;
  if (typing) { finishTyping(); return; }
  if (chapterFourScene(state.phase)) {
    if (chapterFourFrame(state).dissolve && settings.effects && !motionPreference.matches) {
      scene.classList.add('chapter-four-outro');
      waitForStage(state.endingId === 'fatal-error' ? 1700 : 1150, () => {
        onPhaseComplete();
        scene.classList.remove('chapter-four-outro');
        if (state.phase === 'ch4_detected' && menuScreen.classList.contains('closed')) $('#interstitialNext').focus({ preventScroll: true });
      });
      return;
    }
    state.lineIndex++;
    if (state.lineIndex >= chapterFourLines(state).length) onPhaseComplete();
    else { displayedLine = -1; renderLine(); }
    return;
  }
  if (chapterThreeScene(state.phase)) {
    const lines = chapterThreeLines(state);
    if (state.phase === 'ch3_ending' && state.lineIndex === lines.length - 1) {
      scene.classList.add('interstitial-outro');
      waitForStage(settings.effects && !motionPreference.matches ? 1300 : 0, () => {
        scene.classList.remove('interstitial-outro');
        state.chapterThreeComplete = true;
        onPhaseComplete();
      });
      return;
    }
    state.lineIndex++;
    if (state.lineIndex >= lines.length) onPhaseComplete();
    else { displayedLine = -1; renderLine(); }
    return;
  }
  if (chapterTwoScene(state.phase)) {
    const lines = chapterTwoLines(state);
    if (state.phase === 'ch2_ending' && state.lineIndex === lines.length - 1) {
      scene.classList.add('interstitial-outro');
      waitForStage(settings.effects && !motionPreference.matches ? 1450 : 450, () => {
        scene.classList.remove('interstitial-outro');
        state.chapterTwoComplete = true;
        onPhaseComplete();
      });
      return;
    }
    state.lineIndex++;
    if (state.lineIndex >= lines.length) onPhaseComplete();
    else { displayedLine = -1; renderLine(); }
    return;
  }
  if (state.phase === 'chapter-end' && state.lineIndex === 3) {
    scene.classList.add('interstitial-outro');
    waitForStage(settings.effects && !motionPreference.matches ? 1450 : 450, () => {
      state.lineIndex = 4;
      scene.classList.remove('interstitial-outro');
      renderLine();
    });
    return;
  }
  if (state.phase === 'chapter-end' && state.lineIndex >= 4) {
    onPhaseComplete();
    return;
  }
  const lines = { prologue: PROLOGUE.length, bookshelf: BOOKSHELF.length, 'table-greeting': TABLE_GREETING.length, opening: OPENING.length, 'choice-prompt': 1, reaction: RESPONSES[state.reactionIndex].lines.length, promise: PROMISE.length, 'branch-thought': BRANCH_THOUGHTS[state.reactionIndex].length, alone: ALONE.length, 'clock-thought': TOMORROW_THOUGHTS.length, 'phone-anomaly': PHONE_ANOMALY.length, 'puzzle-lead': PUZZLE_LEAD.length, 'after-puzzle': PUZZLE_AFTER.length, 'chapter-end': CHAPTER_END.length }[state.phase] ?? 1;
  state.lineIndex++;
  if (state.lineIndex >= lines) { onPhaseComplete(); return; }
  displayedLine = -1; renderLine();
}
function showChoices() {
  const secondChoice = state.phase === 'ch2_choice';
  const thirdChoice = state.phase === 'ch3_choice';
  const fourthChoices = chapterFourScene(state.phase)?.choices;
  const [speaker, text] = fourthChoices ? chapterFourLines(state)[0] : thirdChoice ? chapterThreeLines(state)[0]
    : secondChoice ? chapterTwoLines(state)[0] : (getLine() || ['Юно', '~ Что же ему ответить? ~']);
  speakerEl.textContent = speaker;
  speakerEl.dataset.speaker = speaker.toLowerCase();
  speakerEl.dataset.name = speaker;
  speakerEl.hidden = false;
  dialogue.classList.remove('narration');
  textEl.classList.toggle('internal-monologue', /^~ .* ~$/.test(text));
  textEl.textContent = text;
  updateCharacters(speaker);
  dialogue.classList.add('no-click');
  $('#advanceHint').style.visibility = 'hidden';
  hideChoices();
  const options = fourthChoices ?? (thirdChoice ? CHAPTER_THREE_CHOICES.map(({ lines }) => lines[0][1])
    : secondChoice ? NULL_CHOICES.map(({ lines }) => lines[0][1]) : FIRST_CHOICES);
  const select = fourthChoices ? chooseChapterFour : thirdChoice ? chooseChapterThree : secondChoice ? chooseNull : choose;
  options.forEach((label, i) => {
    const btn = document.createElement('button'); btn.className = 'choice-button';
    btn.innerHTML = '<span class="choice-no">0' + (i + 1) + '</span><span></span><i>↗</i>';
    btn.querySelector('span:nth-child(2)').textContent = label;
    btn.addEventListener('click', () => select(i)); choicesEl.append(btn);
  });
  choicesEl.hidden = false; persist();
  if (thirdChoice || fourthChoices) choicesEl.firstElementChild.focus({ preventScroll: true });
}
function hideChoices() {
  choicesEl.hidden = true;
  choicesEl.replaceChildren();
}
function choose(index) {
  if (state.phase !== 'choice-prompt' || choicesEl.hidden || !Number.isInteger(index) || index < 0 || index >= RESPONSES.length) return;
  hideChoices();
  const r = RESPONSES[index];
  state.decisions.push(index); state.proximity = (state.proximity || 0) + r.proximity;
  if (r.worldSuspicion) state.worldSuspicion = true;
  setGlitch(state.glitch + r.glitch);
  state.reactionIndex = index; state.phase = 'reaction'; state.lineIndex = 0; displayedLine = -1; renderLine();
}
function chooseNull(index) {
  if (state.phase !== 'ch2_choice' || choicesEl.hidden || state.ch2Choice != null || !Number.isInteger(index)) return;
  const outcome = NULL_CHOICES[index];
  if (!outcome) return;
  hideChoices();
  state.ch2Choice = index;
  state[outcome.flag] = true;
  if (outcome.suspicion) state.worldSuspicion = true;
  state.proximity = Math.max(0, Math.min(100, Number(state.proximity) || 0));
  setGlitch((Number(state.glitch) || 0) + outcome.glitch);
  enterChapterTwoScene('ch2_choice_result');
}
function chooseChapterThree(index) {
  if (state.phase !== 'ch3_choice' || choicesEl.hidden || !modalBackdrop.hidden || !menuScreen.classList.contains('closed') || state.ch3Choice != null || !Number.isInteger(index)) return;
  const outcome = CHAPTER_THREE_CHOICES[index];
  if (!outcome) return;
  hideChoices();
  state.ch3Choice = index;
  state[outcome.flag] = true;
  state.proximity = Math.max(0, Math.min(100, Number(state.proximity) || 0));
  setGlitch((Number(state.glitch) || 0) + outcome.glitch);
  enterChapterThreeScene('ch3_choice_result');
  $('#dialogueNext').focus({ preventScroll: true });
}
function chooseChapterFour(index) {
  const phase = state.phase;
  if (choicesEl.hidden || !modalBackdrop.hidden || !menuScreen.classList.contains('closed') || !chapterFourScene(phase)?.choices?.[index]) return;
  hideChoices();
  if (phase === 'ch4_arime_choice') {
    applyArimeConversation(state, index);
    enterChapterFourScene('ch4_arime_reply');
  } else if (phase === 'ch4_trace_choice' && index === 1) {
    state.ch4Route = null;
    enterChapterFourScene('ch4_final_choice');
  } else {
    if (phase === 'ch4_trace_choice') state.ch4SourceVerified = true;
    else state.ch4Route = index;
    const ending = resolveChapterFourEnding(state, state.ch4Route);
    if (ending) {
      state.endingId = ending;
      setGlitch(ending === 'love-restored' ? 0 : state.glitch);
      enterChapterFourScene('ch4_' + ending);
    } else {
      enterChapterFourScene('ch4_trace');
    }
  }
  $('#dialogueNext').focus({ preventScroll: true });
}
function openPuzzle(resetOrder = true) {
  state.phase = 'puzzle';
  state.puzzleSolved = Boolean(state.puzzleSolved);
  dialogue.classList.add('no-click');
  $('#advanceHint').style.visibility = 'hidden';
  $('#puzzlePanel').hidden = false; scene.classList.add('puzzle-mode');
  if (resetOrder) puzzleOrder = [...puzMessages].map(x => x.id);
  updateCharacters();
  renderPuzzle();
  if (state.puzzleSolved) presentPuzzleSolution();
  else persist();
}
function renderPuzzle() {
  const tray = $('#messageTray'); tray.innerHTML = '';
  $('#puzzleFeedback').textContent = state.puzzleSolved ? 'Последовательность восстановлена' : '';
  $('#puzzleDate').textContent = state.puzzleSolved ? '' : 'Дата повреждена';
  $('#puzzleError').hidden = Boolean(state.puzzleSolved);
  $('#checkPuzzle').disabled = Boolean(state.puzzleSolved);
  $('#resetPuzzle').disabled = Boolean(state.puzzleSolved);
  puzzleOrder.forEach((id, index) => {
    const message = puzMessages.find(m => m.id === id);
    const row = document.createElement('div'); row.className = 'message-card'; row.draggable = !state.puzzleSolved; row.dataset.id = id;
    if (state.puzzleSolved) row.classList.add('correct');
    if (selectedCard === id) row.style.outline = '1px solid #e9a9ba';
    row.innerHTML = '<span class="drag-no">0' + (index + 1) + '</span><span class="message-copy"><small></small><strong></strong></span><button class="move-up" aria-label="Переместить выше" title="Выше">↑</button><button class="move-down" aria-label="Переместить ниже" title="Ниже">↓</button>';
    row.querySelector('.message-copy small').textContent = message.speaker.toUpperCase() + ' — ' + message.time;
    row.querySelector('.message-copy strong').textContent = '«' + message.text + '»';
    row.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', id); row.classList.add('dragging'); });
    row.addEventListener('dragend', () => row.classList.remove('dragging'));
    row.addEventListener('dragover', e => e.preventDefault());
    row.addEventListener('drop', e => { e.preventDefault(); reorder(e.dataTransfer.getData('text/plain'), id); });
    row.addEventListener('click', e => {
      if (state.puzzleSolved || e.target.closest('button')) return;
      if (!selectedCard) { selectedCard = id; renderPuzzle(); }
      else if (selectedCard === id) { selectedCard = null; renderPuzzle(); }
      else reorder(selectedCard, id);
    });
    const up = row.querySelector('.move-up');
    const down = row.querySelector('.move-down');
    up.disabled = state.puzzleSolved || index === 0;
    down.disabled = state.puzzleSolved || index === puzzleOrder.length - 1;
    up.addEventListener('click', () => moveBy(index, -1));
    down.addEventListener('click', () => moveBy(index, 1));
    tray.append(row);
  });
}
function reorder(from, to) { if (state.puzzleSolved || !from || from === to) return; const a = puzzleOrder.indexOf(from), b = puzzleOrder.indexOf(to); if (a < 0 || b < 0) return; puzzleOrder.splice(a,1); puzzleOrder.splice(b,0,from); selectedCard = null; renderPuzzle(); persist(); }
function moveBy(index, delta) { const target = index + delta; if (state.puzzleSolved || target < 0 || target >= puzzleOrder.length) return; [puzzleOrder[index], puzzleOrder[target]] = [puzzleOrder[target], puzzleOrder[index]]; renderPuzzle(); persist(); }
function checkPuzzle() {
  if (state.phase !== 'puzzle' || state.puzzleSolved) return;
  const rows = [...$('#messageTray').children];
  if (JSON.stringify(puzzleOrder) === JSON.stringify(solution)) {
    state.puzzleSolved = true;
    puzzleOrder = [...solution];
    renderPuzzle();
    presentPuzzleSolution();
  } else {
    rows.forEach(r => r.classList.add('wrong')); $('#puzzleFeedback').textContent = 'Неверная последовательность. Обратите внимание на время отправки сообщений.';
    persist();
    setTimeout(() => [...$('#messageTray').children].forEach(r => r.classList.remove('wrong')), 650);
  }
}
function presentPuzzleSolution() {
  persist();
  $('#puzzlePanel').scrollTop = 0;
  waitForStage(650, () => {
    $('#puzzleDate').textContent = 'Дата отправки: завтра';
    scene.classList.add('puzzle-revealed');
    let readingTime = 0;
    function holdRevelation() {
      if (document.visibilityState !== 'hidden' && modalBackdrop.hidden && menuScreen.classList.contains('closed')) {
        readingTime += 100;
      }
      if (readingTime < 3500) waitForStage(100, holdRevelation);
      else fadeFromPhone();
    }
    waitForStage(100, holdRevelation);
  });
}
function fadeFromPhone() {
  state.phase = 'after-puzzle';
  state.lineIndex = 0;
  updateCharacters();
  persist();
  waitForStage(settings.effects && !motionPreference.matches ? 850 : 0, () => {
    $('#puzzlePanel').hidden = true;
    scene.classList.remove('puzzle-mode', 'puzzle-revealed');
    displayedLine = -1;
    renderLine();
  });
}
function finishPrologue() {
  state.ended = true; persist();
  showModal('<div class="modal-heading"><div><p>ПРОЛОГ · ЗАВЕРШЁН</p><h2>Порядок — тоже выбор.</h2></div><button class="modal-x" aria-label="Закрыть">×</button></div><p style="color:#d7b8c1;font-size:13px;line-height:1.7;margin:0 0 23px">Переписка восстановлена. Но в журнале осталось сообщение с будущей датой.<br><span style="color:#edb2c1">Архитектура истории готова к четырём главам и пяти концовкам.</span></p><div style="display:flex;gap:10px"><button class="modal-action" id="replayBtn">Начать заново</button><button class="modal-action" id="endingMenuBtn">В главное меню</button></div>');
  $('#replayBtn').onclick = () => { closeModal(); startNew(); };
  $('#endingMenuBtn').onclick = () => { closeModal(); openMenu(); };
}
function startNew() {
  resetStage();
  state = freshState(); displayedLine = -1; selectedCard = null; puzzleOrder = puzMessages.map(x => x.id);
  setGlitch(0); $('#puzzlePanel').hidden = true; scene.classList.remove('puzzle-mode'); hideChoices();
  closeMenu(); $('#chapterLabel').textContent = 'ПРОЛОГ'; $('#locationLabel').textContent = 'ДОЖДЛИВЫЙ ВЕЧЕР';
  $('#artBg').style.backgroundImage = ''; renderLine(); persist();
}
function openMenu() {
  menuScreen.classList.remove('closed');
  scene.classList.add('menu-open');
  $('#phoneView').inert = true;
  memoryPanel.inert = true;
  protocolPanel.inert = true;
  startRain();
  chapterFourCinema.sync();
  syncCinematicEffects();
}
function closeMenu() {
  menuScreen.classList.add('closed');
  scene.classList.remove('menu-open');
  $('#phoneView').inert = scene.dataset.chapterView !== 'phone-screen' && scene.dataset.ch2Phone !== 'preview';
  memoryPanel.inert = false;
  protocolPanel.inert = false;
  startRain();
  chapterFourCinema.sync();
  syncCinematicEffects();
}
function continueGame() {
  const saved = getAuto();
  if (!saved) { showToast('Пока нечего продолжать'); return; }
  restoreGame(saved);
}
function restoreGame(saved) {
  resetStage();
  state = { ...freshState(), ...saved };
  if (state.phase === 'yuno-intro' || state.phase === 'table-cut') {
    state.phase = 'table-greeting';
    state.lineIndex = 0;
  }
  if (state.phase === 'puzzle-intro') {
    state.phase = 'puzzle-lead';
    state.lineIndex = 0;
  }
  const validPhases = new Set(['prologue', 'bookshelf', 'table-greeting', 'opening', 'choice-prompt', 'reaction', 'promise', 'branch-thought', 'alone', 'clock-thought', 'phone-anomaly', 'puzzle-lead', 'puzzle-intro', 'puzzle', 'after-puzzle', 'chapter-end', 'chapter-checkpoint']);
  if (!validPhases.has(state.phase) && !chapterTwoScene(state.phase) && !chapterThreeScene(state.phase) && !chapterFourScene(state.phase)) {
    state.phase = 'bookshelf';
    state.lineIndex = 0;
    state.scene = 'library';
  }
  state.proximity = Number(state.proximity) || 0;
  if (state.ended && !state.chapterComplete) {
    state.ended = false;
    state.chapterComplete = true;
    state.phase = 'chapter-checkpoint';
  }
  const savedOrder = Array.isArray(state.puzzleOrder) ? state.puzzleOrder : [];
  const usableOrder = [...new Set(savedOrder.filter(id => solution.includes(id)))];
  puzzleOrder = state.puzzleSolved ? [...solution] : usableOrder.length === solution.length ? usableOrder : puzMessages.map(x => x.id);
  selectedCard = null;
  displayedLine = -1;
  clearInterval(typeTimer);
  typing = false;
  hideChoices();
  $('#puzzlePanel').hidden = true;
  scene.classList.remove('puzzle-mode');
  closeMenu();
  startRain();
  if (state.phase === 'prologue' || state.phase === 'chapter-end' || state.phase === 'chapter-checkpoint') { $('#chapterLabel').textContent = 'ГЛАВА I · FREE WILL'; $('#locationLabel').textContent = 'ДОЖДЛИВЫЙ ВЕЧЕР'; }
  else { $('#chapterLabel').textContent = 'ГЛАВА I · FREE WILL'; $('#locationLabel').textContent = 'БИБЛИОТЕКА · 17:42'; }
  setGlitch(state.endingId === 'love-restored' && chapterFourScene(state.phase) ? 0 : state.glitch || 0);
  if (state.ended) { updateCharacters(); finishPrologue(); return; }
  if (state.phase === 'puzzle') { openPuzzle(false); return; }
  if ((state.phase === 'opening' && state.lineIndex >= OPENING.length)
    || (state.phase === 'choice-prompt' && state.lineIndex > 0)) {
    state.phase = 'choice-prompt';
    state.lineIndex = 1;
    showChoices();
    return;
  }
  if ((['ch2_choice', 'ch3_choice'].includes(state.phase) || chapterFourScene(state.phase)?.choices) && state.lineIndex > 0) { showChoices(); return; }
  if (state.phase === 'chapter-checkpoint') { updateCharacters(); return; }
  renderLine(true);
}
function showModal(content) {
  const journalChapter = chapterThreeScene(state.phase) || chapterFourScene(state.phase);
  if (journalChapter && modalBackdrop.hidden) {
    chapterThreeModalFocus = document.activeElement;
    chapterThreeModalBackground = [...scene.children].filter(element => element !== modalBackdrop && !element.inert);
    chapterThreeModalBackground.forEach(element => { element.inert = true; });
  }
  modal.innerHTML = content; modalBackdrop.hidden = false;
  chapterFourCinema.sync();
  modal.querySelector('.modal-x')?.addEventListener('click', closeModal);
  modalBackdrop.onclick = e => { if (e.target === modalBackdrop) closeModal(); };
  if (journalChapter) {
    modal.setAttribute('aria-label', modal.querySelector('h2')?.textContent ?? '');
    modal.querySelector('.modal-x')?.focus({ preventScroll: true });
  }
}
function closeModal() {
  modalBackdrop.hidden = true;
  modal.innerHTML = '';
  modal.classList.remove('character-modal', 'ending-art-modal');
  chapterFourCinema.sync();
  modal.removeAttribute('aria-label');
  chapterThreeModalBackground.forEach(element => { element.inert = false; });
  chapterThreeModalBackground = [];
  chapterThreeModalFocus?.focus({ preventScroll: true });
  chapterThreeModalFocus = null;
}
function slots() { return loadJSON(STORAGE.slots, Array(6).fill(null)); }
function saveSlots(data) { localStorage.setItem(STORAGE.slots, JSON.stringify(data)); }
function timeLabel(ts) { return new Intl.DateTimeFormat('ru-RU', { dateStyle:'short', timeStyle:'short' }).format(new Date(ts)); }
function openSlots(mode) {
  const data = slots();
  const rows = data.map((slot, i) => '<div class="slot-row"><span class="slot-number">0' + (i + 1) + '</span><div class="slot-info"><strong class="' + (slot ? '' : 'slot-empty') + '">' + (slot ? escapeHTML(slot.label || phaseLabel(slot.state)) : 'Пустой слот') + '</strong><small>' + (slot ? timeLabel(slot.savedAt) + ' · ' + escapeHTML(phaseLabel(slot.state)) : '—') + '</small></div><button data-slot="' + i + '" class="slot-primary" ' + (!slot && mode === 'load' ? 'disabled' : '') + '>' + (mode === 'save' ? 'Сохранить' : 'Загрузить') + '</button>' + (slot ? '<button class="delete-slot" data-delete="' + i + '" aria-label="Удалить слот">Удалить</button>' : '') + '</div>').join('');
  showModal('<div class="modal-heading"><div><p>СЛОТЫ СОХРАНЕНИЯ</p><h2>' + (mode === 'save' ? 'Сохранить игру' : 'Загрузить игру') + '</h2></div><button class="modal-x" aria-label="Закрыть">×</button></div><div class="slot-list">' + rows + '</div>');
  modal.querySelectorAll('.slot-primary').forEach(btn => btn.onclick = () => {
    const i = Number(btn.dataset.slot);
    if (mode === 'save') { const next = slots(); next[i] = { state: JSON.parse(JSON.stringify(state)), savedAt: Date.now(), label: phaseLabel(state) }; saveSlots(next); closeModal(); showToast('Игра сохранена · слот 0' + (i + 1)); }
    else if (slots()[i]) {
      closeModal();
      restoreGame(slots()[i].state);
    }
  });
  modal.querySelectorAll('.delete-slot').forEach(btn => btn.onclick = () => { const next = slots(); next[Number(btn.dataset.delete)] = null; saveSlots(next); openSlots(mode); });
}
function phaseLabel(s) {
  const fourth = chapterFourScene(s.phase);
  if (fourth) return fourth.title ?? CHAPTER_FOUR_ENDINGS.find(({ id }) => id === s.endingId)?.title ?? 'Глава IV · YANDERE PROTOCOL';
  return chapterThreeScene(s.phase)?.title || chapterTwoScene(s.phase)?.title || ({ prologue:'Дождливый вечер', bookshelf:'У книжных полок', 'yuno-intro':'Библиотека', 'table-cut':'Библиотека', 'table-greeting':'Разговор', opening:'Разговор', reaction:'Разговор', 'puzzle-intro':'Повреждённые сообщения', puzzle:'Переписка', 'after-puzzle':'После дождя' })[s.phase] || (s.ended ? 'Пролог завершён' : 'Библиотека');
}
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function openHistory() {
  const history = state.history.slice().reverse();
  if (chapterThreeScene(state.phase) || chapterFourScene(state.phase)) {
    // Older checkpoints may have discarded earlier conversations from the rolling log.
    // Show the completed scenes in context without changing the saved history.
    for (let index = memoryConversations.length - 1; index >= 0; index--) {
      if (history.some(entry => entry.speaker === 'Ариме' && entry.text === authenticMemories[index])) continue;
      history.push(...memoryConversations[index].slice().reverse().map(([speaker, text]) => ({ speaker, text })));
    }
  }
  const entries = history.map(x => {
    const legacyMonologue = /^(Юно\s*[·—-]\s*(про себя|мысли))$/i.test(x.speaker || '');
    const narrator = /^(наррация|нарратор)$/i.test(x.speaker || '');
    const speaker = legacyMonologue ? 'Юно' : narrator ? '' : x.speaker;
    const text = legacyMonologue && !/^\s*~/.test(x.text) ? '~ ' + x.text + ' ~' : x.text;
    const thought = legacyMonologue || /^~ .* ~$/.test(text);
    return '<div class="history-entry">' + (speaker ? '<strong>' + escapeHTML(speaker) + '</strong>' : '') + '<p' + (thought ? ' class="internal-monologue"' : '') + '>' + escapeHTML(text) + '</p></div>';
  }).join('');
  const diaryLink = state.anomalyEntries?.length ? '<button class="soft-button chapter-three-journal-link" id="openAnomalies">Дневник аномалий</button>' : '';
  showModal('<div class="modal-heading"><div><p>АРХИВ ПАМЯТИ</p><h2>История диалогов</h2></div><button class="modal-x" aria-label="Закрыть">×</button></div>' + diaryLink + '<div class="history-list">' + (entries || '<div class="empty-state">Здесь пока тихо.</div>') + '</div>');
  if (diaryLink) $('#openAnomalies').onclick = openAnomalyDiary;
}
function openAnomalyDiary() {
  if (!state.anomalyEntries?.length) { openHistory(); return; }
  showModal('<div class="modal-heading"><h2>Дневник аномалий</h2><button class="modal-x" aria-label="Закрыть">×</button></div><button class="soft-button chapter-three-journal-link" id="openDialogueHistory">История диалогов</button><div class="history-list">' + anomalyEntriesMarkup(state.anomalyEntries) + '</div>');
  $('#openDialogueHistory').onclick = openHistory;
}
function openSettings() {
  showModal('<div class="modal-heading"><div><p>ПОД ТВОИМ КОНТРОЛЕМ</p><h2>Настройки</h2></div><button class="modal-x" aria-label="Закрыть">×</button></div><div class="setting-row"><div><strong>Скорость текста</strong><small>Задержка между символами</small></div><input id="speedRange" type="range" min="8" max="70" step="2" value="' + settings.speed + '"><span class="setting-value" id="speedValue">' + (settings.speed <= 14 ? 'Быстро' : settings.speed >= 54 ? 'Медленно' : 'Обычно') + '</span></div><div class="setting-row"><div><strong>Интенсивные эффекты</strong><small>Глитч-искажения при высоком напряжении</small></div><input class="toggle" id="effectsToggle" type="checkbox" ' + (settings.effects ? 'checked' : '') + '></div>');
  $('#speedRange').oninput = e => { settings.speed = Number(e.target.value); $('#speedValue').textContent = settings.speed <= 14 ? 'Быстро' : settings.speed >= 54 ? 'Медленно' : 'Обычно'; localStorage.setItem(STORAGE.settings, JSON.stringify(settings)); };
  $('#effectsToggle').onchange = e => { settings.effects = e.target.checked; localStorage.setItem(STORAGE.settings, JSON.stringify(settings)); setGlitch(state.glitch); chapterFourCinema.sync(); syncMenuEffects(); };
}
function openCharacterGallery() {
  const moods = [
    ['neutral','Спокойная'], ['joy','Радость'], ['shy','Смущение'],
    ['sad','Грусть'], ['irritated','Раздражение'], ['yandere','Безумная улыбка']
  ];
  const moodButtons = moods.map(([id,label], index) => '<button class="emotion-pick ' + (index === 0 ? 'selected' : '') + '" data-mood="' + id + '">' + label + '</button>').join('');
  showModal('<div class="modal-heading"><div><p>ПЕРСОНАЖИ · SPRITE VIEWER</p><h2>Галерея персонажей</h2></div><button class="modal-x" aria-label="Закрыть">×</button></div><div class="character-gallery-grid"><article class="character-gallery-card"><div class="gallery-sprite-stage yuno-stage"><img id="galleryYuno" src="assets/yuno-neutral.png" alt="Юно Такимисоу"/><span class="form-label" id="formLabel" hidden>YANDERE PROTOCOL</span></div><h3>Юно Такимисоу <small>18 · ОДЕРЖИМОСТЬ</small></h3><div class="emotion-picks">' + moodButtons + '</div><button class="form-toggle" id="formToggle" aria-pressed="false">Школьная форма <span>↗</span></button></article><article class="character-gallery-card"><div class="gallery-sprite-stage"><img src="assets/arime-neutral.png" alt="Ариме"/></div><h3>Ариме <small>18 · GAKURAN</small></h3><p class="gallery-caption">Пепельно-белые волосы · серо-голубые глаза · тонкая оправа</p></article></div>');
  modal.classList.add('character-modal');
  let form = 'school', currentMood = 'neutral';
  const preview = $('#galleryYuno');
  modal.querySelectorAll('[data-mood]').forEach(button => button.onclick = () => {
    currentMood = button.dataset.mood;
    modal.querySelectorAll('[data-mood]').forEach(b => b.classList.toggle('selected', b === button));
    preview.src = form === 'gothic' ? 'assets/yuno-transformed.png' : 'assets/yuno-' + currentMood + '.png';
  });
  $('#formToggle').onclick = event => {
    form = form === 'school' ? 'gothic' : 'school';
    event.currentTarget.setAttribute('aria-pressed', String(form === 'gothic'));
    event.currentTarget.innerHTML = (form === 'gothic' ? 'Готическая трансформация' : 'Школьная форма') + ' <span>↗</span>';
    $('#formLabel').hidden = form !== 'gothic';
    preview.src = form === 'gothic' ? 'assets/yuno-transformed.png' : 'assets/yuno-' + currentMood + '.png';
  };
}
function openGallery(focusEnding) {
  const unlocked = unlockedEndings();
  const count = CHAPTER_FOUR_ENDINGS.filter(({ id }) => unlocked.has(id)).length;
  const endings = CHAPTER_FOUR_ENDINGS.map(({ id, title, subtitle }) => {
    if (!unlocked.has(id)) return '<li class="locked"><span>Закрыто</span></li>';
    return `<li><button type="button" class="ending-preview" data-preview="${id}">
      ${endingImage(id)}<span><strong>${title}</strong><small>${subtitle}</small></span>
    </button></li>`;
  }).join('');
  modal.classList.remove('ending-art-modal');
  showModal('<div class="modal-heading"><div><p>ВОСПОМИНАНИЯ · 1 / 5</p><h2>Галерея</h2></div><button class="modal-x" aria-label="Закрыть">×</button></div><div class="gallery-grid"><div class="gallery-card"><span>01 · Библиотека под дождём</span></div><div class="gallery-card locked"><span>02 · ???</span></div><div class="gallery-card locked"><span>03 · ???</span></div><div class="gallery-card locked"><span>04 · ???</span></div></div><section class="ending-gallery"><h3>Концовки <span>' + count + ' / ' + CHAPTER_FOUR_ENDINGS.length + '</span></h3><ul>' + endings + '</ul></section>');
  modal.querySelectorAll('[data-preview]').forEach(button => {
    button.onclick = () => {
      const ending = CHAPTER_FOUR_ENDINGS.find(({ id }) => id === button.dataset.preview);
      if (!ending || !unlockedEndings().has(ending.id)) return;
      showModal(`<div class="modal-heading"><div><p>${ending.subtitle}</p><h2>${ending.title}</h2></div><button class="modal-x" aria-label="Закрыть">×</button></div>
        ${endingImage(ending.id, ending.subtitle)}<button type="button" class="modal-action ending-back">К концовкам</button>`);
      modal.classList.add('ending-art-modal');
      const back = modal.querySelector('.ending-back');
      back.onclick = () => openGallery(ending.id);
      back.focus({ preventScroll: true });
    };
    if (button.dataset.preview === focusEnding) button.focus();
  });
}
function endingImage(id, alt = '') {
  return `<span class="ending-art" data-art="${id}"><img src="${ENDING_ART[id]}" alt="${alt}" decoding="async" /></span>`;
}
function handleMenuAction(action) {
  if (action === 'new') startNew();
  if (action === 'continue') continueGame();
  if (action === 'load') openSlots('load');
  if (action === 'gallery') openGallery();
  if (action === 'characters') openCharacterGallery();
  if (action === 'settings') openSettings();
}

dialogue.addEventListener('click', advance);
$('#interstitialNext').addEventListener('click', advance);
$('#chapterTwoPhoneNext').addEventListener('click', advance);
$('#dialogueNext').addEventListener('click', e => { e.stopPropagation(); advance(); });
$('#historyBtn').onclick = openHistory;
$('#quickHistory').onclick = () => state.anomalyEntries?.length ? openAnomalyDiary() : openHistory();
$('#menuBtn').onclick = openMenu; $('#menuClose').onclick = closeMenu;
$('#quickSave').onclick = () => openSlots('save');
$('#checkPuzzle').onclick = checkPuzzle;
$('#resetPuzzle').onclick = () => { if (state.puzzleSolved) return; puzzleOrder = puzMessages.map(x => x.id); selectedCard = null; renderPuzzle(); persist(); };
$('#chapterCardNext').onclick = () => {
  if (state.phase === 'chapter-checkpoint') enterChapterTwoScene('ch2_opening');
  else if (state.phase === 'ch3_checkpoint') enterChapterThreeScene('ch3_opening');
  else if (state.phase === 'ch4_checkpoint') {
    enterChapterFourScene('ch4_opening');
    $('#interstitialNext').focus({ preventScroll: true });
  } else if (state.phase === 'ch4_summary') {
    openMenu();
    $('[data-action="gallery"]').focus({ preventScroll: true });
  } else advance();
};
document.querySelectorAll('.menu-item').forEach(btn => btn.addEventListener('click', () => handleMenuAction(btn.dataset.action)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !e.defaultPrevented) { if (!modalBackdrop.hidden) closeModal(); else if (menuScreen.classList.contains('closed')) openMenu(); else closeMenu(); }
  if (e.key === 'Tab' && chapterThreeModalBackground.length) {
    const controls = [...modal.querySelectorAll('button:not(:disabled), input:not(:disabled)')];
    const first = controls[0], last = controls.at(-1);
    if (e.shiftKey && e.target === first) { e.preventDefault(); last?.focus(); }
    if (!e.shiftKey && e.target === last) { e.preventDefault(); first?.focus(); }
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); openSlots('save'); }
  const chapterControl = (chapterThreeScene(state.phase) || chapterFourScene(state.phase)) && e.target.closest?.('button, input, a, select, textarea, .chapter-three-document');
  if ((e.key === ' ' || e.key === 'Enter') && (!chapterControl || e.target === $('#interstitialNext')) && ![$('#chapterCardNext'), $('#chapterTwoPhoneNext')].includes(e.target) && modalBackdrop.hidden && menuScreen.classList.contains('closed') && $('#puzzlePanel').hidden && memoryPanel.hidden && protocolPanel.hidden && choicesEl.hidden) { e.preventDefault(); advance(); }
});
// Character PNGs are declared in index.html and selected from the expression set above.
const autosave = getAuto();
setGlitch(0);
refreshContinue();
if (autosave) { state = autosave; $('#menuScreen').classList.remove('closed'); }
else { state = freshState(); }
scene.classList.toggle('menu-open', !menuScreen.classList.contains('closed'));
const rainAudio = new Audio('sfx/rain.wav');
rainAudio.loop = true;
const setRainPerspective = createRainPerspective(rainAudio);
const messageAudio = new Audio('sfx/message-arrival.mp3');
messageAudio.volume = .25;
let rainFade;
function startRain() {
  clearInterval(rainFade);
  const third = chapterThreeFrame(state);
  const fourth = chapterFourFrame(state);
  const prologue = state.phase === 'prologue' || chapterOneView(state) === 'blackout';
  const inLibrary = third || (fourth?.view === 'library' && !['love-restored', 'perfect-illusion', 'fatal-error'].includes(fourth?.ending?.id))
    || fourth?.view === 'alone' || state.phase === 'bookshelf' || LIBRARY_CONVERSATION.has(state.phase) || chapterTwoScene(state.phase);
  if (!(prologue || inLibrary) || !menuScreen.classList.contains('closed')) {
    rainAudio.pause();
    return;
  }
  const distant = scene.dataset.ch2Shot === 'null' || scene.dataset.ch2Breach === 'true' || Boolean(third && third.view !== 'library' && third.view !== 'blackout');
  const filtered = setRainPerspective(distant);
  const targetVolume = (distant && !filtered ? .035 : prologue ? .17 : .09) * (third?.rain ?? (fourth?.view === 'alone' ? .22 : 1));
  if (((state.phase === 'ch3_stranger_arrival' && state.lineIndex >= 4) || fourth?.view === 'alone') && !rainAudio.paused) {
    const startVolume = rainAudio.volume;
    const started = performance.now();
    rainFade = setInterval(() => {
      const blend = Math.min(1, (performance.now() - started) / 480);
      rainAudio.volume = startVolume + (targetVolume - startVolume) * blend;
      if (blend === 1) clearInterval(rainFade);
    }, 40);
  } else {
    rainAudio.volume = targetVolume;
  }
  if (rainAudio.paused) rainAudio.play().catch(() => {});
}
motionPreference.addEventListener('change', () => {
  setGlitch(state.glitch);
  chapterFourCinema.sync();
  syncMenuEffects();
});
document.addEventListener('visibilitychange', () => chapterFourCinema.sync());
if (state.phase === 'prologue') scene.classList.add('prologue-dark');
syncMenuEffects();
window.websim?.screenshotReady?.();
