import { createClient } from '@supabase/supabase-js';
import 'lucide-static/font/lucide.css';
import { lessons as supplementalLessons } from './lessons';
import { globalSuccess10 } from './global-success-10';
import { grammarQuestions } from './grammar';
import { normalizeAnswer, practiceGames, speakEnglish } from './practice-games';
import { renderUnitStudy, unitAudio, unitStudyCount, updateUnitStudy } from './unit-study';
import { vocabularyDetails } from './vocabulary-details';
import './style.css';

const allLessons = [...globalSuccess10, ...supplementalLessons];
const app = document.querySelector('#app');
const { VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: key } = import.meta.env;
const db = url && key ? createClient(url, key) : null;
const icon = name => '<i class="icon icon-' + name + '" aria-hidden="true"></i>';
const modes = { quiz: 'Kiểm tra', ...Object.fromEntries(Object.entries(practiceGames).map(([key,value])=>[key,value.title])), review: 'Ôn tập cuối lớp' };
const localKey = 'lingo-bloom-attempts';
const readLocal = () => {
  try { return JSON.parse(localStorage.getItem(localKey) || '[]'); }
  catch { return []; }
};
const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const shuffle = values => values.map(value => ({value, sort:Math.random()})).sort((a,b) => a.sort-b.sort).map(item => item.value);
const siteName = 'Học tiếng Anh cùng Nữ Thúy Hằng';
const grades = Array.from({length:12},(_,index)=>index+1);
const gradeKey = 'lingo-bloom-grade';
const savedGrade = Number(localStorage.getItem(gradeKey));
const requestedGrade=Number(new URLSearchParams(location.search).get('lop'));
let grade=grades.includes(requestedGrade) ? requestedGrade : grades.includes(savedGrade) ? savedGrade : 1;
let lessons = allLessons.filter(item=>item.grade===grade);
const notebookKey = 'lingo-bloom-notebook';
const readNotebook = () => {
  try {
    const entries = JSON.parse(localStorage.getItem(notebookKey) || '[]');
    return new Set(Array.isArray(entries) ? entries : []);
  } catch { return new Set(); }
};
const wordBank = allLessons.flatMap(item=>item.items.map(([en,vi,example],index)=>({
  key:JSON.stringify([item.id,en]), en, vi, example, lesson:item, ...vocabularyDetails[item.id][index]
})));
let vocabularyView='cards', vocabularySource=lessons[0].id, cardIndex=0, cardFlipped=false;
let page = 'home', lesson = lessons[0], game, session, attempts = readLocal(), timer, syncError = '', authMode = 'login';
const pendingPrefix = 'lingo-bloom-pending:';
const pendingRows = userId => {
  const prefix = pendingPrefix + userId + ':';
  return Object.keys(localStorage)
    .filter(key => key.startsWith(prefix))
    .map(key => [key, JSON.parse(localStorage.getItem(key))]);
};
const nav = [['home','book-open','Bài học'],['games','gamepad-2','Trò chơi'],['vocabulary','notebook-pen','Từ vựng'],['progress','chart-no-axes-column','Tiến độ']];

function navigate(next) {
  clearInterval(timer);
  if (!['game', 'result'].includes(next)) game = null;
  page = next;
  render();
  window.scrollTo(0,0);
}

const stats = () => {
  const dates = new Set(attempts.map(a => new Date(a.completed_at).toLocaleDateString('vi-VN')));
  const day = new Date();
  if (!dates.has(day.toLocaleDateString('vi-VN'))) day.setDate(day.getDate()-1);
  let streak = 0;
  while (dates.has(day.toLocaleDateString('vi-VN'))) {
    streak++;
    day.setDate(day.getDate()-1);
  }
  return {streak, xp:attempts.reduce((sum,a)=>sum+a.score*10,0), done:allLessons.filter(item=>attempts.some(a=>a.lesson_id===item.id)).length};
};
function lessonCards(play = false) {
  return '<div class="cards">' + lessons.map((l,index) => `
    <button class="lesson-card" ${play?'data-play':'data-lesson'}="${index}">
      <span class="tile ${l.color}">${icon(l.icon)}</span>
      <span class="lesson-card-copy"><small>${l.topic}</small><strong>${l.unit?'Unit '+l.unit+' · ':''}${l.title}</strong></span>
      ${icon('arrow-right')}
    </button>`).join('') + '</div>';
}
const reviewId = gradeNumber => 'review-'+gradeNumber;

