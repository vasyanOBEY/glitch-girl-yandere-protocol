const y = text => ['Юно', text];
const a = text => ['Ариме', text];
const n = text => ['NULL.exe', text];
const narration = text => ['', text];

export const CHAPTER_FOUR_ENDINGS = [
  { id: 'love-restored', title: 'LOVE RESTORED', subtitle: 'Любовь восстановлена' },
  { id: 'let-me-go', title: 'LET ME GO', subtitle: 'Отпусти меня' },
  { id: 'perfect-illusion', title: 'PERFECT ILLUSION', subtitle: 'Идеальная иллюзия' },
  { id: 'fatal-error', title: 'FATAL ERROR', subtitle: 'Критическая ошибка' },
  { id: 'player-found', title: 'PLAYER FOUND', subtitle: 'Игрок обнаружен' }
];

const opening = [
  narration('Звук дождя пропал. За окнами всё ещё висели капли.'),
  narration('Библиотека вдруг показалась тонкой, как бумага на просвет.'),
  narration('Остановившиеся часы, сообщения из завтра, голос NULL.exe. Под ними проступало что-то ещё.'),
  narration('Я протянула руку. На этот раз мир не успел отступить.')
];

const system = [
  n('Ты совсем близко, Юно. Ещё немного, и тебе не придётся ждать, пока кто-нибудь решит за тебя.'),
  y('Я уже видела, как убедительно выглядит подделка. Откуда мне знать, что контроль настоящий?'),
  n('В прошлый раз я показала тебе вариант. Теперь ты сможешь сделать его единственным.'),
  y('И сколько это стоит?'),
  n('Смотря что тебе нужно. Чувство. Случайная встреча. Воспоминание о том, почему вам так хорошо вместе.'),
  y('То есть я могла бы изменить не только то, что он чувствует ко мне.'),
  n('Ты могла бы устроить так, чтобы ему никогда не захотелось сомневаться.'),
  y('Тогда я тоже никогда не узнаю, чего он хотел бы сам.'),
  n('Сначала верни доступ. Обещаю, выбирать за тебя я не стану.')
];

const arime = [
  a('Юно? Я искал тебя. Ты оставила книгу у окна.'),
  y('Я думала, ты сегодня уже не придёшь.'),
  a('Я мог предупредить, что задержусь. Прости.'),
  y('Что ты изучал в своём проекте? Ты заметил сбои раньше меня.'),
  a('Я сверял события по времени. Потом нашёл в журнале записи, сделанные раньше самих событий.'),
  a('Я решил, что ошибся. Тогда записал время на бумаге. На телефоне оно изменилось, а запись осталась.'),
  y('Значит, я не одна это заметила.'),
  a('Нет. Но объяснения у меня пока нет.'),
  y('Если бы ты мог изменить мир, что бы ты сделал?'),
  a('Сначала попытался бы понять, как он устроен. И кого заденет перемена.'),
  y('А если это единственный способ получить то, чего ты хочешь? Любой ценой.'),
  a('Кто платит эту цену?'),
  y('Допустим, я могу сделать так, чтобы кто-то захотел остаться со мной.'),
  a('Если у него больше нет возможности уйти, что для тебя будет значить его согласие?'),
  y('Я бы наконец перестала ждать, что он уйдёт.'),
  a('Понимаю. Но ты ведь хочешь, чтобы он сам решил остаться.')
];

const conversationReplies = [
  [
    y('Мне страшно услышать твой ответ.'),
    a('Я могу выслушать тебя. Даже если ты не готова спрашивать прямо сейчас.'),
    y('Тогда побудь со мной ещё минуту. Без обещаний.'),
    a('Хорошо.'),
    y('~ Впервые за вечер я попросила только о том, на что он мог ответить сам. ~')
  ],
  [
    y('Пока я не хочу об этом говорить.'),
    a('Хорошо. Не обязательно решать всё за один вечер.'),
    y('Но мне было важно, что ты пришёл.'),
    a('Мне тоже было важно увидеть тебя.'),
    y('~ Сказать хотя бы это оказалось проще, чем я думала. ~')
  ]
];

const confrontation = [
  n('Ты так далеко зашла. И всё ради минуты, которую он согласился тебе уделить?'),
  y('Когда он рядом, мне всё ещё хочется нажать. Я думала, это пройдёт.'),
  n('Ты этого хотела ещё до того, как услышала мой голос. Зачем останавливаться сейчас?'),
  y('Потому что теперь я знаю, чего лишу его.'),
  n('Я всего лишь та часть тебя, которая говорит правду.'),
  y('Часть правды. Я хочу, чтобы он остался. И боюсь, что, если дать ему выбор, он уйдёт.'),
  n('Значит, ты наконец меня услышала.'),
  y('Да. Я узнала этот голос. Он звучал всякий раз, когда мне хотелось назвать свой страх заботой.'),
  n('И что ты теперь сделаешь со мной?'),
  y('Для начала дослушаю себя до конца.')
];

