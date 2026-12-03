const $ = id => document.getElementById(id);
const params = new URLSearchParams(window.location.search);
const requestedView = params.get('view');
const requestedChapter = Number(params.get('chapter'));
const initialChapter = Number.isInteger(requestedChapter) && requestedChapter >= 1 && requestedChapter <= chapters.length
  ? requestedChapter - 1 : 0;
const state = { chapter: initialChapter, card: 0, mode: ['dialogue', 'reading-quiz'].includes(requestedView) ? requestedView : 'cards', traditional: false, cardBack: false, quiz: null };
const textbookRecordingIds = [
  '1l3JHhfc3MeAbODyQB1iRVmmAAPgcZ96r',
  '17HjCH9VyDljHkwMYGqtNcDO1ZaK3tvE4',
  '1pml_p8-kQaF7GjU9-dei8YvCcK2fMpvQ',
  '1lSwM1MLDdTq8-LAgLihEKY9B-DE34Xu7'
];
const language = () => state.traditional ? 'zh-TW' : 'zh-CN';
const words = () => chapters[state.chapter].words;
const spelling = word => word[state.traditional ? 'traditional' : 'simplified'];
const lessonDialogues = [[
  ['老师', '同学们，欢迎你们回来上课。'],
  ['学生', '老师好！'],
  ['老师', '你们放假的时候做了什么？'],
  ['友朋', '上午我在家练习写字，下午我去游泳。'],
  ['张莉', '我天天在家写书法，也跟爸爸下棋。'],
  ['老师', '很好！很有意思！我们现在开始上课吧！'],
  ['大文', '老师，我们今天会玩游戏吗？'],
  ['老师', '等一下。请先打开课本，大家跟我一起念。']
], [
  ['张莉', '妈妈，我回来了。'],
  ['妈妈', '你回来了，今天在学校怎么样？'],
  ['张莉', '我很开心！上体育课的时候，我跑得最快。'],
  ['妈妈', '太好了！你累不累？饿不饿？'],
  ['张莉', '我很累，也很饿。'],
  ['张莉', '要，我想先吃饼干，再做功课。今天老师叫我们读一本书。'],
  ['妈妈', '那么，吃了饼干，我们再一起看书。'],
  ['张莉', '好，我先去洗手。']
], [
  ['爸爸', '你要买什么？'],
  ['文文', '我要买铅笔、蜡笔和笔记本。'],
  ['爸爸', '你自己选，不要买太贵的。'],
  ['文文', '爸爸，我还想买这个蓝色的背包。'],
  ['爸爸', '这个背包卖79块，太贵了。'],
  ['文文', '爸爸，你看，那个黄色的背包卖58块，又便宜又好看。'],
  ['爸爸', '好，一共多少钱？'],
  ['文文', '一个背包58块、两盒蜡笔20块、三本笔记本12块、十枝铅笔9块，一共99块，不到100块钱。']
], [
  ['妈妈', '下个星期天是你的生日，你想做什么？'],
  ['张莉', '我想请朋友来家里玩，可以吗？'],
  ['妈妈', '可以，我们要准备一些吃的东西。'],
  ['张莉', '如果有炸鸡和洋芋片，就太好了！'],
  ['妈妈', '你们要喝什么饮料？'],
  ['张莉', '汽水或是可乐。妈妈，能不能帮我们做春卷和珍珠奶茶？'],
  ['妈妈', '好，我还可以准备一点沙拉。'],
  ['张莉', '谢谢妈妈。别忘了还要买草莓蛋糕。']
]];

function node(tag, text, className) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (className) el.className = className;
  return el;
}

function button(text, click, className) {
  const el = node('button', text, className);
  el.type = 'button';
  el.addEventListener('click', click);
  return el;
}

function chinese(word) {
  const el = node('span', spelling(word), 'word');
  el.lang = language();
  return el;
}