const textbookReviews = [
  {first:1,last:3}, {first:4,last:5}, {first:6,last:8}, {first:9,last:10}
].map(({first,last},index)=>({
  first,last,id:`gs10-review-${index+1}`,title:`Review ${index+1}`
}));

function classProgress(done, total, note = '') {
  return `<div class="learning-progress">
    <div class="learning-progress-label"><strong>Tiến độ lớp ${grade}</strong><span>${done}/${total} bước · ${Math.round(done/total*100)}%</span></div>
    <progress max="${total}" value="${done}" aria-label="Tiến độ lớp ${grade}"></progress>
    ${note?`<small>${note}</small>`:''}
  </div>`;
}

function textbookPath() {
  const finishedQuizzes=new Set(attempts.filter(attempt=>attempt.mode==='quiz').map(attempt=>attempt.lesson_id));
  const finishedReviews=new Set(attempts.filter(attempt=>attempt.mode==='review').map(attempt=>attempt.lesson_id));
  const nextUnit=globalSuccess10.find(item=>!finishedQuizzes.has(item.id));
  const reviewSteps=[...textbookReviews.map(review=>review.id),reviewId(10)];
  const done=globalSuccess10.filter(item=>finishedQuizzes.has(item.id)).length
    +reviewSteps.filter(id=>finishedReviews.has(id)).length;
  return `<section aria-labelledby="textbook-title" class="textbook-path">
    <div class="section-heading"><h2 id="textbook-title">Tiếng Anh 10 · Global Success</h2></div>
    <p>Bài luyện bổ trợ theo mục lục sách Kết nối tri thức với cuộc sống.</p>
    ${classProgress(done,globalSuccess10.length+reviewSteps.length,'Tính theo bài kiểm tra Unit và bài ôn tập đã làm.')}
    ${[1,2].map(term=>`<section class="textbook-term"><h3>Học kỳ ${term}</h3>
      ${globalSuccess10.slice((term-1)*5,term*5).map(item=>{
        const index=lessons.indexOf(item);
        const results=attempts.filter(attempt=>attempt.lesson_id===item.id);
        const practised=results.some(attempt=>attempt.mode!=='quiz');
        const checked=results.some(attempt=>attempt.mode==='quiz');
        const review=textbookReviews.find(entry=>entry.last===item.unit);
        return `<article class="textbook-unit">
          <div class="unit-heading"><div><small>Unit ${item.unit}</small><h4 lang="en">${item.title}</h4><p>${item.translation} · ${item.target}</p></div>
            ${item===nextUnit?'<span class="unit-next">Nên học tiếp</span>':''}</div>
          <ol class="unit-steps">
            <li><button data-lesson="${index}"><span class="unit-node">${icon('book-open')}</span><span>Học · ${unitStudyCount(item)}/8</span></button></li>
            <li><button data-unit-games="${index}"><span class="unit-node ${practised?'completed':''}">${icon(practised?'check':'gamepad-2')}</span><span>Chơi${practised?' · Đã luyện':''}</span></button></li>
            <li><button data-unit-quiz="${index}"><span class="unit-node ${checked?'completed':''}">${icon(checked?'check':'clipboard-check')}</span><span>Kiểm tra${checked?' · Đã làm':''}</span></button></li>
          </ol>
        </article>${review?`<button class="lesson-card textbook-review" data-review="${review.id}">
          <span class="tile lilac">${icon(attempts.some(row=>row.lesson_id===review.id)?'check':'trophy')}</span><span class="lesson-card-copy"><small>Unit ${review.first}–${review.last}</small><strong>${review.title} · Ôn tập</strong></span>${icon('arrow-right')}</button>`:''}`;
      }).join('')}</section>`).join('')}
    <button class="lesson-card textbook-review" data-review><span class="tile mint">${icon('trophy')}</span><span class="lesson-card-copy"><small>10 Unit</small><strong>Ôn tập cuối lớp</strong></span>${icon('arrow-right')}</button>
    <button class="lesson-card textbook-review" data-lesson="${lessons.findIndex(item=>item.id==='passive')}">
      <span class="tile lilac">${icon('book-open')}</span><span class="lesson-card-copy"><small>Ngữ pháp</small><strong>Câu bị động</strong></span>${icon('arrow-right')}
    </button>
  </section>`;
}