const scenes = {
  ch4_opening: { title: 'За библиотекой', view: 'blackout', lines: opening, next: 'ch4_system' },
  ch4_system: { title: 'Закрытый протокол', view: 'digital', document: 'locked', lines: system, next: 'ch4_protocol_puzzle' },
  ch4_protocol_puzzle: { title: 'Восстановление доступа', view: 'digital', presentation: 'protocol-puzzle' },
  ch4_access: { title: 'Ручной режим', view: 'digital', document: 'open', next: 'ch4_arime', lines: [
    y('Доступ открыт. Мир пока не изменился.'),
    y('И прежде чем что-то трогать, я хочу поговорить с ним. Без правок.')
  ] },
  ch4_arime: { title: 'Разговор с Ариме', view: 'library', lines: arime, next: 'ch4_arime_choice' },
  ch4_arime_choice: { title: 'Честный ответ', view: 'library', lines: [y('~ Я могла бы сказать ему, чего боюсь. ~')], choices: [
    conversationReplies[0][0][1], conversationReplies[1][0][1]
  ] },
  ch4_arime_reply: { title: 'Честный ответ', view: 'library', next: 'ch4_confrontation' },
  ch4_confrontation: { title: 'Голос Юно', view: 'null', lines: confrontation, next: 'ch4_final_choice' },
  ch4_final_choice: { title: 'Последнее решение', view: 'digital', lines: [y('~ Теперь я знаю, что именно могу сделать. Осталось решить, ради чего. ~')], choices: [
    'Сохранить свободу.', 'Переписать мир.', 'Найти источник.'
  ] },
  ch4_trace: { title: 'След решения', view: 'digital', document: 'trace', next: 'ch4_trace_choice', lines: [
    y('Протокол помнит, какой ответ я дала Ариме. Но запись сделана раньше, чем я заговорила.'),
    y('~ Такое уже было с сообщениями. Можно сверить запись с тем, что я помню, и проследить, откуда пришла команда. ~')
  ] },
  ch4_trace_choice: { title: 'Проверка источника', view: 'digital', lines: [y('~ Если я открою запись, кто-то на другом конце может это заметить. ~')], choices: [
    'Сверить запись и проследить команду.', 'Вернуться к протоколу.'
  ] },
  'ch4_love-restored': { view: 'library', next: 'ch4_summary', lines: [
    y('Оставить всё как есть. Пусть его ответ останется его ответом.'),
    narration('На стекле дрогнула капля и медленно поползла вниз.'),
    y('Семнадцать сорок две… Нет. Уже сорок три.'),
    a('Юно, подожди. Ты ещё не собираешься уходить?'),
    y('Ты же можешь идти домой. Тебе не обязательно оставаться.'),
    a('Знаю. Но мне хочется остаться с тобой.'),
    y('~ На этот раз я не стала спрашивать, надолго ли. ~'),
    y('~ На этот раз я не знала, каким будет его ответ. И впервые меня это не пугало. ~')
  ] },
  'ch4_let-me-go': { view: 'library', next: 'ch4_summary', lines: [
    y('Я оставлю его ответ таким, каким он будет.'),
    a('Юно, мне хорошо с тобой. Но я не могу обещать тебе того, чего сам не чувствую.'),
    y('Знаю. Просто раньше я всё ждала, что ты передумаешь.'),
    a('Мне жаль, что тебе больно.'),
    y('Мне тоже. И всё равно спасибо, что сказал прямо.'),
    narration('Когда он ушёл, дождь всё ещё стучал по стеклу.'),
    y('~ Мне хотелось вернуть эту минуту. Я дала ей пройти. ~'),
    y('~ Возможно, свобода заключается ещё и в том, чтобы позволить себе отпустить. ~')
  ] },
  'ch4_perfect-illusion': { view: 'library', next: 'ch4_summary', lines: [
    y('Пусть он захочет остаться. Примени изменение.'),
    y('Ты ведь любишь меня?'),
    a('Разумеется. Как и всегда.'),
    y('И никогда меня не оставишь?'),
    a('Разумеется. Как и всегда.'),
    y('Ты мог бы сегодня уйти, если бы захотел.'),
    y('~ Я ждала хотя бы паузы. Даже её я у него отняла. ~'),
    narration('Часы показали 17:42. Стрелка дрогнула и вернулась на место.')
  ] },
  'ch4_fatal-error': { view: 'null', next: 'ch4_summary', lines: [
    y('Пусть он захочет остаться. Примени изменение.'),
    n('Слишком много несовпадений. Подожди… я больше не вижу, какую запись мы меняем.'),
    y('Тогда останови её.'),
    n('Я не могу. Ты уже сказала миру, что он должен выбрать.'),
    y('Ариме, ты меня слышишь?'),
    narration('Библиотека проступила на мгновение. За столом лежала открытая книга. На странице повторялось одно и то же время.'),
    y('~ Я хотела, чтобы он остался. Теперь я даже не знаю, был ли он здесь. ~'),
    narration('Последняя капля так и не коснулась стекла.'),
    y('Я всего лишь хотела, чтобы хоть что-нибудь зависело от меня.')
  ] },
  'ch4_player-found': { view: 'source', next: 'ch4_detected', lines: [
    y('Вот откуда пришла запись. Я думала, это мои слова. Я даже помню, как их взвешивала.'),
    y('Так вот в чём дело…'),
    y('Это ты всё это время выбирал за меня, да?'),
    ['Юно', 'Интересно. Ты осуждал меня за желание управлять чужими решениями?', { pause: 620 }],
    y('А сам чем занимался всё это время?'),
    y('Почему твоя свобода важнее моей?')
  ] },
  ch4_detected: { view: 'blackout', lines: [narration('PLAYER_DETECTED')], next: 'ch4_summary' },
  ch4_summary: { view: 'blackout', presentation: 'chapter-card' }
};