function speak(text, locale, rate, notice) {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    notice.textContent = '这个浏览器不支持朗读。 Speech is unavailable in this browser.';
    return;
  }
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = locale;
  speech.rate = rate;
  const voices = speechSynthesis.getVoices();
  const voice = voices.find(v => v.lang.replace('_','-').toLowerCase() === speech.lang.toLowerCase())
    || voices.find(v => /^(zh|cmn)([-_]|$)/i.test(v.lang) && !/yue|cantonese/i.test(v.name));
  if (!voice && voices.length) {
    notice.textContent = '请启用普通话语音。 Enable a Mandarin voice to use audio.';
    return;
  }
  if (voice) speech.voice = voice;
  speech.onerror = event => {
    if (!['interrupted','canceled'].includes(event.error)) {
      notice.textContent = '无法播放。请检查设备的普通话语音。 Check your device’s Mandarin voice.';
    }
  };
  notice.textContent = '';
  speechSynthesis.cancel();
  speechSynthesis.speak(speech);
}

function flashcard() {
  const word = words()[state.card];
  const stage = node('div', undefined, 'stage card-stage');
  const notice = node('p', '', 'notice hint');
  notice.setAttribute('role', 'status');
  const flip = button('', () => {
    state.cardBack = !state.cardBack;
    drawFace(true);
  }, 'flip-card');
  const face = node('span', undefined, 'card-face');
  const prompt = node('span', undefined, 'flip-prompt');
  function drawFace(animate = false) {
    flip.dataset.side = state.cardBack ? 'back' : 'front';
    face.classList.remove('is-flipping');
    if (state.cardBack) {
      const pinyin = node('span', word.pinyin, 'card-pinyin');
      pinyin.lang = 'zh-Latn-pinyin';
      const english = node('span', word.english, 'gloss');
      english.lang = 'en';
      face.replaceChildren(pinyin, english);
      prompt.textContent = '点击看汉字 · Flip to Chinese';
    } else {
      face.replaceChildren(chinese(word));
      prompt.textContent = '点击翻卡 · Flip card';
    }
    if (animate) {
      requestAnimationFrame(() => face.classList.add('is-flipping'));
    }
  }
  flip.append(node('span', `${state.card + 1} / ${words().length}`, 'meta'), face, prompt);
  drawFace();
  stage.append(flip);
  const audio = node('div', undefined, 'group audio-controls');
  audio.append(button('朗读 Listen', () => speak(spelling(word), language(), 0.92, notice)), button('慢速 Slow', () => speak(spelling(word), language(), 0.66, notice)));
  const controls = node('div', undefined, 'bottom');
  for (const [label, delta] of [['上一个 Previous', -1], ['下一个 Next', 1]]) {
    const nav = button(label, () => {
      state.card += delta;
      state.cardBack = false;
      render();
      const nextControls = $('activity').querySelectorAll('.bottom button');
      const preferred = nextControls[delta === 1 ? 1 : 0];
      (preferred.disabled ? nextControls[delta === 1 ? 0 : 1] : preferred).focus();
    });
    nav.disabled = state.card + delta < 0 || state.card + delta >= words().length;
    controls.append(nav);
  }
  $('activity').append(stage, audio, controls, notice);
}

function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function startQuiz(list = words()) {
  const meanings = [...new Set(words().map(word => word.english))];
  const questions = shuffled(list).map(word => ({
    word,
    options: shuffled([word.english, ...shuffled(meanings.filter(value => value !== word.english)).slice(0, 3)])
  }));
  state.quiz = { questions, index: 0, selection: null, missed: [] };
  render();
}