function learningPath() {
  const steps = [...lessons.map((item,index)=>({
    id:item.id, title:item.title, topic:item.topic, action:`data-lesson="${index}"`
  })), {
    id:reviewId(grade), title:modes.review, topic:'10 câu · 2 chủ đề', action:'data-review'
  }];
  const completed = new Set(attempts.map(attempt=>attempt.lesson_id));
  const next = steps.findIndex(step=>!completed.has(step.id));
  const done = steps.filter(step=>completed.has(step.id)).length;
  const today = new Date().toDateString();
  const dailyDone = attempts.some(attempt=>new Date(attempt.completed_at).toDateString()===today);
  return `<section aria-labelledby="path-title">
    <div class="section-heading path-heading"><h2 id="path-title">Lộ trình lớp ${grade}</h2></div>
    ${classProgress(done,steps.length)}
    <p class="daily-goal">${dailyDone?'Đã hoàn thành mục tiêu hôm nay':'Mục tiêu hôm nay · Hoàn thành 1 lượt luyện tập'}</p>
    <ol class="learning-path">${steps.map(({id,title,topic,action},index)=>{
      const checked=completed.has(id);
      const status=checked?'Đã luyện':index===next?'Bước tiếp theo':'';
      return `<li><button class="lesson-card path-step ${index===next?'suggested':''}" ${action}>
        <span class="tile mint" aria-hidden="true">${checked?icon('check'):index+1}</span>
        <span class="lesson-card-copy"><small>${topic}</small><strong>${title}</strong>${status?`<small class="path-status">${status}</small>`:''}</span>
        ${icon('arrow-right')}
      </button></li>`;
    }).join('')}</ol>
  </section>`;
}