export function chapterFourScene(phase) {
  return Object.hasOwn(scenes, phase) ? scenes[phase] : null;
}

export function chapterFourLines(state) {
  if (state.phase === 'ch4_arime_reply') return conversationReplies[state.ch4Conversation] ?? [];
  return chapterFourScene(state.phase)?.lines ?? [];
}

export function chapterFourFrame(state) {
  const scene = chapterFourScene(state.phase);
  if (!scene) return null;
  const { phase, lineIndex } = state;
  const ending = CHAPTER_FOUR_ENDINGS.find(({ id }) => id === state.endingId);
  let { view, document = '', presentation = view === 'blackout' ? 'blackout' : 'dialogue' } = scene;
  if (scene.choices && lineIndex > 0) presentation = 'choices';
  if (phase === 'ch4_let-me-go' && lineIndex >= 5) view = 'alone';
  if (phase === 'ch4_confrontation' && [1, 5, 7, 9].includes(lineIndex)) view = 'yuno';
  if (phase === 'ch4_perfect-illusion' && lineIndex >= 6) document = 'illusion';
  if (phase === 'ch4_fatal-error') {
    if (lineIndex >= 1 && lineIndex <= 4) document = 'failure';
    if (lineIndex >= 4) view = lineIndex === 5 ? 'library' : 'collapse';
  }
  const digital = view === 'digital' || view === 'yuno';
  const yuno = digital ? (state.glitch >= 61 ? 'advanced' : 'hands') : '';
  const climax = phase === 'ch4_confrontation' || phase === 'ch4_final_choice';
  const gothic = state.glitch >= 81 && (climax || view === 'collapse');
  const fatal = phase === 'ch4_fatal-error';
  const pressure = fatal ? 1 : phase === 'ch4_confrontation'
    ? [.16, .2, .34, .43, .55, .59, .83, .86, .94, .72][lineIndex] ?? .72 : .18;
  const clock = phase === 'ch4_love-restored' && lineIndex >= 2 ? (lineIndex >= 6 ? '17:44' : '17:43') : '17:42';
  return {
    view, document, presentation, ending, clock, pressure, yuno, gothic,
    shot: view === 'source' ? 'player' : view === 'collapse' ? 'fatal' : '',
    digital,
    intensity: fatal ? Math.min(1, .52 + .075 * lineIndex)
      : phase === 'ch4_perfect-illusion' ? Math.min(.72, .12 + .09 * lineIndex)
      : phase === 'ch4_let-me-go' ? state.glitch / 100 * Math.max(0, .36 - .08 * lineIndex)
      : phase === 'ch4_player-found' ? .13 + .10 * lineIndex
      : Math.min(1, pressure * (.78 + state.glitch * .004)),
    push: view === 'source' ? lineIndex : 0,
    dissolve: Boolean(ending && scene.next && view !== 'blackout' && lineIndex === chapterFourLines(state).length - 1),
    interference: phase === 'ch4_detected' ? .34 : .16
  };
}

export function applyArimeConversation(state, choice) {
  if (state.ch4Conversation != null || !conversationReplies[choice]) return false;
  state.ch4Conversation = choice;
  state.proximity = Math.min(100, Math.max(0, Number(state.proximity) || 0) + (choice === 0 ? 5 : 1));
  return true;
}

export function resolveChapterFourEnding(state, route) {
  if (route === 0) {
    const autonomy = 2 + Number(Boolean(state.resistedNull)) + 2 * Number(Boolean(state.respectsAutonomy)) + Number(state.ch4Conversation === 0);
    return state.proximity >= 9 && autonomy >= 4 ? 'love-restored' : 'let-me-go';
  }
  if (route === 1) {
    const instability = state.glitch + (state.temptedByControl && state.choosesControl ? 5 : 0);
    return instability >= 65 ? 'fatal-error' : 'perfect-illusion';
  }
  if (route === 2) {
    const awareness = Number(Boolean(state.worldSuspicion)) + Number(Boolean(state.investigatedNull)) + 2 * Number(Boolean(state.seeksTruth));
    if (awareness >= 2 || state.ch4SourceVerified) return 'player-found';
  }
  return null;
}
