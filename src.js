import { extraQuizQuestions } from './extra-quiz-questions';
import { lookupWord } from './reading-dictionary';
import { semesterOne } from './semester-one';
import { irregularVerbs } from './irregular-verbs';
import { createClient } from '@supabase/supabase-js';
import 'lucide-static/font/lucide.css';
import { lessons as supplementalLessons } from './lessons';
import { globalSuccess10 } from './global-success-10';
import { grammarQuestions } from './grammar';
import { normalizeAnswer, practiceGames, speakEnglish } from './practice-games';
import { extraExamples, moreExamples, passivePatterns } from './grammar-examples';
import { tenseLessons } from './tense-lessons';
import { extraVocabulary, vocabularyDetails } from './vocabulary-details';
import './style.css';

const grade=10;
const vocabularyLessons=[...globalSuccess10,...supplementalLessons.filter(item=>item.grade===grade)];
const lessons=[...tenseLessons,vocabularyLessons.find(item=>item.id==='passive')];
const tenseHints = [
  ['work','study','not eat','you / play','open'],
  ['read','wait','play','not work','you / do'],
  ['visit','go','not buy','she / call','be'],
  ['sort','cook','wait','not listen','you / do'],
  ['finish','see','since / for','since / for','not receive']
];
semesterOne.tenses.questions.push(...tenseLessons.slice(0,5).flatMap((item,index)=>item.exercises.map(
  ({prompt,answers,explanation},question)=>[
    prompt.replace('_____','_____ ('+tenseHints[index][question]+')'),
    [answers[0]],explanation,item.title
  ]
)));

const app = document.querySelector('#app');
const { VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: key } = import.meta.env;
const db = url && key ? createClient(url, key) : null;
const icon = name => '<i class="icon icon-' + name + '" aria-hidden="true"></i>';
const modes = { quiz: 'Kiểm tra', ...Object.fromEntries(Object.entries(practiceGames).map(([key,value])=>[key,value.title])), review: 'Ôn tập các thì' };
const localKey = 'lingo-bloom-attempts';
const readLocal = () => {
  try { return JSON.parse(localStorage.getItem(localKey) || '[]'); }
  catch { return []; }
};
const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function shuffle(values) {
  const result=[...values];
  for (let i=result.length-1;i>0;i--) {
    const other=Math.floor(Math.random()*(i+1));
    [result[i],result[other]]=[result[other],result[i]];
  }
  return result;
}
const siteName = 'Học tiếng Anh cùng Nữ Thúy Hằng';
const notebookKey = 'lingo-bloom-notebook';
const readNotebook = () => {
  try {
    const entries = JSON.parse(localStorage.getItem(notebookKey) || '[]');
    return new Set(Array.isArray(entries) ? entries : []);
  } catch { return new Set(); }
};
const wordBank = vocabularyLessons.flatMap(lesson=>[
  ...lesson.items.map(([en,vi,example],index)=>({ en, vi, example, ...vocabularyDetails[lesson.id][index] })),
  ...(extraVocabulary[lesson.unit-1] ?? [])
].map(word=>({ ...word, key:JSON.stringify([lesson.id,word.en]), lesson })));
let vocabularyView='list', vocabularySource=vocabularyLessons[0].id, cardIndex=0, cardFlipped=false;
let page = 'home', lesson = lessons[0], game, session, attempts = readLocal(), timer, authMode = 'login';
const pendingPrefix = 'lingo-bloom-pending:';
const pendingRows = userId => {
  const prefix = pendingPrefix + userId + ':';
  return Object.keys(localStorage)
    .filter(key => key.startsWith(prefix))
    .map(key => [key, JSON.parse(localStorage.getItem(key))]);
};
const nav = [['home','book-open','Bài học'],['games','gamepad-2','Trò chơi'],['vocabulary','notebook-pen','Từ vựng'],['reader','book-open','Đọc & tra từ']];

function navigate(next) {
  clearInterval(timer);
  if (!['game', 'result'].includes(next)) game = null;
  page = next;
  render();
  window.scrollTo(0,0);
}

function lessonCards(play = false) {
  return '<div class="cards">' + lessons.map((l,index) => `
    <button class="lesson-card" ${play?'data-play':'data-lesson'}="${index}">
      <span class="tile ${l.color}">${icon(l.icon)}</span>
      <span class="lesson-card-copy"><small>${l.topic}</small><strong>${l.title}</strong></span>
      ${icon('arrow-right')}
    </button>`).join('') + '</div>';
}
const tenseReviewId='tense-review-10';

let examPractice;

function startExamPractice(kind) {
  examPractice={kind,index:0,score:0,sequence:[],result:null};
  resetExamQuestion();
  navigate('exam-practice');
}

function resetExamQuestion() {
  const {kind,index}=examPractice;
  const [,answers]=semesterOne[kind].questions[index];
  const choices=shuffle(answers.map((_,position)=>position));
  examPractice.choices=choices.every((choice,position)=>choice===position)?[...choices.slice(1),choices[0]]:choices;
  examPractice.sequence=[];
  examPractice.result=null;
}

function checkExamAnswer(correct) {
  examPractice.result=correct;
  if (correct) examPractice.score++;
  render();
  document.querySelector('[data-exam-next]').focus();
}