function quizView() {
  const q = state.quiz;
  if (q.index === q.questions.length) {
    const box = node('div', undefined, 'stage');
    const title = node('h2', `完成！ ${q.questions.length - q.missed.length} / ${q.questions.length} correct`);
    title.tabIndex = -1;
    const actions = node('div', undefined, 'group');
    actions.append(button('再测一次 Restart', () => startQuiz(), 'primary'));
    if (q.missed.length) actions.append(button('重试错题 Retry missed words', () => startQuiz(q.missed)));
    box.append(title, actions);
    $('activity').append(box);
    if (q.missed.length) {
      const list = node('ul', undefined, 'review');
      q.missed.forEach(word => list.append(node('li', `${spelling(word)} · ${word.pinyin} · ${word.english}`)));
      $('activity').append(node('h2', '错题 Review missed words', 'notice'), list);
    }
    title.focus();
    return;
  }
  const {word, options} = q.questions[q.index];
  const box = node('div', undefined, 'stage');
  box.append(node('p', `${q.index + 1} / ${q.questions.length}`, 'meta'), chinese(word), node('p', '选出正确的英文意思 · Choose the meaning'));
  const choices = node('div', undefined, 'options');
  options.forEach(value => {
    const choice = button(value, () => {
      q.selection = value;
      if (value !== word.english) q.missed.push(word);
      render();
      $('activity').querySelector('.primary').focus();
    }, 'option');
    if (q.selection !== null) {
      choice.disabled = true;
      if (value === word.english) choice.classList.add('correct');
      if (value === q.selection && value !== word.english) choice.classList.add('wrong');
    }
    choices.append(choice);
  });
  $('activity').append(box, choices);
  if (q.selection !== null) {
    const feedback = node('p', q.selection === word.english ? '答对了！ Correct!' : `正确答案 · Correct answer: ${word.english}`, 'hint');
    feedback.setAttribute('role','status');
    const controls = node('div', undefined, 'bottom');
    controls.append(feedback, button(q.index + 1 === q.questions.length ? '看成绩 Results' : '下一题 Next', () => {
      q.index++;
      q.selection = null;
      render();
      $('activity').querySelector('.option')?.focus();
    }, 'primary'));
    $('activity').append(controls);
  }
}

function lessonImage() {
  const image = node('img', undefined, 'lesson-image');
  image.src = `./lesson-texts/lesson-${state.chapter + 1}.png`;
  image.alt = `第${state.chapter + 1}课《${chapters[state.chapter].title}》课本截图`;
  return image;
}

function chapterAudio() {
  const title = chapters[state.chapter].title;
  const base = 'https://drive.google.com/file/d/' + textbookRecordingIds[state.chapter];
  const panel = node('div', undefined, 'chapter-audio');
  const player = node('div');
  const open = node('a', '在新窗口打开音频 · Open audio');
  open.href = base + '/view';
  open.target = '_blank';
  open.rel = 'noopener';
  const play = button('打开课文播放器 · Open player', () => {
    const frame = node('iframe', undefined, 'recording-player');
    frame.title = `《${title}》课本朗读播放器`;
    frame.allow = 'autoplay';
    frame.src = base + '/preview';
    player.replaceChildren(frame);
    play.hidden = true;
    frame.focus();
  }, 'primary');
  const tools = node('div', undefined, 'group');
  tools.append(play, open);
  panel.append(node('h3', '课本朗读 · Textbook audio'), tools, player);
  return panel;
}