function historyEntry(attempt) {
  const item = allLessons.find(item=>item.id===attempt.lesson_id);
  const isReview = attempt.mode==='review';
  const textbookReview=textbookReviews.find(review=>review.id===attempt.lesson_id);
  const gradeNumber = textbookReview ? 10 : isReview ? Number(attempt.lesson_id.slice(7)) : item?.grade;
  const title = textbookReview?.title ?? (isReview ? modes.review : item?.title || 'Bài luyện tập');
  const detail = isReview ? '' : (modes[attempt.mode] || modes.quiz)+' · ';
  return `<article><span class="tile mint">${icon('check')}</span><div><strong>${title}</strong><small>${gradeNumber?'Lớp '+gradeNumber+' · ':''}${detail}${new Date(attempt.completed_at).toLocaleDateString('vi-VN')}</small></div><b>${attempt.score}/${attempt.total}</b></article>`;
}
function modeCards(unit = false) {
  return `<div class="game-cards">${Object.entries(practiceGames).map(([mode,item])=>`
    <button class="mode-card" ${unit?'data-start':'data-pick'}="${mode}">
      <span class="tile ${item.color}">${icon(item.icon)}</span>
      <span><strong>${item.title}</strong><small>${item.description}</small></span>
      ${icon('arrow-right')}
    </button>`).join('')}</div>`;
}
function render() {
  const {streak,xp,done} = stats();
  const active = {lesson:'home','unit-games':'home',game:game?.mode==='review'?'home':'games',result:game?.mode==='review'?'home':'games',pick:'games'}[page] || page;
  app.innerHTML = `<header class="topbar"><div class="topbar-inner">
    <button class="brand" data-page="home"><span>${icon('book-open')}</span><strong>${siteName}</strong></button>
    <nav aria-label="Điều hướng chính">${nav.map(([id,i,label])=>`<button class="${active===id?'active':''}" ${active===id?'aria-current="page"':''} data-page="${id}">${icon(i)}<span>${label}</span></button>`).join('')}</nav>
    <button class="account" data-page="auth">${icon('user-round')} <span>${session?'Tài khoản':'Đăng nhập'}</span></button>
    </div></header><main id="content">${content({streak,xp,done})}</main>`;
}
function gradePicker() {
  return `<div class="grade-picker"><label for="grade">Chọn lớp</label><select id="grade">${grades.map(value=>`<option value="${value}" ${value===grade?'selected':''}>Lớp ${value}</option>`).join('')}</select></div>`;
}
function vocabularyCards() {
  const saved=readNotebook();
  return vocabularySource==='saved'
    ? wordBank.filter(word=>saved.has(word.key))
    : wordBank.filter(word=>word.lesson.id===vocabularySource);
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

function renderVocabulary() {
  const saved=readNotebook();
  const savedWords=wordBank.filter(word=>saved.has(word.key));
  const notebook=vocabularyView==='notebook';
  const tabs=`<div class="vocab-tabs" role="group" aria-label="Cách học từ vựng">
    <button class="outline" data-vocab-view="cards" aria-pressed="${!notebook}">Flashcard</button>
    <button class="outline" data-vocab-view="notebook" aria-pressed="${notebook}">Sổ tay (${savedWords.length})</button>
  </div>`;
  if (notebook) return `<div class="page-heading"><h1>Từ vựng</h1></div>${tabs}
    <p class="vocab-note">Từ đã lưu được giữ trên trình duyệt này.</p>
    ${savedWords.length?`<button class="primary" data-vocab-saved>Ôn từ đã lưu ${icon('arrow-right')}</button>
      <ul class="notebook-list">${savedWords.map((word,index)=>`<li>
        <div><small>Lớp ${word.lesson.grade} · ${escapeHTML(word.lesson.title)}</small>
          <strong lang="en">${escapeHTML(word.en)}</strong>${wordDetails(word)}<p>${escapeHTML(word.vi)}</p>
          <p lang="en">${escapeHTML(word.example)}</p></div>
        <div class="notebook-actions">
          <button class="icon-btn" data-notebook-audio="${index}" aria-label="Nghe ${escapeHTML(word.en)}">${icon('volume-2')}</button>
          <button class="icon-btn" data-notebook-remove="${index}" aria-label="Bỏ lưu ${escapeHTML(word.en)}">${icon('bookmark-minus')}</button>
        </div>
      </li>`).join('')}</ul>`:'<p class="empty">Sổ tay chưa có từ nào. Bấm «Lưu từ» bên dưới một flashcard để thêm từ bạn muốn ôn.</p>'}
    <p id="vocab-status" role="status"></p>`;
  const cards=vocabularyCards();
  const word=cards[cardIndex];
  return `<div class="page-heading"><h1>Từ vựng</h1></div>${tabs}
    <div class="vocab-controls">${gradePicker()}<label for="vocab-topic">Chủ đề</label>
      <select id="vocab-topic">
        ${lessons.map(item=>`<option value="${item.id}" ${vocabularySource===item.id?'selected':''}>${item.unit?'Unit '+item.unit+' · ':''}${escapeHTML(item.title)}</option>`).join('')}
        ${savedWords.length?`<option value="saved" ${vocabularySource==='saved'?'selected':''}>Từ đã lưu</option>`:''}
      </select>
    </div>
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
      <dt>Hiện tại đơn · am/is/are + V3</dt><dd lang="en">Volunteers collect paper on Fridays. → Paper is collected on Fridays.</dd>
      <dt>Quá khứ đơn · was/were + V3</dt><dd lang="en">Workers built the bridge in 2010. → The bridge was built in 2010.</dd>
      <dt>Tương lai đơn · will be + V3</dt><dd lang="en">They will deliver the books tomorrow. → The books will be delivered tomorrow.</dd>
      <dt>Động từ khuyết thiếu · can/should/must + be + V3</dt><dd lang="en">We can reuse these jars. → These jars can be reused.</dd>
    </dl>
    <p><strong>Tự luyện:</strong> Đổi câu <span lang="en">The school should invite all students.</span> sang câu bị động.</p>
    <details><summary>Xem đáp án</summary><p lang="en">All students should be invited.</p></details>
  </section>`;
}

function content({streak,xp,done}) {
  const metrics = `<div class="metrics">
    <div><span class="tile peach">${icon('flame')}</span><div><strong>${streak} ngày</strong><small>Chuỗi ngày học</small></div></div>
    <div><span class="tile mint">${icon('zap')}</span><div><strong>${xp} XP</strong><small>Điểm kinh nghiệm</small></div></div>
    <div><span class="tile lilac">${icon('trophy')}</span><div><strong>${done}/${allLessons.length}</strong><small>Chủ đề đã luyện</small></div></div>
    </div>`;
  if (page==='home') return `<div class="page-heading lesson-heading">
    <div><h1>Bài học lớp ${grade}</h1>${gradePicker()}</div>
    <img class="rabbit-mascot" src="/rabbit-nth.webp" width="800" height="600" fetchpriority="high" alt="Chú thỏ đeo kính đọc sách, bên cạnh bong bóng chữ nth">
  </div>${grade===10?textbookPath():learningPath()}`;
  if (page==='unit-games') return `<button class="text-btn back" data-page="home">${icon('arrow-left')} Lộ trình</button><div class="intro"><h1>Trò chơi · Unit ${lesson.unit}</h1><p>${lesson.title}</p></div>${modeCards(true)}`;
  if (page==='games') return `<div class="page-heading"><h1>Trò chơi</h1></div>${modeCards()}`;
  if (page==='pick') return `<button class="text-btn back" data-page="games">${icon('arrow-left')} Trò chơi</button><div class="page-heading"><h1>${modes[game.mode]}</h1>${gradePicker()}</div>${lessonCards(true)}`;
  if (page==='lesson') {
    const vocabulary = `<div class="words">${lesson.items.map(([en,vi,example],i)=>`<article><button class="icon-btn" data-speak="${i}" aria-label="Nghe ${escapeHTML(en)}">${icon('volume-2')}</button><div><strong lang="en">${en}</strong><small>${vi}</small></div><p lang="en">${example}</p></article>`).join('')}</div>`;
    return `<button class="text-btn back" data-page="home">${icon('arrow-left')} Lớp ${grade}</button>
    <div class="intro"><h1>${lesson.unit?'Unit '+lesson.unit+' · ':''}${lesson.title}</h1>${lesson.unit?
      `<p>${lesson.translation}</p>`:`<p>${lesson.description}</p>`}</div>
    ${lesson.id==='passive'?passiveGuide():''}
    ${lesson.unit?renderUnitStudy(lesson,vocabulary):vocabulary}
    <p id="speech-status" role="status"></p>
    <div class="actions"><button class="outline" data-lesson-flashcards>${icon('layers')} Học bằng flashcard</button>${lesson.unit?'':`<button class="primary" data-start="quiz">Làm bài kiểm tra ${icon('arrow-right')}</button>`}
    ${Object.entries(practiceGames).map(([mode,item])=>`<button class="outline" data-start="${mode}">${icon(item.icon)} ${item.title}</button>`).join('')}</div>`;
  }
  if (page==='vocabulary') return renderVocabulary();
  if (page==='game') return renderGame();
  if (page==='result') return renderResult();
  if (page==='progress') return `<div class="intro"><h1>Tiến độ</h1><p>${session?'Kết quả được lưu vào tài khoản của bạn.':'Bạn đang học thử. Kết quả được lưu trên trình duyệt này.'}</p></div>${metrics}
    ${syncError?`<p role="alert">${syncError} <button class="text-btn" data-sync>Thử lại</button></p>`:''}<section><div class="section-heading"><h2>Lịch sử luyện tập</h2></div><div class="words">${attempts.length?attempts.map(historyEntry).join(''):'<p class="empty">Hoàn thành bài kiểm tra hoặc trò chơi đầu tiên để xem điểm tại đây.</p>'}</div></section>`;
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
    <p>${review?`${game.retry?'Luyện lại câu sai':game.review?.title ?? modes.review} · Lớp ${grade}`:`${lesson.title} · ${modes[game.mode]}`}</p>
    <div class="score">${game.score}/${game.order.length}</div>
    ${totals?`<ul class="review-totals" aria-label="Điểm theo chủ đề">${totals}</ul>`:''}
    ${game.retry?'':`<p>Bạn nhận được <strong>+${game.score*10} XP</strong>.</p>`}
    <p id="save-status" role="status">${game.saveStatus || ''}</p>
    <div class="actions">
      ${wrong?`<button class="primary" data-retry>Làm lại câu sai (${wrong})</button>`:''}
      ${review?`<button class="outline" data-review="${game.review?.id ?? ''}">Làm lại bài ôn tập</button>`:`<button class="primary" data-start="${game.mode}">Chơi lại</button>`}
      <button class="outline" data-page="home">Về lộ trình</button><button class="outline" data-page="progress">Xem tiến độ</button>
    </div>
  </article>`;
}

function currentQuestion() {
  return game.questions?.[game.order[game.index]] ?? {lesson, itemIndex:game.order[game.index]};
}

function reviewQuestions(review) {
  if (grade===10 && !review) return globalSuccess10.map((item,index)=>({
    lesson:item, itemIndex:index%2===0?Math.floor(Math.random()*2):2+Math.floor(Math.random()*3)
  }));
  const sources=review?globalSuccess10.slice(review.first-1,review.last):lessons;
  // Keep every Unit represented when drawing ten questions across three Units.
  const pools=sources.map(item=>shuffle(item.items.map((_,itemIndex)=>({lesson:item,itemIndex}))));
  return pools[0].flatMap((_,index)=>pools.map(pool=>pool[index])).slice(0,10);
}

function startReview(review, questions) {
  const selectedQuestions=questions ?? reviewQuestions(review);
  game = {
    mode:'review', index:0, score:0, selected:null, feedback:'', responses:[],
    review, questions:selectedQuestions, retry:Boolean(questions),
    order:shuffle(selectedQuestions.map((_,index)=>index))
  };
  setChoices();
  navigate('game');
}

function grammarExercise(item, index) {
  return item.exercises?.[index] ?? grammarQuestions[item.id]?.[index];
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
  return `<button class="text-btn back" data-page="games">${icon('arrow-left')} Trò chơi</button>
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

function renderAnswer(text, index, position, correctAnswer, selected) {
  const state = selected===null?'':index===correctAnswer?'correct':index===selected?'wrong':'';
  const mark = state==='correct'?'✓':'×';
  const label = state==='correct'?'Đáp án đúng':'Đáp án đã chọn: sai';
  return `<button class="choice quiz-choice ${state}" data-answer="${index}" ${selected===null?'':'disabled'}>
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
  return `<button class="text-btn back" data-page="${mode==='review'?'home':'games'}">${icon('arrow-left')} ${mode==='review'?'Lộ trình':'Trò chơi'}</button><div class="intro"><h1>${game.retry?'Luyện lại câu sai':modes[mode]}</h1><p>${source.title}</p></div>
    <article class="panel game-panel"><div class="game-meta"><span>${matching?`Đã ghép ${paired.size}/5`:`Câu ${index+1}/${order.length}`}</span><span>${mode==='sprint'?icon('timer')+` <b id="clock">${seconds}s</b>`:score*10+' XP'}</span></div>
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
function start(mode) {
  clearInterval(timer);
  game = {mode, index:0, score:0, order:shuffle([0,1,2,3,4]), selected:null, seconds:30, feedback:'', paired:new Set(), misses:new Set(), left:null};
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
  if (!userId) { attempts=readLocal(); syncError=''; return; }
  const rows = pendingRows(userId);
  for (const [storageKey,row] of rows) {
    if (session?.user.id!==userId) return;
    const {error} = await db.from('quiz_attempts').insert(row);
    if (!error || error.code==='23505') localStorage.removeItem(storageKey);
  }
  const {data,error} = await db.from('quiz_attempts').select('*').order('completed_at',{ascending:false});
  if (session?.user.id!==userId) return;
  const unsynced = pendingRows(userId).map(([,row])=>row);
  syncError=error||unsynced.length ? 'Có kết quả chưa đồng bộ được với Supabase.' : '';
  if (!error) {
    const combined = new Map([...unsynced,...data].map(row=>[row.id,row]));
    attempts=[...combined.values()].sort((a,b)=>b.completed_at.localeCompare(a.completed_at));
  }
}
async function finish(expired=false) {
  clearInterval(timer);
  game.expired=expired;
  const completed=game;
  if (game.retry) { navigate('result'); return; }
  const row={id:crypto.randomUUID(),lesson_id:game.mode==='review'?(game.review?.id ?? reviewId(grade)):lesson.id,
    mode:game.mode,score:game.score,total:game.order.length,completed_at:new Date().toISOString()};
  game.saveStatus=session?'Đang lưu kết quả…':'Đã lưu trên trình duyệt này.';
  if (!session) {
    attempts=[row,...readLocal()];
    localStorage.setItem(localKey,JSON.stringify(attempts));
  }
  navigate('result');
  if (session) {
    const userId=session.user.id;
    const storageKey=pendingPrefix+userId+':'+row.id;
    localStorage.setItem(storageKey,JSON.stringify({...row,user_id:userId}));
    await refresh();
    completed.saveStatus=localStorage.getItem(storageKey)
      ? 'Kết quả đang chờ đồng bộ. Bạn có thể thử lại ở trang Tiến độ.'
      : 'Đã đồng bộ kết quả.';
    if (game===completed && page==='result') render();
    if (page==='progress') render();
  }
}
app.addEventListener('change', event=>{
  if (event.target.id==='vocab-topic') {
    vocabularySource=event.target.value;
    cardIndex=0;
    cardFlipped=false;
    render();
    document.querySelector('#vocab-topic').focus();
    return;
  }
  if (event.target.matches('[data-study-step]')) {
    updateUnitStudy(lesson,Number(event.target.dataset.studyStep),event.target.checked);
    const count=unitStudyCount(lesson);
    const bar=document.querySelector('#study-progress');
    document.querySelector('#study-count').textContent=count+'/'+bar.max+' chặng';
    bar.value=count;
    return;
  }
  if (event.target.id!=='grade') return;
  const selected=Number(event.target.value);
  if (!grades.includes(selected)) return;
  grade=selected;
  const address=new URL(location.href);
  if (address.searchParams.has('lop')) {
    address.searchParams.set('lop',String(grade));
    history.replaceState(null,'',address);
  }
  localStorage.setItem(gradeKey,String(grade));
  lessons=allLessons.filter(item=>item.grade===grade);
  lesson=lessons[0];
  if (page==='vocabulary') {
    vocabularySource=lesson.id;
    cardIndex=0;
    cardFlipped=false;
  }
  render();
  document.querySelector('#grade').focus();
});
app.addEventListener('click',async event=>{
  const button=event.target.closest('button');
  if (!button || button.disabled) return;
  const d=button.dataset;
  if (d.page==='vocabulary') {
    if (!lessons.some(item=>item.id===vocabularySource) && vocabularySource!=='saved') {
      vocabularySource=lessons[0].id;
      cardIndex=0;
      cardFlipped=false;
    }
    navigate('vocabulary');
  } else if (d.page) navigate(d.page);
  if ('lessonFlashcards' in d) openFlashcards(lesson.id);
  if (d.vocabView) {
    vocabularyView=d.vocabView;
    if (vocabularySource==='saved' && vocabularyCards().length===0) {
      vocabularySource=lessons[0].id;
      cardIndex=0;
      cardFlipped=false;
    }
    render();
    document.querySelector(`[data-vocab-view="${vocabularyView}"]`).focus();
  }
  if ('vocabSaved' in d) {
    openFlashcards('saved');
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
  if ('cardAudio' in d || 'notebookAudio' in d) {
    const saved=readNotebook();
    const word='cardAudio' in d ? vocabularyCards()[cardIndex] : wordBank.filter(item=>saved.has(item.key))[d.notebookAudio];
    speakEnglish(word.en,()=>{
      const status=document.querySelector('#vocab-status');
      if (status) status.textContent='Chưa phát được âm thanh trên trình duyệt này.';
    });
  }
  if ('cardSave' in d || 'notebookRemove' in d) {
    const saved=readNotebook();
    const word='cardSave' in d ? vocabularyCards()[cardIndex] : wordBank.filter(item=>saved.has(item.key))[d.notebookRemove];
    const wasSaved=saved.has(word.key);
    if (wasSaved) saved.delete(word.key);
    else saved.add(word.key);
    localStorage.setItem(notebookKey,JSON.stringify([...saved]));
    if (vocabularySource==='saved') {
      if (vocabularyCards().length===0) vocabularySource=lessons[0].id;
      cardIndex=Math.max(0,Math.min(cardIndex,vocabularyCards().length-1));
      cardFlipped=false;
    }
    render();
    (document.querySelector('[data-card-save]') ?? document.querySelector('[data-vocab-view="notebook"]')).focus();
    document.querySelector('#vocab-status').textContent=wasSaved?'Đã bỏ lưu từ.':'Đã thêm từ vào sổ tay.';
  }
  if ('lesson' in d) { lesson=lessons[d.lesson]; navigate('lesson'); }
  if (d.pick) { page='pick'; game={mode:d.pick}; render(); window.scrollTo(0,0); }
  if ('play' in d) { lesson=lessons[d.play]; start(game.mode); }
  if (d.start) start(d.start);
  if ('unitGames' in d) { lesson=lessons[d.unitGames]; navigate('unit-games'); }
  if ('unitQuiz' in d) { lesson=lessons[d.unitQuiz]; start('quiz'); }
  if ('review' in d) startReview(textbookReviews.find(review=>review.id===d.review));
  if ('retry' in d) startReview(game.review,game.responses.filter(response=>!response.correct).map(response=>response.question));
  if (d.unitAudio) speakEnglish(unitAudio(lesson,d.unitAudio),()=>{
    const status=button.closest('.study-body')?.querySelector('[data-audio-status]');
    if (status) status.textContent='Chưa phát được âm thanh trên trình duyệt này.';
  });
  if ('speak' in d) speakEnglish(lesson.items[d.speak][0],()=>{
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
    game.feedback=correct?(game.retry?'Chính xác!':'Chính xác! +10 XP'):'Đáp án đúng là “'+answer+'”.';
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
  if ('sync' in d) { await refresh(); if (page==='progress') render(); }
});
app.addEventListener('submit', async event=>{
  event.preventDefault();
  const form=event.target;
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
    if (page==='home' && document.activeElement?.id!=='grade') render();
    if (page==='progress' || (page==='auth' && event==='INITIAL_SESSION' && session)) render();
  },0);
});