const normalizeExamAnswer = value => value.normalize('NFKC').toLowerCase().trim()
  .replace(/[’‘]/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ');

function renderExam() {
  const back=`<button class="text-btn back" data-page="${page==='exam'?'home':'exam'}">${icon('arrow-left')} ${page==='exam'?'Bài học':'Ôn thi cuối kỳ 1'}</button>`;
  if (page==='exam') return `${back}<div class="intro"><h1>Ôn thi cuối kỳ 1</h1><p>Luyện từng dạng theo đề cương Tiếng Anh 10.</p></div>
    <div class="cards">${Object.entries(semesterOne).map(([kind,section])=>`<button class="lesson-card" data-exam-kind="${kind}">
      <span class="tile mint">${icon('clipboard-check')}</span><span class="lesson-card-copy"><strong>${section.title}</strong><small>${section.questions.length} câu</small></span>${icon('arrow-right')}</button>`).join('')}</div>`;
  const {kind,index,result,sequence,choices,score}=examPractice;
  const section=semesterOne[kind];
  const final=index===section.questions.length;
  if (final) return `${back}<article class="panel result"><h1>${section.title}</h1>
    <div class="score">${score}/${section.questions.length}</div>
    <div class="actions"><button class="primary" data-exam-kind="${kind}">Làm lại dạng này</button>
    <button class="outline" data-page="exam">Chọn dạng khác</button></div></article>`;
  const [prompt,answers,reason,hint]=section.questions[index];
  const ordering=kind==='order';
  const multiple=kind==='vocabulary';
  return `${back}<div class="intro"><h1>${section.title}</h1><p>${section.intro}</p></div>
    <article class="panel exam-panel"><div class="game-meta"><span>Câu ${index+1}/${section.questions.length}</span></div>
    ${hint?`<p>${hint}</p>`:''}<h2 lang="${ordering?'vi':'en'}">${escapeHTML(prompt)}</h2>
    ${result===null?(ordering?`
      <ol class="exam-sequence" aria-label="Thứ tự đã chọn">${sequence.map(i=>`<li><button class="outline" data-exam-remove="${i}" lang="en">${escapeHTML(answers[i])}</button></li>`).join('')}</ol>
      <div class="exam-options">${choices.filter(i=>!sequence.includes(i)).map(i=>`<button class="outline" data-exam-add="${i}" lang="en">${escapeHTML(answers[i])}</button>`).join('')}</div>
      <button class="primary" data-exam-check ${sequence.length===answers.length?'':'disabled'}>Kiểm tra</button>`:
      ` ${multiple?`<div class="answers">${choices.map((choice,index)=>renderAnswer(answers[choice],choice,index,0,null,'data-exam-option')).join('')}</div>`:`<form class="practice-form" data-exam-text><label for="exam-answer">Câu trả lời</label>
        <input id="exam-answer" name="answer" lang="en" autocomplete="off" spellcheck="false" required>
        <button class="primary" type="submit">Kiểm tra</button></form>`}`):`
      <div role="status" class="quiz-feedback with-reason"><p><strong>${result?'✓ Chính xác':'× Chưa đúng'}</strong></p>
      ${ordering?`<ol lang="en">${answers.map(line=>`<li>${escapeHTML(line)}</li>`).join('')}</ol>`:
        `<p lang="en">${escapeHTML(answers[0])}</p>`}
      <p>${reason}</p></div>
      <button class="primary" data-exam-next>${index+1===section.questions.length?'Xem kết quả':'Câu tiếp theo'}</button>`}
    </article>`;
}

function studyProgress(completed) {
  const total=pathStepKeys.length;
  const done=pathStepKeys.filter(key=>completed.has(key)).length;
  const percent=done*100/total;
  const label=percent.toLocaleString('vi-VN',{maximumFractionDigits:1})+'%';
  return `<div class="banner-progress">
    <div class="progress-frame" role="progressbar" aria-label="Tiến độ học" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" aria-valuetext="${label}, ${done} trên ${total} bước đã hoàn thành" style="--completion:${percent}%">
      <div class="progress-track" aria-hidden="true">
        <span class="progress-stars">✦</span><span class="progress-fill"></span>
        <span class="progress-percent">${label}</span><span class="progress-percent progress-percent-light">${label}</span>
      </div>
    </div>
  </div>`;
}

const pathSteps=[
  {title:'Lý thuyết', icon:'book-open'},
  {title:'Ví dụ', icon:'volume-2'},
  {title:'Luyện nhanh', icon:'zap', mode:'quiz'},
  {title:'Xếp câu', icon:'list-ordered', mode:'sentence'},
  {title:'Kiểm tra', icon:'trophy', mode:'quiz'}
];
const pathTopics=[lessons.at(-1),...tenseLessons];
const pathStepKeys=pathTopics.flatMap(item=>pathSteps.map((_,step)=>item.id+':'+step));
const pathStorageKey='nth-grammar-path';
let studyStep=null;
let studyExample=null;
let passiveExampleSet=0;

function drawExampleIndex(topic,count) {
  const key='nth-example-history:'+topic;
  const previous=localStorage.getItem(key)?.split(',').map(Number) ?? [];
  const shown=previous.filter(index=>Number.isInteger(index) && index>=0 && index<count);
  const options=Array.from({length:count},(_,index)=>index);
  const unseen=options.filter(index=>!shown.includes(index));
  const last=shown.at(-1);
  const next=shuffle(unseen.length?unseen:options.filter(index=>index!==last))[0];
  localStorage.setItem(key,[...(unseen.length?shown:[]),next].join(','));
  return next;
}

function drawStudyExample() {
  const examples=[
    ...lesson.items.map(([,meaning,sentence])=>[sentence,meaning]),
    ...extraExamples[lesson.id].flat(),
    ...moreExamples[lesson.id]
  ];
  studyExample=examples[drawExampleIndex(lesson.id,examples.length)];
}

function openStudyLesson(step) {
  studyStep=step;
  if (step!==0) drawStudyExample();
  if (step!==1 && lesson.id==='passive') {
    passiveExampleSet=drawExampleIndex('passive-theory',passivePatterns[0].length-1);
  }
  navigate('lesson');
}

function pathCompletion() {
  try {
    const stored=JSON.parse(localStorage.getItem(pathStorageKey) || '[]');
    return new Set(Array.isArray(stored)?stored:[]);
  } catch { return new Set(); }
}

function completePathStep(step) {
  const completed=pathCompletion();
  completed.add(lesson.id+':'+step);
  localStorage.setItem(pathStorageKey,JSON.stringify([...completed]));
}

function openPathStep(index, step) {
  lesson=lessons[index];
  const activity=pathSteps[step];
  if (activity.mode) start(activity.mode,step);
  else openStudyLesson(step);
}

function tensePath(completed) {
  const next=pathStepKeys.find(key=>!completed.has(key));
  const reviewDone=attempts.some(attempt=>attempt.lesson_id===tenseReviewId);
  return `<section class="grammar-path" aria-label="Bài học ngữ pháp">
    <div class="path-topics">${pathTopics.map((item,number)=>`<section class="path-topic" aria-labelledby="path-title-${number}">
      <header class="path-topic-header"><span>Chủ đề ${number+1}</span><h3 id="path-title-${number}">${item.title}</h3><p lang="en">${item.english ?? 'Passive voice'}</p></header>
      <ol class="path-nodes">${pathSteps.map((step,index)=>{
        const key=item.id+':'+index;
        const done=completed.has(key);
        return `<li><button type="button" class="path-node ${done?'path-done':''} ${next===key?'path-current':''}" data-path-lesson="${lessons.indexOf(item)}" data-path-step="${index}" ${next===key?'aria-current="step"':''}>
          <span class="path-circle">${icon(done?'check':step.icon)}</span><span>${step.title}</span>
          ${done?'<span class="sr-only">Đã hoàn thành</span>':next===key?'<small>Bước tiếp theo</small>':''}
        </button></li>`;
      }).join('')}</ol>
    </section>`).join('')}</div>
    <div class="path-extras">
      <button class="lesson-card" data-page="irregular"><span class="tile lilac">${icon('list')}</span><span class="lesson-card-copy"><strong>Động từ bất quy tắc</strong><small>V1 · V2 · V3</small></span>${icon('arrow-right')}</button>
      <button class="lesson-card" data-page="exam"><span class="tile lilac">${icon('clipboard-check')}</span><span class="lesson-card-copy"><strong>Ôn thi cuối kỳ 1</strong><small>Chia động từ · Viết lại · Xếp câu · Từ vựng</small></span>${icon('arrow-right')}</button>
      <button class="lesson-card" data-review><span class="tile lilac">${icon(reviewDone?'check':'trophy')}</span><span class="lesson-card-copy"><strong>Ôn tập các thì</strong><small>10 câu · 7 chủ đề</small></span>${icon('arrow-right')}</button>
    </div>
  </section>`;
}

function modeCards() {
  return `<div class="game-cards">${Object.entries(practiceGames).map(([mode,item])=>`
    <button class="mode-card" data-pick="${mode}">
      <span class="tile ${item.color}">${icon(item.icon)}</span>
      <span><strong>${item.title}</strong><small>${item.description}</small></span>
      ${icon('arrow-right')}
    </button>`).join('')}</div>`;
}
function render() {
  const active = {'vocabulary-practice':'vocabulary',lesson:'home',irregular:'home',exam:'home','exam-practice':'home',game:game?.mode==='review'||game?.pathStep!=null?'home':'games',result:game?.mode==='review'||game?.pathStep!=null?'home':'games',pick:'games'}[page] || page;
  app.innerHTML = `<header class="topbar"><div class="topbar-inner">
    <button class="brand" data-page="home"><span>${icon('book-open')}</span><strong>${siteName}</strong></button>
    <nav aria-label="Điều hướng chính">${nav.map(([id,i,label])=>`<button class="${active===id?'active':''}" ${active===id?'aria-current="page"':''} data-page="${id}">${icon(i)}<span>${label}</span></button>`).join('')}</nav>
    <button class="account" data-page="auth">${icon('user-round')} <span>${session?'Tài khoản':'Đăng nhập'}</span></button>
    </div></header><main id="content">${content()}</main>`;
}
function vocabularyCards() {
  const saved=readNotebook();
  return vocabularySource==='saved'
    ? wordBank.filter(word=>saved.has(word.key))
    : wordBank.filter(word=>word.lesson.id===vocabularySource);
}

const vocabularyMistakesKey='nth-vocabulary-mistakes';
let vocabularyPractice;

function readVocabularyMistakes() {
  try {
    const stored=JSON.parse(localStorage.getItem(vocabularyMistakesKey) || '[]');
    return new Map(stored);
  } catch { return new Map(); }
}

function startVocabularyPractice(reviewOnly) {
  const words=vocabularyCards();
  const mistakes=readVocabularyMistakes();
  const targets=reviewOnly ? words.filter(word=>mistakes.has(word.key)) : words;
  const queue=shuffle(targets).slice(0,5).map(word=>({
    word, reverse:mistakes.get(word.key)===true
  }));
  if (!queue.length) return;
  vocabularyPractice={words,queue,retries:[],total:queue.length,mastered:0,review:reviewOnly};
  prepareVocabularyQuestion();
  navigate('vocabulary-practice');
  document.querySelector('[data-vocab-question]').focus();
}

function prepareVocabularyQuestion() {
  const practice=vocabularyPractice;
  practice.selected=null;
  const {word,reverse}=practice.queue[0];
  const field=reverse?'en':'vi';
  const seen=new Set([normalizeAnswer(word[field])]);
  const candidates=[...shuffle(practice.words),...shuffle(wordBank)];
  const options=candidates.filter(candidate=>{
    const answer=normalizeAnswer(candidate[field]);
    if (seen.has(answer) || normalizeAnswer(candidate.en)===normalizeAnswer(word.en) ||
        normalizeAnswer(candidate.vi)===normalizeAnswer(word.vi)) return false;
    seen.add(answer);
    return true;
  }).slice(0,3).map(candidate=>candidate[field]);
  practice.options=shuffle([word[field],...options]);
  practice.correct=practice.options.indexOf(word[field]);
}

function answerVocabularyQuestion(choice) {
  const practice=vocabularyPractice;
  if (practice.selected!==null) return;
  practice.selected=choice;
  const {word,reverse}=practice.queue[0];
  const mistakes=readVocabularyMistakes();
  if (choice===practice.correct) {
    practice.mastered++;
    mistakes.delete(word.key);
  } else {
    const retry={word,reverse:!reverse};
    practice.retries.push(retry);
    mistakes.set(word.key,retry.reverse);
  }
  localStorage.setItem(vocabularyMistakesKey,JSON.stringify([...mistakes]));
  render();
  document.querySelector('[data-vocab-next]').focus();
}

function advanceVocabularyQuestion() {
  const practice=vocabularyPractice;
  practice.queue.shift();
  if (!practice.queue.length && practice.retries.length) {
    practice.queue=shuffle(practice.retries);
    practice.retries=[];
    practice.review=true;
  }
  if (practice.queue.length) prepareVocabularyQuestion();
  render();
  document.querySelector('[data-vocab-question]').focus();
}

function renderVocabularyPractice() {
  const practice=vocabularyPractice;
  const back=`<button class="text-btn back" data-page="vocabulary">${icon('arrow-left')} Từ vựng</button>`;
  if (!practice.queue.length) return `${back}<article class="panel result">
    <h1 data-vocab-question tabindex="-1">Hoàn thành lượt luyện</h1>
    <p>Bạn đã trả lời đúng ${practice.total}/${practice.total} từ trong lượt này.</p>
    <div class="actions"><button class="primary" data-vocab-practice="unit">Luyện lượt mới</button></div>
  </article>`;
  const {word,reverse}=practice.queue[0];
  const {selected,correct,options}=practice;
  const wrong=selected!==null && selected!==correct;
  const escapedWord=word.en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const exampleParts=word.example.split(new RegExp(`(\\b${escapedWord}\\b)`,'gi'));
  const example=exampleParts.map((part,index)=>index%2?`<strong>${escapeHTML(part)}</strong>`:escapeHTML(part)).join('');
  return `${back}<div class="intro"><h1>Luyện từ vựng</h1></div>
    <article class="panel game-panel vocab-practice">
      <div class="game-meta"><span>Đã trả lời đúng ${practice.mastered}/${practice.total} từ</span></div>
      <div class="vocab-question-card ${practice.review?'is-review':''}">
        <div class="vocab-question-copy">
          ${practice.review?'<p class="vocab-review-label">Ôn từ vừa sai</p>':''}
          <p class="prompt">${reverse?'Chọn từ tiếng Anh phù hợp với nghĩa sau.':'Chọn nghĩa tiếng Việt của từ sau.'}</p>
          <h2 data-vocab-question tabindex="-1" lang="${reverse?'vi':'en'}">${escapeHTML(word[reverse?'vi':'en'])}</h2>
        </div>
        <img class="vocab-question-rabbit" src="/rabbit.webp" width="384" height="384" alt="">
      </div>
      <div class="answers">${options.map((text,index)=>renderAnswer(text,index,index,correct,selected,'data-vocab-answer')).join('')}</div>
      ${selected!==null?`<div class="quiz-feedback with-reason ${wrong?'vocab-feedback-wrong':'vocab-feedback-correct'}" role="status">
        <p><strong>${wrong?'× Chưa đúng':'✓ Chính xác'}</strong></p>
        <p><strong lang="en">${escapeHTML(word.en)}</strong> · ${escapeHTML(word.vi)}</p>
        <p lang="en">${example}</p>
        ${wrong?'<p>Từ này sẽ xuất hiện lại với dạng câu hỏi khác.</p>':''}
      </div>
      <button class="primary" data-vocab-next>${practice.queue.length>1?'Câu tiếp theo':practice.retries.length?'Ôn lại câu sai':'Xem kết quả'}</button>`:''}
    </article>`;
}


function openFlashcards(source) {
  vocabularyView='cards';
  vocabularySource=source;
  cardIndex=0;
  cardFlipped=false;
  navigate('vocabulary');
}

function wordDetails(word) {
  return `<span class="word-details"><span class="word-ipa" aria-label="Phiên âm Anh–Anh">/${escapeHTML(word.ipa)}/</span>
    <span class="word-type">${escapeHTML(word.type)}</span></span>`;
}

function renderWordList(words,saved,showTopic=false) {
  return `<ul class="notebook-list">${words.map(word=>{
    const index=wordBank.indexOf(word);
    const isSaved=saved.has(word.key);
    return `<li>
      <div>
        ${showTopic?`<small>${word.lesson.unit?`Unit ${word.lesson.unit} · `:''}${escapeHTML(word.lesson.title)}</small>`:''}
        <strong lang="en">${escapeHTML(word.en)}</strong>
        ${wordDetails(word)}
        <p>${escapeHTML(word.vi)}</p><p lang="en">${escapeHTML(word.example)}</p>
      </div>
      <div class="notebook-actions">
        <button class="icon-btn" data-word-audio="${index}" aria-label="Nghe chậm ${escapeHTML(word.en)}">${icon('volume-2')}</button>
        <button class="icon-btn" data-word-save="${index}" aria-pressed="${isSaved}" aria-label="Lưu từ ${escapeHTML(word.en)} vào sổ tay">${icon(isSaved?'bookmark-minus':'bookmark')}</button>
      </div>
    </li>`;
  }).join('')}</ul>`;
}

function renderVocabulary() {
  const saved=readNotebook();
  const savedWords=wordBank.filter(word=>saved.has(word.key));
  const notebook=vocabularyView==='notebook';
  const list=vocabularyView==='list';
  const tabs=`<div class="vocab-tabs" role="group" aria-label="Cách học từ vựng">
    <button class="outline" data-vocab-view="list" aria-pressed="${list}">Danh sách</button>
    <button class="outline" data-vocab-view="cards" aria-pressed="${vocabularyView==='cards'}">Flashcard</button>
    <button class="outline" data-vocab-view="notebook" aria-pressed="${notebook}">Sổ tay (${savedWords.length})</button>
  </div>`;
  const heading=`<div class="page-heading"><h1>Từ vựng</h1></div>${tabs}`;
  const status='<p id="vocab-status" role="status"></p>';
  if (notebook) return `${heading}
    <p class="vocab-note">Từ đã lưu được giữ trên trình duyệt này.</p>
    ${savedWords.length?`<button class="primary" data-vocab-saved>Ôn từ đã lưu ${icon('arrow-right')}</button>
      ${renderWordList(savedWords,saved,true)}`:'<p class="empty">Sổ tay chưa có từ nào. Bấm biểu tượng đánh dấu trong danh sách hoặc «Lưu từ» trên flashcard để thêm từ muốn ôn.</p>'}
    ${status}`;
  const cards=vocabularyCards();
  const word=cards[cardIndex];
  const controls=`<div class="vocab-controls"><label for="vocab-topic">Chọn Unit</label>
      <select id="vocab-topic">
        ${vocabularyLessons.map(item=>`<option value="${item.id}" ${vocabularySource===item.id?'selected':''}>${item.unit?`Unit ${item.unit} · `:''}${escapeHTML(item.title)}</option>`).join('')}
        ${savedWords.length?`<option value="saved" ${vocabularySource==='saved'?'selected':''}>Từ đã lưu</option>`:''}
      </select>
    </div>`;
  const mistakes=readVocabularyMistakes();
  const marked=cards.filter(word=>mistakes.has(word.key)).length;
  if (list) return `${heading}${controls}
    <div class="vocab-controls"><strong>${cards.length} từ và cụm từ</strong>
      <button class="outline" data-vocab-study>Ôn bằng flashcard ${icon('arrow-right')}</button>
      <button class="primary" data-vocab-practice="unit">Luyện từ vựng</button>
      ${marked?`<button class="outline" data-vocab-practice="mistakes">Ôn từ đã sai (${marked})</button>`:''}</div>
    ${renderWordList(cards,saved)}${status}`;
  return `${heading}${controls}
    ${word?`<div class="flashcard-deck">
      <p class="flashcard-count" aria-live="polite">Thẻ ${cardIndex+1}/${cards.length}</p>
      <button class="flashcard" data-card-flip aria-label="${escapeHTML(cardFlipped?word.vi+'. '+word.example:word.en)}. ${cardFlipped?'Lật về mặt tiếng Anh':'Lật thẻ để xem nghĩa'}">
        <span class="flashcard-side">${cardFlipped?'Nghĩa và ví dụ':'Tiếng Anh'}</span>
        <strong lang="${cardFlipped?'vi':'en'}">${escapeHTML(cardFlipped?word.vi:word.en)}</strong>
        ${wordDetails(word)}
        ${cardFlipped?`<span lang="en">${escapeHTML(word.example)}</span>`:''}
        <span class="flashcard-flip">${icon('rotate-ccw')} Lật thẻ</span>
      </button>
      <div class="actions flashcard-actions">
        <button class="outline" data-card-audio>${icon('volume-2')} Nghe</button>
        <button class="outline" data-card-save aria-pressed="${saved.has(word.key)}">${icon('bookmark')} ${saved.has(word.key)?'Đã lưu':'Lưu từ'}</button>
      </div>
      <div class="flashcard-nav">
        <button class="outline" data-card-move="-1" ${cardIndex===0?'disabled':''}>${icon('arrow-left')} Thẻ trước</button>
        <button class="primary" data-card-move="1" ${cardIndex===cards.length-1?'disabled':''}>Thẻ sau ${icon('arrow-right')}</button>
      </div>
    </div>`:'<p class="empty">Bộ thẻ này đang trống. Chọn chủ đề khác để học.</p>'}
    <p id="vocab-status" role="status"></p>`;
}

function passiveGuide() {
  return `<section class="panel passive-guide" aria-labelledby="passive-title">
    <h2 id="passive-title">Cách đổi sang câu bị động</h2>
    <ol>
      <li>Đưa tân ngữ của câu chủ động lên làm chủ ngữ.</li>
      <li>Chia <strong lang="en">be</strong> theo thì và chủ ngữ mới, rồi thêm quá khứ phân từ (V3).</li>
      <li>Thêm <strong><span lang="en">by</span> + người hoặc vật thực hiện</strong> khi thông tin đó quan trọng.</li>
    </ol>
    <dl>
      ${passivePatterns.map(([label,...examples])=>`<dt>${escapeHTML(label)}</dt><dd lang="en">${escapeHTML(examples[passiveExampleSet])}</dd>`).join('')}
    </dl>
  </section>`;
}

function irregularLesson() {
  return `<button class="text-btn back" data-page="home">${icon('arrow-left')} Bài học</button>
    <div class="intro"><h1>Động từ bất quy tắc</h1>
      <p><strong>V1</strong> là nguyên mẫu. <strong>V2</strong> dùng trong quá khứ đơn. <strong>V3</strong> dùng sau have/has trong hiện tại hoàn thành và sau be trong câu bị động.</p>
      <p lang="en">I wrote a letter yesterday. · I have written a letter. · The letter was written yesterday.</p>
      <p>V1 của <span lang="en">read</span> đọc /riːd/, còn V2 và V3 đọc /red/.</p></div>
    <label class="verb-search" for="verb-search">Tìm động từ hoặc nghĩa tiếng Việt</label>
    <input class="verb-search-input" id="verb-search" type="search" placeholder="Ví dụ: went, written, viết">
    <p id="verb-count" role="status">${irregularVerbs.length} động từ</p>
    <div class="verb-table"><table>
      <thead><tr><th scope="col">V1</th><th scope="col">V2</th><th scope="col">V3</th><th scope="col">Nghĩa</th></tr></thead>
      <tbody>${irregularVerbs.map(([base,past,participle,meaning])=>`<tr data-verb>
        <th scope="row" lang="en">${base}</th><td lang="en">${past}</td><td lang="en">${participle}</td><td>${meaning}</td>
      </tr>`).join('')}</tbody>
    </table></div>`;
}
const normalizeVerbSearch = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d');

app.addEventListener('input',event=>{
  if (event.target.id!=='verb-search') return;
  const query=normalizeVerbSearch(event.target.value.trim());
  let count=0;
  document.querySelectorAll('[data-verb]').forEach(row=>{
    row.hidden=![...row.cells].some(cell=>normalizeVerbSearch(cell.textContent).includes(query));
    if (!row.hidden) count++;
  });
  document.querySelector('#verb-count').textContent=count?count+' động từ':'Không tìm thấy động từ phù hợp.';
});

let readingText='';
let readingWord='';
let readingResult=null;
let readingRate=0.75;
const englishWord=/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g;

function renderReader() {
  let position=0;
  const passage=Array.from(readingText.matchAll(englishWord),match=>{
    const before=escapeHTML(readingText.slice(position,match.index));
    position=match.index+match[0].length;
    return before+`<button type="button" class="reader-word" data-reader-word="${escapeHTML(match[0])}">${escapeHTML(match[0])}</button>`;
  }).join('')+escapeHTML(readingText.slice(position));
  return `<div class="intro"><h1>Đọc &amp; tra từ</h1><p>Dán đoạn tiếng Anh, rồi bấm vào từ bạn muốn tra.</p></div>
    <form class="reader-form" data-reader-form>
      <label for="reader-text">Đoạn văn tiếng Anh</label>
      <textarea id="reader-text" name="passage" rows="5" maxlength="6000" required>${escapeHTML(readingText)}</textarea>
      <button class="primary" type="submit">Mở đoạn văn</button>
    </form>
    <small>Chỉ từ bạn bấm được gửi tới dịch vụ tra từ. Nghĩa dịch tự động có thể thay đổi theo ngữ cảnh.</small>
    ${readingText?`<div class="reader-layout"><div class="reader-passage" lang="en">${passage}</div>
      <div id="reader-lookup" class="panel reader-lookup" tabindex="-1">${renderLookup()}</div></div>`:''}`;
}

function renderLookup() {
  if (!readingWord) return '<p>Bấm một từ trong đoạn văn để xem cách đọc và nghĩa.</p>';
  const data=readingResult;
  return `<h2 lang="en">${escapeHTML(readingWord)}</h2>
    <div class="reader-audio">
      <button class="icon-btn" data-reader-speak aria-label="Phát âm ${escapeHTML(readingWord)}">${icon('volume-2')}</button>
      <label for="reader-rate">Tốc độ</label><select id="reader-rate">${[0.55,0.75,1].map(rate=>`<option value="${rate}" ${readingRate===rate?'selected':''}>${rate}×</option>`).join('')}</select>
    </div>
    <div aria-live="polite">${data?`
      ${data.ipa?`<p><strong>IPA:</strong> ${escapeHTML(data.ipa)}</p>`:''}
      ${data.type?`<p><strong>Từ loại:</strong> ${escapeHTML(data.type)}</p>`:''}
      <p><strong>Nghĩa tiếng Việt:</strong> ${data.vietnamese?escapeHTML(data.vietnamese):'Chưa tìm thấy bản dịch.'}</p>
      ${data.definition?`<p lang="en">${escapeHTML(data.definition)}</p>`:''}`:'<p>Đang tra từ…</p>'}</div>
    <p id="reader-audio-status" role="status"></p>`;
}

async function selectReaderWord(word) {
  readingWord=word;
  readingResult=null;
  const panel=document.querySelector('#reader-lookup');
  panel.innerHTML=renderLookup();
  if (matchMedia('(max-width: 720px)').matches) panel.scrollIntoView({block:'nearest'});
  const entry=wordBank.find(item=>item.en.toLowerCase()===word.toLowerCase());
  const result=entry?{ipa:'/'+entry.ipa+'/',type:entry.type,vietnamese:entry.vi}:await lookupWord(word);
  if (!panel.isConnected || readingWord!==word) return;
  readingResult=result;
  const output=document.createElement('div');
  output.innerHTML=renderLookup();
  panel.querySelector('[aria-live]').replaceWith(output.querySelector('[aria-live]'));
}

function content() {
  if (page==='home') {
    const completed=pathCompletion();
    return `<div class="lesson-heading">
    <img class="rabbit-mascot" src="/rabbit-nth.webp" width="800" height="600" fetchpriority="high" alt="Chú thỏ đeo kính đọc sách, bên cạnh bong bóng chữ nth">
  </div>${studyProgress(completed)}${tensePath(completed)}`;
  }
  if (page==='exam' || page==='exam-practice') return renderExam();
  if (page==='reader') return renderReader();
  if (page==='irregular') return irregularLesson();
  if (page==='games') return `<div class="page-heading"><h1>Trò chơi</h1></div>${modeCards()}`;
  if (page==='pick') return `<button class="text-btn back" data-page="games">${icon('arrow-left')} Trò chơi</button><div class="page-heading"><h1>${modes[game.mode]}</h1></div>${lessonCards(true)}`;
  if (page==='lesson') return `<button class="text-btn back" data-page="home">${icon('arrow-left')} Lộ trình</button>
    <div class="intro"><h1>${lesson.title}</h1><p>${studyStep===null?lesson.english ?? 'Passive voice':pathSteps[studyStep].title}</p></div>
    ${studyStep!==1 ? (lesson.forms?`<article class="panel tense-guide">
      <h2>Cách dùng</h2><p>${lesson.description}</p>
      <h2>Công thức</h2><dl>${['Khẳng định','Phủ định','Câu hỏi'].map((label,index)=>`<div><dt>${label}</dt><dd lang="en">${lesson.forms[index]}</dd></div>`).join('')}</dl>
      <p class="tense-tip">${lesson.tip}</p>
    </article>`:passiveGuide()) : ''}
    ${studyStep!==0 ? `<section><div class="section-heading"><h2>Ví dụ</h2></div>
      <div class="words"><article>
        <button class="icon-btn" data-speak aria-label="Nghe ví dụ">${icon('volume-2')}</button>
        <div><strong lang="en">${escapeHTML(studyExample[0])}</strong><small>${escapeHTML(studyExample[1])}</small></div>
      </article></div>
      <div class="actions"><button class="outline" data-next-example>Ví dụ khác ${icon('arrow-right')}</button></div>
    </section>` : ''}
    <p id="speech-status" role="status"></p>
    <div class="actions">${studyStep===null?`<button class="primary" data-start="quiz">Làm bài kiểm tra ${icon('arrow-right')}</button>`:
      `<button class="primary" data-study-finish>${studyStep===0?'Đã đọc · Xem ví dụ':'Đã học · Luyện nhanh'} ${icon('arrow-right')}</button>`}</div>`;
  if (page==='vocabulary') return renderVocabulary();
  if (page==='vocabulary-practice') return renderVocabularyPractice();
  if (page==='game') return renderGame();
  if (page==='result') return renderResult();
  return `<article class="panel auth"><h1>${session?'Tài khoản':authMode==='signup'?'Tạo tài khoản':'Đăng nhập'}</h1>
  ${session?`<p>${escapeHTML(session.user.email)}</p><button class="outline" data-logout>Đăng xuất</button>`:db?`<p>Lưu điểm và xem tiến độ trên các thiết bị.</p><form><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Mật khẩu<input name="password" type="password" autocomplete="${authMode==='signup'?'new-password':'current-password'}" minlength="6" required></label><button class="primary" type="submit">${authMode==='signup'?'Tạo tài khoản':'Đăng nhập'}</button></form><button class="text-btn" data-auth-toggle>${authMode==='signup'?'Đã có tài khoản? Đăng nhập':'Chưa có tài khoản? Đăng ký'}</button>`:'<p>Bản này đang chạy ở chế độ học thử.</p>'}
  <p id="auth-status" role="status"></p></article>`;
}
function renderResult() {
  const review = game.mode==='review';
  const wrong = review ? game.responses.filter(response=>!response.correct).length : 0;
  const totals = review ? lessons.map(item=>{
    const responses=game.responses.filter(response=>response.question.lesson.id===item.id);
    return responses.length?`<li><span>${item.title}</span><strong>${responses.filter(response=>response.correct).length}/${responses.length}</strong></li>`:'';
  }).join('') : '';
  return `<article class="panel result">
    <span class="tile mint">${icon('trophy')}</span><h1>${game.expired?'Hết giờ!':'Hoàn thành!'}</h1>
    <p>${review?`${game.retry?'Luyện lại câu sai':modes.review} · Lớp ${grade}`:`${lesson.title} · ${game.pathStep===2?'Luyện nhanh':modes[game.mode]}`}</p>
    <div class="score">${game.score}/${game.order.length}</div>
    ${totals?`<ul class="review-totals" aria-label="Điểm theo chủ đề">${totals}</ul>`:''}
    ${game.retry||game.pathStep===2?'':`<p>Bạn nhận được <strong>+${game.score*10} XP</strong>.</p>`}
    <p id="save-status" role="status">${game.saveStatus || ''}</p>
    <div class="actions">
      ${wrong?`<button class="primary" data-retry>Làm lại câu sai (${wrong})</button>`:''}
      ${review?`<button class="outline" data-review>Làm lại bài ôn tập</button>`:`<button class="primary" data-start="${game.mode}">Chơi lại</button>`}
      ${game.pathStep!=null && game.pathStep<4?`<button class="primary" data-path-lesson="${lessons.indexOf(lesson)}" data-path-step="${game.pathStep+1}">Tiếp theo · ${pathSteps[game.pathStep+1].title}</button>`:''}
      <button class="outline" data-page="home">Về lộ trình</button>
    </div>
  </article>`;
}

function currentQuestion() {
  return game.questions?.[game.order[game.index]] ?? {lesson, itemIndex:game.order[game.index]};
}

const previousDraws=new Map();

function drawQuestions(item, count, context) {
  const base=item.exercises ?? grammarQuestions[item.id] ?? [];
  const pool=Array.from({length:base.length+(extraQuizQuestions[item.id]?.length ?? 0)},(_,index)=>index);
  if (!pool.length) return shuffle(item.items.map((_,index)=>index)).slice(0,count);
  const key=context+':'+item.id;
  const previous=previousDraws.get(key) ?? [];
  const draw=shuffle(pool.filter(index=>!previous.includes(index))).slice(0,count);
  if (draw.length<count) draw.push(...shuffle(previous).slice(0,count-draw.length));
  previousDraws.set(key,draw);
  return shuffle(draw);
}

function startReview(questions) {
  const extraTopics=new Set(shuffle(tenseLessons).slice(0,3));
  const selectedQuestions=questions ?? tenseLessons.flatMap(item=>
    drawQuestions(item,extraTopics.has(item)?2:1,'review').map(itemIndex=>({lesson:item,itemIndex}))
  );
  game = {
    mode:'review', index:0, score:0, selected:null, feedback:'', responses:[],
    questions:selectedQuestions, retry:Boolean(questions), order:shuffle(selectedQuestions.map((_,index)=>index))
  };
  setChoices();
  navigate('game');
}

function grammarExercise(item, index) {
  const base=item.exercises ?? grammarQuestions[item.id] ?? [];
  return base[index] ?? extraQuizQuestions[item.id]?.[index-base.length];
}

function renderPractice() {
  const { mode, index, order, selected, feedback, cards, flipped, paired, building, words, tiles } = game;
  const [,meaning] = lesson.items[order[index]];
  const memory = mode==='memory';
  const progress = memory ? paired.size : index+Number(selected!==null);
  const next = `<button class="primary" data-next>${index===order.length-1?'Xem kết quả':'Câu tiếp theo'} ${icon('arrow-right')}</button>`;
  let activity;
  if (mode==='listen') activity = `<h2>Nghe rồi gõ lại</h2>
    <p>Gợi ý nghĩa: ${escapeHTML(meaning)}</p>
    ${selected===null?`<form class="practice-form" data-dictation>
      <button type="button" class="outline" data-listen>${icon('volume-2')} Nghe phát âm</button>
      <label for="dictation">Từ hoặc cụm từ tiếng Anh</label>
      <input id="dictation" name="answer" autocomplete="off" spellcheck="false" autocapitalize="off" required>
      <div class="actions"><button class="primary" type="submit">Kiểm tra</button><button class="text-btn" type="button" data-skip-listen>Bỏ qua</button></div>
    </form><p id="audio-status" role="status"></p>`:next}`;
  if (mode==='sentence') activity = `<h2>Xếp các từ theo thứ tự</h2>
    <p>Từ khóa: ${escapeHTML(meaning)}</p>
    <div class="word-tray" aria-label="Câu đang xếp" lang="en">${building.length?
      building.map(tile=>`<button class="outline" data-remove-word="${tile}" ${selected===null?'':'disabled'}>${escapeHTML(words[tile])}</button>`).join(''):
      '<span>Chạm vào từ bên dưới để bắt đầu.</span>'}</div>
    ${selected===null?`<div class="word-bank" lang="en">${tiles.filter(tile=>!building.includes(tile)).map(tile=>`<button class="outline" data-add-word="${tile}">${escapeHTML(words[tile])}</button>`).join('')}</div>
    <button class="primary" data-check-sentence ${building.length===words.length?'':'disabled'}>Kiểm tra</button>`:next}`;
  if (memory) activity = `<h2>Tìm hai thẻ cùng nghĩa</h2>
    <div class="memory-grid">${cards.map((card,i)=>{
      const matched=paired.has(card.index);
      const visible=matched||flipped.includes(i);
      return `<button class="choice ${matched?'correct':visible?'chosen':''}" data-flip="${i}" ${matched||visible||flipped.length===2?'disabled':''}>${visible?
        `<span lang="${card.side===0?'en':'vi'}">${escapeHTML(lesson.items[card.index][card.side])}</span>`:
        `<span aria-hidden="true">?</span><span class="sr-only">Lật thẻ ${i+1}</span>`}</button>`;
    }).join('')}</div>
    ${flipped.length===2?'<button class="outline" data-cover-cards>Úp hai thẻ</button>':''}`;
  return `<button class="text-btn back" data-page="${game.pathStep!=null?'home':'games'}">${icon('arrow-left')} ${game.pathStep!=null?'Lộ trình':'Trò chơi'}</button>
    <div class="intro"><h1>${modes[mode]}</h1><p>${lesson.title}</p></div>
    <article class="panel game-panel"><div class="game-meta"><span>${memory?`Đã ghép ${progress}/5`:`Câu ${index+1}/5`}</span><span>${game.score*10} XP</span></div>
      <progress max="5" value="${progress}" aria-label="Tiến độ trò chơi"></progress>
      ${activity}<p role="status">${escapeHTML(feedback)}</p>
    </article>`;
}

function setupSentence() {
  game.words=lesson.items[game.order[game.index]][2].split(/\s+/);
  const indexes=game.words.map((_,index)=>index);
  const tiles=shuffle(indexes);
  game.tiles=tiles.every((tile,index)=>tile===index)?[...tiles.slice(1),tiles[0]]:tiles;
  game.building=[];
}

function answerPractice(correct, answer) {
  game.selected=Number(correct);
  game.score+=Number(correct);
  game.feedback=correct?'Chính xác! +10 XP':'Đáp án: '+answer;
  render();
  document.querySelector('[data-next]').focus();
}

function renderAnswer(text, index, position, correctAnswer, selected, attribute='data-answer') {
  const state = selected===null?'':index===correctAnswer?'correct':index===selected?'wrong':'';
  const mark = state==='correct'?'✓':'×';
  const label = state==='correct'?'Đáp án đúng':'Đáp án đã chọn: sai';
  return `<button class="choice quiz-choice ${state}" ${attribute}="${index}" ${selected===null?'':'disabled'}>
    <span class="answer-letter">${'ABCD'[position]}</span><span class="answer-text">${escapeHTML(text)}</span>
    ${state?`<strong class="answer-mark" aria-hidden="true">${mark}</strong><span class="sr-only">${label}</span>`:''}
  </button>`;
}

function renderGame() {
  if (['listen','sentence','memory'].includes(game.mode)) return renderPractice();
  const {mode, order, index, score, selected, choices, paired, left, seconds, feedback} = game;
  const matching = mode === 'match';
  const {lesson:source,itemIndex:current} = currentQuestion();
  const exercise = grammarExercise(source,current);
  const question = exercise?.prompt ?? source.items[current][0];
  const answerOptions = exercise?.answers ?? source.items.map(item=>item[1]);
  const correctAnswer = exercise ? 0 : current;
  return `<button class="text-btn back" data-page="${mode==='review'||game.pathStep!=null?'home':'games'}">${icon('arrow-left')} ${mode==='review'||game.pathStep!=null?'Lộ trình':'Trò chơi'}</button><div class="intro"><h1>${game.retry?'Luyện lại câu sai':game.pathStep===2?'Luyện nhanh':modes[mode]}</h1><p>${source.title}</p></div>
    <article class="panel game-panel"><div class="game-meta"><span>${matching?`Đã ghép ${paired.size}/5`:`Câu ${index+1}/${order.length}`}</span><span>${mode==='sprint'?icon('timer')+` <b id="clock">${seconds}s</b>`:game.pathStep===2?`${score} câu đúng`:score*10+' XP'}</span></div>
    <progress max="${order.length}" value="${matching?paired.size:index+(selected!==null?1:0)}" aria-label="Tiến độ bài kiểm tra"></progress>
    ${matching?`<h2>Ghép từ với nghĩa tương ứng</h2><div class="match-grid"><div>${[0,1,2,3,4].map(i=>`<button class="choice ${left===i?'chosen':''} ${paired.has(i)?'correct':''}" data-left="${i}" ${paired.has(i)?'disabled':''} lang="en">${lesson.items[i][0]}</button>`).join('')}</div><div>${order.map(i=>`<button class="choice ${paired.has(i)?'correct':''}" data-right="${i}" ${paired.has(i)||left===null?'disabled':''}>${lesson.items[i][1]}</button>`).join('')}</div></div><p role="status">${feedback}</p>`:
    `<p class="prompt">${exercise?'Chọn đáp án để hoàn thành câu.':'Cụm từ này có nghĩa là gì?'}</p><h2 lang="en">${escapeHTML(question)}</h2>
    <div class="answers">${choices.map((i,n)=>renderAnswer(answerOptions[i],i,n,correctAnswer,selected)).join('')}</div>
    <div class="quiz-feedback ${game.reason?'with-reason':''}" role="status">
      ${feedback?`<p>${escapeHTML(feedback)}</p>`:''}
      ${game.reason?`<p><strong>Vì sao?</strong> ${escapeHTML(game.reason)}</p>`:''}
      ${game.example?`<p lang="en">${escapeHTML(game.example)}</p>`:''}
    </div>
    ${selected!==null?`<button class="primary" data-next>${index===order.length-1?'Xem kết quả':'Câu tiếp theo'} ${icon('arrow-right')}</button>`:''}`}</article>`;
}
function setChoices() {
  const {lesson:source,itemIndex:answer} = currentQuestion();
  if (grammarExercise(source,answer)) { game.choices = shuffle([0,1,2,3]); return; }
  game.choices = shuffle([answer,...shuffle([0,1,2,3,4].filter(i=>i!==answer)).slice(0,3)]);
}
function start(mode,pathStep=null) {
  clearInterval(timer);
  const order=['quiz','sprint'].includes(mode)?drawQuestions(lesson,pathStep===2?3:5,pathStep===2?'path-practice':'quiz'):shuffle(lesson.items.map((_,index)=>index));
  game = {mode, pathStep, index:0, score:0, order, selected:null, seconds:30, feedback:'', paired:new Set(), misses:new Set(), left:null};
  if (mode==='sentence') setupSentence();
  if (mode==='memory') {
    game.cards=shuffle(lesson.items.flatMap((_,index)=>[{index,side:0},{index,side:1}]));
    game.flipped=[];
  }
  setChoices();
  navigate('game');
  if (mode==='sprint') {
    const deadline = Date.now()+30000;
    timer = setInterval(()=>{
      game.seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));
      document.querySelector('#clock').textContent=game.seconds+'s';
      if (!game.seconds) finish(true);
    },100);
  }
}
async function refresh() {
  const userId = session?.user.id;
  if (!userId) { attempts=readLocal(); return; }
  const rows = pendingRows(userId);
  for (const [storageKey,row] of rows) {
    if (session?.user.id!==userId) return;
    const {error} = await db.from('quiz_attempts').insert(row);
    if (!error || error.code==='23505') localStorage.removeItem(storageKey);
  }
  const {data,error} = await db.from('quiz_attempts').select('*').order('completed_at',{ascending:false});
  if (session?.user.id!==userId) return;
  const unsynced = pendingRows(userId).map(([,row])=>row);
  if (!error) {
    const combined = new Map([...unsynced,...data].map(row=>[row.id,row]));
    attempts=[...combined.values()].sort((a,b)=>b.completed_at.localeCompare(a.completed_at));
  }
}
async function finish(expired=false) {
  clearInterval(timer);
  game.expired=expired;
  const completed=game;
  if (game.pathStep!=null) completePathStep(game.pathStep);
  if (game.retry || game.pathStep===2) { navigate('result'); return; }
  const row={id:crypto.randomUUID(),lesson_id:game.mode==='review'?tenseReviewId:lesson.id,
    mode:game.mode,score:game.score,total:game.order.length,completed_at:new Date().toISOString()};
  game.saveStatus=session?'Đang lưu kết quả…':'Đã lưu trên trình duyệt này.';
  if (!session) {
    attempts=[row,...readLocal()];
    localStorage.setItem(localKey,JSON.stringify(attempts));
  }
  navigate('result');
  if (session) {
    const userId=session.user.id;
    attempts=[row,...attempts];
    const storageKey=pendingPrefix+userId+':'+row.id;
    localStorage.setItem(storageKey,JSON.stringify({...row,user_id:userId}));
    await refresh();
    completed.saveStatus=localStorage.getItem(storageKey)
      ? 'Kết quả đang chờ đồng bộ. Website sẽ thử lại khi bạn mở trang lần sau.'
      : 'Đã đồng bộ kết quả.';
    if (game===completed && page==='result') render();
  }
}
app.addEventListener('change', event=>{
  if (event.target.id==='reader-rate') readingRate=Number(event.target.value);
  if (event.target.id==='vocab-topic') {
    vocabularySource=event.target.value;
    cardIndex=0;
    cardFlipped=false;
    render();
    document.querySelector('#vocab-topic').focus();
    return;
  }
});
app.addEventListener('click',async event=>{
  const button=event.target.closest('button');
  if (!button || button.disabled) return;
  const d=button.dataset;
  if (d.readerWord) selectReaderWord(d.readerWord);
  if ('readerSpeak' in d) speakEnglish(readingWord,()=>{
    const status=document.querySelector('#reader-audio-status');
    if (status) status.textContent='Thiết bị này chưa phát được âm thanh.';
  },readingRate);
  if (d.examKind) startExamPractice(d.examKind);
  if ('examAdd' in d || 'examRemove' in d) {
    if ('examAdd' in d) examPractice.sequence.push(Number(d.examAdd));
    else examPractice.sequence=examPractice.sequence.filter(i=>i!==Number(d.examRemove));
    render();
    document.querySelector('[data-exam-add], [data-exam-check]:enabled')?.focus();
  }
  if ('examOption' in d) checkExamAnswer(Number(d.examOption)===0);
  if ('examCheck' in d) checkExamAnswer(examPractice.sequence.every((i,position)=>i===position));
  if ('examNext' in d) {
    examPractice.index++;
    if (examPractice.index<semesterOne[examPractice.kind].questions.length) resetExamQuestion();
    render();
    document.querySelector('[data-exam-text] input, [data-exam-add], [data-exam-option], .result .primary')?.focus();
  }
  if (d.page==='vocabulary') {
    if (!vocabularyLessons.some(item=>item.id===vocabularySource) && vocabularySource!=='saved') {
      vocabularySource=vocabularyLessons[0].id;
      cardIndex=0;
      cardFlipped=false;
    }
    navigate('vocabulary');
  } else if (d.page) navigate(d.page);
  if (d.vocabPractice) startVocabularyPractice(d.vocabPractice==='mistakes');
  if ('vocabAnswer' in d) answerVocabularyQuestion(Number(d.vocabAnswer));
  if ('vocabNext' in d) advanceVocabularyQuestion();
  if (d.vocabView) {
    vocabularyView=d.vocabView;
    if (vocabularySource==='saved' && vocabularyCards().length===0) {
      vocabularySource=vocabularyLessons[0].id;
      cardIndex=0;
      cardFlipped=false;
    }
    render();
    document.querySelector(`[data-vocab-view="${vocabularyView}"]`).focus();
  }
  if ('vocabSaved' in d || 'vocabStudy' in d) {
    openFlashcards('vocabSaved' in d ? 'saved' : vocabularySource);
    document.querySelector('[data-card-flip]').focus();
  }
  if ('cardFlip' in d || 'cardMove' in d) {
    if ('cardFlip' in d) cardFlipped=!cardFlipped;
    else {
      cardIndex+=Number(d.cardMove);
      cardFlipped=false;
    }
    render();
    document.querySelector('[data-card-flip]').focus();
  }
  if ('cardAudio' in d || 'wordAudio' in d) {
    const word='cardAudio' in d ? vocabularyCards()[cardIndex] : wordBank[d.wordAudio];
    speakEnglish(word.en,()=>{
      const status=document.querySelector('#vocab-status');
      if (status) status.textContent='Chưa phát được âm thanh trên trình duyệt này.';
    },0.75);
  }
  if ('cardSave' in d || 'wordSave' in d) {
    const saved=readNotebook();
    const word='cardSave' in d ? vocabularyCards()[cardIndex] : wordBank[d.wordSave];
    const wasSaved=saved.has(word.key);
    if (wasSaved) saved.delete(word.key);
    else saved.add(word.key);
    localStorage.setItem(notebookKey,JSON.stringify([...saved]));
    if (vocabularySource==='saved') {
      if (vocabularyCards().length===0) vocabularySource=vocabularyLessons[0].id;
      cardIndex=Math.max(0,Math.min(cardIndex,vocabularyCards().length-1));
      cardFlipped=false;
    }
    render();
    const saveControl='cardSave' in d ? '[data-card-save]' : `[data-word-save="${d.wordSave}"]`;
    (document.querySelector(saveControl) ?? document.querySelector('[data-word-save], [data-vocab-view][aria-pressed="true"]'))?.focus();
    document.querySelector('#vocab-status').textContent=wasSaved?'Đã bỏ lưu từ.':'Đã thêm từ vào sổ tay.';
  }
  if ('lesson' in d) { lesson=lessons[d.lesson]; openStudyLesson(null); }
  if ('pathLesson' in d) openPathStep(Number(d.pathLesson),Number(d.pathStep));
  if ('studyFinish' in d) {
    completePathStep(studyStep);
    openPathStep(lessons.indexOf(lesson),studyStep+1);
  }
  if (d.pick) { page='pick'; game={mode:d.pick}; render(); window.scrollTo(0,0); }
  if ('play' in d) { lesson=lessons[d.play]; start(game.mode); }
  if (d.start) start(d.start,page==='result'?game.pathStep:null);
  if ('review' in d) startReview();
  if ('retry' in d) startReview(game.responses.filter(response=>!response.correct).map(response=>response.question));
  if ('nextExample' in d) {
    drawStudyExample();
    render();
    document.querySelector('[data-next-example]').focus();
  }
  if ('speak' in d) speakEnglish(studyExample[0],()=>{
    const status=document.querySelector('#speech-status');
    if (status) status.textContent='Chưa phát được âm thanh trên trình duyệt này.';
  });
  if ('listen' in d) speakEnglish(lesson.items[game.order[game.index]][0],()=>{
    const status=document.querySelector('#audio-status');
    if (status) status.textContent='Chưa phát được âm thanh. Thử lại hoặc bỏ qua câu này.';
  });
  if ('skipListen' in d) answerPractice(false,lesson.items[game.order[game.index]][0]);
  if ('addWord' in d || 'removeWord' in d) {
    if ('addWord' in d) game.building.push(Number(d.addWord));
    else game.building=game.building.filter(tile=>tile!==Number(d.removeWord));
    render();
    document.querySelector('[data-add-word], [data-check-sentence]:enabled')?.focus();
  }
  if ('checkSentence' in d) {
    const built=game.building.map(tile=>game.words[tile]).join(' ');
    const answer=game.words.join(' ');
    answerPractice(normalizeAnswer(built)===normalizeAnswer(answer),answer);
  }
  if ('flip' in d) {
    game.flipped.push(Number(d.flip));
    if (game.flipped.length===2) {
      const [first,second]=game.flipped.map(i=>game.cards[i].index);
      if (first===second) {
        game.paired.add(first);
        if (!game.misses.has(first)) game.score++;
        game.flipped=[];
        game.feedback='Tìm đúng cặp!';
        if (game.paired.size===lesson.items.length) return finish();
      } else {
        game.misses.add(first);
        game.misses.add(second);
        game.feedback='Hai thẻ khác nghĩa. Hãy nhớ vị trí trước khi úp lại.';
      }
    }
    render();
    (document.querySelector('[data-cover-cards]') ?? document.querySelector('[data-flip]:enabled'))?.focus();
  }
  if ('coverCards' in d) {
    game.flipped=[];
    game.feedback='';
    render();
    document.querySelector('[data-flip]:enabled')?.focus();
  }
  if ('answer' in d) {
    game.selected=Number(d.answer);
    const question=currentQuestion();
    const {lesson:source,itemIndex:current}=question;
    const exercise=grammarExercise(source,current);
    const correct=game.selected===(exercise ? 0 : current);
    game.score+=Number(correct);
    if (game.mode==='review') game.responses.push({question,correct});
    const answer=exercise?.answers[0] ?? source.items[current][1];
    game.feedback=correct?(game.retry||game.pathStep===2?'Chính xác!':'Chính xác! +10 XP'):'Đáp án đúng là “'+answer+'”.';
    if (!correct) {
      game.reason=exercise?.explanation ?? `“${source.items[current][0]}” có nghĩa là “${answer}”. Nghĩa bạn chọn thuộc về “${source.items[game.selected][0]}”.`;
      game.example=exercise?exercise.prompt.replace('_____',answer):source.items[current][2];
    }
    render();
    document.querySelector('[data-next]').focus();
  }
  if ('next' in d) {
    if (game.index===game.order.length-1) return finish();
    game.index++;
    game.selected=null;
    game.feedback='';
    game.reason='';
    game.example='';
    if (game.mode==='sentence') setupSentence();
    setChoices();
    render();
    document.querySelector('[data-answer], [data-listen], [data-add-word]')?.focus();
  }
  if ('left' in d) { game.left=Number(d.left); render(); document.querySelector('[data-right]:enabled')?.focus(); }
  if ('right' in d) {
    if (Number(d.right)===game.left) {
      game.paired.add(game.left);
      if (!game.misses.has(game.left)) game.score++;
      game.feedback='Ghép đúng!';
    } else {
      game.misses.add(game.left);
      game.feedback='Cặp từ này chưa đúng. Thử lại nhé!';
    }
    game.left=null;
    if (game.paired.size===5) return finish();
    render();
    document.querySelector('[data-left]:enabled')?.focus();
  }
  if ('authToggle' in d) { authMode=authMode==='signup'?'login':'signup'; render(); }
  if ('logout' in d) {
    const {error}=await db.auth.signOut();
    if (error) document.querySelector('#auth-status').textContent='Chưa đăng xuất được. Hãy thử lại.';
    else { session=null; await refresh(); navigate('home'); }
  }
});
app.addEventListener('submit', async event=>{
  event.preventDefault();
  const form=event.target;
  if (form.matches('[data-reader-form]')) {
    readingText=new FormData(form).get('passage').trim();
    readingWord='';
    readingResult=null;
    render();
    document.querySelector('[data-reader-word]')?.focus();
    return;
  }
  if (form.matches('[data-exam-text]')) {
    const value=normalizeExamAnswer(new FormData(form).get('answer'));
    const [,answers]=semesterOne[examPractice.kind].questions[examPractice.index];
    checkExamAnswer(answers.some(answer=>normalizeExamAnswer(answer)===value));
    return;
  }
  if (form.matches('[data-dictation]')) {
    const answer=lesson.items[game.order[game.index]][0];
    answerPractice(normalizeAnswer(new FormData(form).get('answer'))===normalizeAnswer(answer),answer);
    return;
  }
  const button=form.querySelector('button');
  button.disabled=true;
  const {email,password}=Object.fromEntries(new FormData(form));
  const signup=authMode==='signup';
  const {data,error}=signup
    ? await db.auth.signUp({email,password,options:{emailRedirectTo:location.origin}})
    : await db.auth.signInWithPassword({email,password});
  if (!form.isConnected) return;
  button.disabled=false;
  const status=document.querySelector('#auth-status');
  if (error) {
    status.textContent=({
      invalid_credentials:'Email hoặc mật khẩu chưa đúng.',
      email_not_confirmed:'Hãy xác nhận email trước khi đăng nhập.',
      over_email_send_rate_limit:'Bạn đã gửi quá nhiều yêu cầu. Hãy thử lại sau.',
      weak_password:'Hãy chọn mật khẩu mạnh hơn.'
    })[error.code] || 'Chưa thực hiện được yêu cầu. Hãy thử lại.';
  } else if (data.session) {
    session=data.session;
    await refresh();
    navigate('home');
  } else status.textContent='Hãy kiểm tra hộp thư và bấm vào liên kết xác nhận.';
});
render();
if (db) db.auth.onAuthStateChange((event,next)=>{
  const previousUser=session?.user.id;
  session=next;
  if (previousUser!==next?.user.id) attempts=next?[]:readLocal();
  if (event==='INITIAL_SESSION' || previousUser!==next?.user.id) setTimeout(async()=>{
    await refresh();
    document.querySelector('.account span').textContent=session?'Tài khoản':'Đăng nhập';
    if (page==='home') render();
    if (page==='auth' && event==='INITIAL_SESSION' && session) render();
  },0);
});