const readingQuestions = [
  [
    [
      "老师问大家什么时候做了什么？",
      "放假的时候",
      "上课的时候",
      "吃饭的时候"
    ],
    [
      "友朋上午在哪里练习写字？",
      "在家",
      "在学校",
      "在游泳池"
    ],
    [
      "友朋下午做了什么？",
      "游泳",
      "下棋",
      "玩游戏"
    ],
    [
      "张莉天天练习什么？",
      "写书法",
      "游泳",
      "唱歌"
    ],
    [
      "谁跟张莉下棋？",
      "爸爸",
      "老师",
      "友朋"
    ],
    [
      "大文想在课上做什么？",
      "玩游戏",
      "画画",
      "下棋"
    ],
    [
      "老师请大家先打开什么？",
      "课本",
      "书包",
      "窗户"
    ],
    [
      "打开课本以后，大家要做什么？",
      "跟老师一起念",
      "自己写字",
      "跟同学下棋"
    ]
  ],
  [
    [
      "张莉回家后跟谁说话？",
      "妈妈",
      "爸爸",
      "老师"
    ],
    [
      "张莉在哪一节课跑步？",
      "体育课",
      "中文课",
      "音乐课"
    ],
    [
      "张莉为什么开心？",
      "她跑得最快",
      "她跳得最高",
      "她写得最好"
    ],
    [
      "回家时，张莉觉得怎么样？",
      "又累又饿",
      "很冷也很累",
      "很热也很渴"
    ],
    [
      "做功课以前，张莉想吃什么？",
      "饼干",
      "蛋糕",
      "春卷"
    ],
    [
      "老师叫大家做什么功课？",
      "读一本书",
      "写一篇日记",
      "画一张图"
    ],
    [
      "吃了饼干，谁要跟张莉一起看书？",
      "妈妈",
      "老师",
      "同学"
    ],
    [
      "对话最后，张莉说要先做什么？",
      "洗手",
      "换衣服",
      "打开课本"
    ]
  ],
  [
    [
      "一开始，文文想买哪三样东西？",
      "铅笔、蜡笔和笔记本",
      "铅笔、书包和课本",
      "蜡笔、尺和橡皮"
    ],
    [
      "爸爸让谁选东西？",
      "文文自己",
      "店员",
      "妈妈"
    ],
    [
      "爸爸为什么不想买蓝色的背包？",
      "太贵了",
      "太小了",
      "太重了"
    ],
    [
      "蓝色背包卖多少钱？",
      "79块",
      "58块",
      "99块"
    ],
    [
      "文文觉得哪个背包又便宜又好看？",
      "黄色的",
      "蓝色的",
      "红色的"
    ],
    [
      "文文买了几盒蜡笔？",
      "两盒",
      "三盒",
      "十盒"
    ],
    [
      "文文买的十枝铅笔一共多少钱？",
      "9块",
      "12块",
      "20块"
    ],
    [
      "带100块钱买完这些东西，还剩多少钱？",
      "1块",
      "9块",
      "10块"
    ]
  ],
  [
    [
      "张莉的生日是什么时候？",
      "下个星期天",
      "这个星期六",
      "下个星期五"
    ],
    [
      "张莉想请谁来过生日？",
      "朋友",
      "老师",
      "表哥"
    ],
    [
      "张莉想在哪里开生日会？",
      "在家里",
      "在学校",
      "在公园"
    ],
    [
      "张莉一开始想吃哪两样东西？",
      "炸鸡和洋芋片",
      "春卷和沙拉",
      "饼干和蛋糕"
    ],
    [
      "妈妈问大家要喝什么，张莉先说了什么？",
      "汽水或是可乐",
      "牛奶或是果汁",
      "茶或是水"
    ],
    [
      "张莉请妈妈帮忙做什么？",
      "春卷和珍珠奶茶",
      "炸鸡和草莓蛋糕",
      "沙拉和洋芋片"
    ],
    [
      "妈妈说还可以准备什么？",
      "沙拉",
      "面条",
      "饺子"
    ],
    [
      "最后，张莉提醒妈妈买什么？",
      "草莓蛋糕",
      "巧克力蛋糕",
      "草莓冰淇淋"
    ]
  ]
];

function readingQuiz() {
  const panel = node('section', undefined, 'chapter-audio');
  panel.append(node('h2', `第${state.chapter + 1}课《${chapters[state.chapter].title}》课文小测`));
  const form = node('form');
  const questions = readingQuestions[state.chapter];
  const feedback = [];
  questions.forEach(([prompt, ...choices], i) => {
    const group = node('fieldset');
    group.append(node('legend', (i + 1) + '. ' + prompt));
    for (const choice of shuffled(choices)) {
      const label = node('label');
      label.style.display = 'block';
      const radio = node('input');
      radio.type = 'radio';
      radio.name = 'reading-' + i;
      radio.value = choice;
      radio.required = true;
      label.append(radio, ' ' + choice);
      group.append(label);
    }
    const result = node('p');
    feedback.push(result);
    group.append(result);
    form.append(group);
  });
  const submit = node('button', '检查答案 · Check answers', 'primary');
  submit.type = 'submit';
  const score = node('p');
  score.setAttribute('role', 'status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = new FormData(form);
    let correct = 0;
    questions.forEach(([, answer], i) => {
      const match = answers.get('reading-' + i) === answer;
      if (match) correct++;
      feedback[i].textContent = match ? '答对了！' : '正确答案：' + answer;
    });
    score.textContent = '得分：' + correct + ' / ' + questions.length;
  });
  form.addEventListener('change', () => {
    feedback.forEach(result => { result.textContent = ''; });
    score.textContent = '';
  });
  form.append(submit, score);
  panel.append(form);
  return panel;
}

function dialogueView() {
  const activity = $('activity');
  activity.append(node('h2', chapters[state.chapter].title), chapterAudio());
  const list = node('ul', undefined, 'dialogue-list');
  const notice = node('p', '', 'notice hint');
  notice.setAttribute('role', 'status');
  lessonDialogues[state.chapter].forEach(([speaker, text], index) => {
    const row = node('li', undefined, 'dialogue-line');
    const line = node('p', undefined, 'dialogue-text');
    line.append(node('strong', speaker + '：', 'dialogue-speaker'), text);
    const listen = button('朗读', () => speak(text, 'zh-CN', 0.82, notice));
    listen.setAttribute('aria-label', `朗读第 ${index + 1} 句，${speaker}`);
    row.append(line, listen);
    list.append(row);
  });
  const source = node('details', undefined, 'lesson-source');
  source.append(node('summary', '课本截图 · Textbook image'), lessonImage());
  activity.append(list, notice, source);
}

function render() {
  const url = new URL(window.location.href);
  if (['dialogue', 'reading-quiz'].includes(state.mode)) {
    url.searchParams.set('view', state.mode);
    url.searchParams.set('chapter', state.chapter + 1);
  } else if (['dialogue', 'reading-quiz'].includes(url.searchParams.get('view'))) {
    url.searchParams.delete('view');
    url.searchParams.set('chapter', state.chapter + 1);
  }
  if (url.href !== window.location.href) history.replaceState(null, '', url);
  [...$('chapters').children].forEach((el, i) => el.setAttribute('aria-pressed', i === state.chapter));
  for (const key of ['cards', 'quiz', 'dialogue', 'reading-quiz']) {
    $(key).setAttribute('aria-pressed', key === state.mode);
  }
  $('script').hidden = ['dialogue', 'reading-quiz'].includes(state.mode);
  $('script').textContent = state.traditional ? '繁體' : '简体';
  $('script').setAttribute('aria-label', state.traditional ? '繁體，切换简体' : '简体，切换繁體');
  $('activity').replaceChildren();
  if (state.mode === 'cards') flashcard();
  else if (state.mode === 'quiz') quizView();
  else if (state.mode === 'reading-quiz') $('activity').append(readingQuiz());
  else dialogueView();
}

chapters.forEach((chapter, index) => {
  const tab = button('', () => {
    if (state.chapter === index) return;
    if (state.mode === 'dialogue') {
      window.speechSynthesis?.cancel();
    }
    state.chapter = index;
    state.card = 0;
    state.cardBack = false;
    if (state.mode === 'quiz') startQuiz();
    else render();
  });
  tab.append(node('strong', `第${index + 1}课 · ${chapter.title}`), node('small', `${chapter.english} · ${chapter.words.length}`));
  $('chapters').append(tab);
});
$('cards').onclick = () => {
  if (state.mode === 'cards') return;
  if (state.mode === 'dialogue') window.speechSynthesis?.cancel();
  state.mode = 'cards';
  state.cardBack = false;
  render();
};
$('quiz').onclick = () => {
  if (state.mode === 'quiz') return;
  if (state.mode === 'dialogue') window.speechSynthesis?.cancel();
  state.mode = 'quiz';
  startQuiz();
};
$('dialogue').onclick = () => {
  if (state.mode === 'dialogue') return;
  state.mode = 'dialogue';
  render();
};
$('quiz').textContent = '词汇小测 Vocabulary Quiz';
const readingTab = button('课文小测 Reading Quiz', () => {
  if (state.mode === 'reading-quiz') return;
  if (state.mode === 'dialogue') window.speechSynthesis?.cancel();
  state.mode = 'reading-quiz';
  render();
});
readingTab.id = 'reading-quiz';
$('dialogue').after(readingTab);
$('script').onclick = () => { state.traditional = !state.traditional; render(); };
render();
