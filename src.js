import { createClient } from '@supabase/supabase-js';
import 'lucide-static/font/lucide.css';
import { lessons as allLessons } from './lessons';
import './style.css';

const app = document.querySelector('#app');
const { VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: key } = import.meta.env;
const db = url && key ? createClient(url, key) : null;
const icon = name => '<i class="icon icon-' + name + '" aria-hidden="true"></i>';
const modes = { quiz: 'Kiểm tra', sprint: 'Quiz tốc độ', match: 'Ghép cặp từ' };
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
let grade = grades.includes(savedGrade) ? savedGrade : 1;
let lessons = allLessons.filter(item=>item.grade===grade);
let page = 'home', lesson = lessons[0], game, session, attempts = readLocal(), timer, syncError = '', authMode = 'login';
const pendingPrefix = 'lingo-bloom-pending:';
const pendingRows = userId => {
  const prefix = pendingPrefix + userId + ':';
  return Object.keys(localStorage)
    .filter(key => key.startsWith(prefix))
    .map(key => [key, JSON.parse(localStorage.getItem(key))]);
};
const nav = [['home','house','Tổng quan'],['lessons','book-open','Bài học'],['games','gamepad-2','Trò chơi'],['progress','chart-no-axes-column','Tiến độ']];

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
  return {streak, xp:attempts.reduce((sum,a)=>sum+a.score*10,0), done:lessons.filter(item=>attempts.some(a=>a.lesson_id===item.id)).length};
};
function lessonCards() {
  return '<div class="cards">' + lessons.map((l,index) => `
    <article class="lesson-card"><div class="card-top"><span class="tile ${l.color}">${icon(l.icon)}</span><span class="level">Lớp ${l.grade} · ${l.topic}</span></div>
    <h3>${l.title}</h3><p>${l.description}</p>
    <button class="text-btn" data-lesson="${index}">Vào bài học ${icon('arrow-right')}</button></article>`).join('') + '</div>';
}
function modeCards() {
  return `<div class="game-cards">
    <article class="mode-card"><span class="tile peach">${icon('zap')}</span><div><h3>Quiz tốc độ</h3><p>Trả lời 5 câu trong 30 giây.</p></div><button class="icon-btn" data-pick="sprint" aria-label="Chơi Quiz tốc độ">${icon('arrow-right')}</button></article>
    <article class="mode-card"><span class="tile lilac">${icon('puzzle')}</span><div><h3>Ghép cặp từ</h3><p>Nối cụm từ tiếng Anh với nghĩa tiếng Việt.</p></div><button class="icon-btn" data-pick="match" aria-label="Chơi Ghép cặp từ">${icon('arrow-right')}</button></article></div>`;
}
function render() {
  const {streak,xp,done} = stats();
  const nextLesson = lessons.findIndex(l=>!attempts.some(a=>a.lesson_id===l.id));
  const active = {lesson:'lessons',game:'games',result:'games',pick:'games'}[page] || page;
  app.innerHTML = `<aside class="sidebar"><button class="brand" data-page="home"><span>${icon('sprout')}</span><strong>${siteName}</strong></button>
  <nav aria-label="Điều hướng chính">${nav.map(([id,i,label])=>`<button class="${active===id?'active':''}" ${active===id?'aria-current="page"':''} data-page="${id}">${icon(i)}<span>${label}</span></button>`).join('')}</nav>
  <div class="side-foot"><span class="tile mint">${icon('languages')}</span><div><strong>Tiếng Anh</strong><small>Lớp ${grade}</small></div></div></aside>
  <div class="workspace"><header class="topbar"><span>${nav.find(([id])=>id===active)?.[2] || 'Tài khoản'}</span><button class="account" data-page="auth">${icon('user-round')} ${session?'Tài khoản':'Đăng nhập'}</button></header>
  <main id="content">${['home','lessons','games','pick','progress'].includes(page)?`<div class="grade-picker"><label for="grade">Lớp của bạn</label><select id="grade">${grades.map(value=>`<option value="${value}" ${value===grade?'selected':''}>Lớp ${value}</option>`).join('')}</select></div>`:''}${content({streak,xp,done,nextLesson})}</main></div>`;
}
function content({streak,xp,done,nextLesson}) {
  const metrics = `<div class="metrics">
    <div><span class="tile peach">${icon('flame')}</span><div><strong>${streak} ngày</strong><small>Chuỗi ngày học</small></div></div>
    <div><span class="tile mint">${icon('zap')}</span><div><strong>${xp} XP</strong><small>Điểm kinh nghiệm</small></div></div>
    <div><span class="tile lilac">${icon('trophy')}</span><div><strong>${done}/${lessons.length}</strong><small>Chủ đề đã luyện lớp ${grade}</small></div></div>
    </div>`;
  if (page==='home') return `<div class="intro"><h1>${siteName}<span>.</span></h1><p>Chọn lớp từ 1 đến 12 để xem bài học và luyện tập qua trò chơi.</p></div>
    <section class="hero"><div class="hero-copy"><span class="tag">${icon('sparkles')} LỚP ${grade}</span><h2>Bài học tiếng Anh<br>lớp ${grade}</h2><p>Luyện từ vựng, mẫu câu và ngữ pháp qua ví dụ và bài kiểm tra ngắn.</p><button class="primary light" data-lesson="${Math.max(0,nextLesson)}">${nextLesson<0?'Ôn tập':'Bắt đầu học'} ${icon('arrow-right')}</button></div>
    <img src="/fox.webp" alt="" class="hero-art"></section>
    ${metrics}<section><div class="section-heading"><div><h2>Bài học của bạn</h2><p>Chọn một chủ đề để bắt đầu luyện tập.</p></div><button class="text-btn" data-page="lessons">Tất cả bài học ${icon('arrow-right')}</button></div>${lessonCards()}</section>
    <section><div class="section-heading"><div><h2>Trò chơi luyện tập</h2><p>Ôn lại từ vừa học qua hai thử thách.</p></div></div>${modeCards()}</section>`;
  if (page==='lessons') return `<div class="intro"><h1>Bài học lớp ${grade}<span>.</span></h1><p>Học cụm từ tiếng Anh và luyện phản xạ với bài kiểm tra ngắn.</p></div>${lessonCards()}`;
  if (page==='games') return `<div class="intro"><h1>Trò chơi<span>.</span></h1><p>Chọn một thử thách rồi chọn chủ đề bạn muốn ôn tập.</p></div>${modeCards()}`;
  if (page==='pick') return `<button class="text-btn back" data-page="games">${icon('arrow-left')} Trò chơi</button><div class="intro"><h1>${modes[game.mode]}<span>.</span></h1><p>Chọn chủ đề để chơi.</p></div><div class="cards">${lessons.map((l,i)=>`<article class="lesson-card"><span class="tile ${l.color}">${icon(l.icon)}</span><h3>${l.title}</h3><p>${l.description}</p><button class="primary" data-play="${i}">Chơi ngay ${icon('arrow-right')}</button></article>`).join('')}</div>`;
  if (page==='lesson') return `<button class="text-btn back" data-page="lessons">${icon('arrow-left')} Bài học</button><div class="intro"><h1>${lesson.title}<span>.</span></h1><p>${lesson.description}</p></div>
  <div class="words">${lesson.items.map(([en,vi,example],i)=>`<article><button class="icon-btn" data-speak="${i}" aria-label="Nghe ${escapeHTML(en)}">${icon('volume-2')}</button><div><strong lang="en">${en}</strong><small>${vi}</small></div><p lang="en">${example}</p></article>`).join('')}</div>
  <p id="speech-status" role="status"></p><div class="actions"><button class="primary" data-start="quiz">Làm bài kiểm tra ${icon('arrow-right')}</button><button class="outline" data-start="sprint">${icon('zap')} Quiz tốc độ</button><button class="outline" data-start="match">${icon('puzzle')} Ghép cặp từ</button></div>`;
  if (page==='game') return renderGame();
  if (page==='result') return `<article class="panel result"><span class="tile mint">${icon('trophy')}</span><h1>${game.expired?'Hết giờ!':'Hoàn thành!'}</h1><p>${lesson.title} · ${modes[game.mode]}</p><div class="score">${game.score}/${lesson.items.length}</div><p>Bạn nhận được <strong>+${game.score*10} XP</strong>.</p><p id="save-status" role="status">${game.saveStatus}</p><div class="actions"><button class="primary" data-start="${game.mode}">Chơi lại</button><button class="outline" data-page="progress">Xem tiến độ</button></div></article>`;
  if (page==='progress') return `<div class="intro"><h1>Tiến độ<span>.</span></h1><p>${session?'Kết quả được lưu vào tài khoản của bạn.':'Bạn đang học thử. Kết quả được lưu trên trình duyệt này.'}</p></div>${metrics}
    ${syncError?`<p role="alert">${syncError} <button class="text-btn" data-sync>Thử lại</button></p>`:''}<section><div class="section-heading"><h2>Lịch sử luyện tập</h2></div><div class="words">${attempts.length?attempts.map(a=>`<article><span class="tile mint">${icon('check')}</span><div><strong>${allLessons.find(l=>l.id===a.lesson_id)?.title || 'Bài luyện tập'}</strong><small>${allLessons.find(l=>l.id===a.lesson_id)?.grade ? 'Lớp '+allLessons.find(l=>l.id===a.lesson_id).grade+' · ' : ''}${modes[a.mode] || 'Kiểm tra'} · ${new Date(a.completed_at).toLocaleDateString('vi-VN')}</small></div><b>${a.score}/${a.total}</b></article>`).join(''):'<p class="empty">Hoàn thành bài kiểm tra hoặc trò chơi đầu tiên để xem điểm tại đây.</p>'}</div></section>`;
  return `<article class="panel auth"><h1>${session?'Tài khoản':authMode==='signup'?'Tạo tài khoản':'Đăng nhập'}<span>.</span></h1>
  ${session?`<p>${escapeHTML(session.user.email)}</p><button class="outline" data-logout>Đăng xuất</button>`:db?`<p>Lưu điểm và xem tiến độ trên các thiết bị.</p><form><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Mật khẩu<input name="password" type="password" autocomplete="${authMode==='signup'?'new-password':'current-password'}" minlength="6" required></label><button class="primary" type="submit">${authMode==='signup'?'Tạo tài khoản':'Đăng nhập'}</button></form><button class="text-btn" data-auth-toggle>${authMode==='signup'?'Đã có tài khoản? Đăng nhập':'Chưa có tài khoản? Đăng ký'}</button>`:'<p>Bản này đang chạy ở chế độ học thử.</p>'}
  <p id="auth-status" role="status"></p></article>`;
}
function renderGame() {
  const {mode, order, index, score, selected, choices, paired, left, seconds, feedback} = game;
  const matching = mode === 'match';
  const grammar = lesson.topic === 'Ngữ pháp';
  const [phrase,meaning,example] = lesson.items[order[index]];
  const phraseStart=example.toLowerCase().indexOf(phrase.toLowerCase());
  const question=grammar && phraseStart>=0
    ? example.slice(0,phraseStart)+'_____ '+example.slice(phraseStart+phrase.length).trimStart()
    : phrase;
  return `<button class="text-btn back" data-page="games">${icon('arrow-left')} Trò chơi</button><div class="intro"><h1>${modes[mode]}<span>.</span></h1><p>${lesson.title}</p></div>
    <article class="panel game-panel"><div class="game-meta"><span>${matching?`Đã ghép ${paired.size}/5`:`Câu ${index+1}/5`}</span><span>${mode==='sprint'?icon('timer')+` <b id="clock">${seconds}s</b>`:score*10+' XP'}</span></div>
    <progress max="5" value="${matching?paired.size:index+(selected!==null?1:0)}" aria-label="Tiến độ bài kiểm tra"></progress>
    ${matching?`<h2>Ghép từ với nghĩa tương ứng</h2><div class="match-grid"><div>${[0,1,2,3,4].map(i=>`<button class="choice ${left===i?'chosen':''} ${paired.has(i)?'correct':''}" data-left="${i}" ${paired.has(i)?'disabled':''} lang="en">${lesson.items[i][0]}</button>`).join('')}</div><div>${order.map(i=>`<button class="choice ${paired.has(i)?'correct':''}" data-right="${i}" ${paired.has(i)||left===null?'disabled':''}>${lesson.items[i][1]}</button>`).join('')}</div></div><p role="status">${feedback}</p>`:
    `<p class="prompt">${grammar?'Điền cụm từ phù hợp với nghĩa “'+escapeHTML(meaning)+'”.':'Cụm từ này có nghĩa là gì?'}</p><h2 lang="en">${escapeHTML(question)}</h2>
    <div class="answers">${choices.map((i,n)=>`<button class="choice ${selected===null?'':i===order[index]?'correct':i===selected?'wrong':''}" data-answer="${i}" ${selected===null?'':'disabled'}><span>${'ABCD'[n]}</span>${lesson.items[i][grammar?0:1]}</button>`).join('')}</div>
    <p role="status">${feedback}</p>${selected!==null?`<button class="primary" data-next>${index===4?'Xem kết quả':'Câu tiếp theo'} ${icon('arrow-right')}</button>`:''}`}</article>`;
}
function setChoices() {
  const answer = game.order[game.index];
  game.choices = shuffle([answer,...shuffle([0,1,2,3,4].filter(i=>i!==answer)).slice(0,3)]);
}
function start(mode) {
  clearInterval(timer);
  game = {mode, index:0, score:0, order:shuffle([0,1,2,3,4]), selected:null, seconds:30, feedback:'', paired:new Set(), misses:new Set(), left:null};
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
  const row={id:crypto.randomUUID(),lesson_id:lesson.id,mode:game.mode,score:game.score,total:5,completed_at:new Date().toISOString()};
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
  if (event.target.id!=='grade') return;
  const selected=Number(event.target.value);
  if (!grades.includes(selected)) return;
  grade=selected;
  localStorage.setItem(gradeKey,String(grade));
  lessons=allLessons.filter(item=>item.grade===grade);
  lesson=lessons[0];
  render();
  document.querySelector('#grade').focus();
});
app.addEventListener('click',async event=>{
  const button=event.target.closest('button');
  if (!button || button.disabled) return;
  const d=button.dataset;
  if (d.page) navigate(d.page);
  if ('lesson' in d) { lesson=lessons[d.lesson]; navigate('lesson'); }
  if (d.pick) { page='pick'; game={mode:d.pick}; render(); window.scrollTo(0,0); }
  if ('play' in d) { lesson=lessons[d.play]; start(game.mode); }
  if (d.start) start(d.start);
  if ('speak' in d) {
    if (!('speechSynthesis' in window)) {
      document.querySelector('#speech-status').textContent='Trình duyệt này chưa hỗ trợ phát âm.';
      return;
    }
    const utterance=new SpeechSynthesisUtterance(lesson.items[d.speak][0]);
    utterance.lang='en-US';
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  }
  if ('answer' in d) {
    game.selected=Number(d.answer);
    const correct=game.selected===game.order[game.index];
    game.score+=Number(correct);
    const answer=lesson.items[game.order[game.index]][lesson.topic==='Ngữ pháp'?0:1];
    game.feedback=correct?'Chính xác! +10 XP':'Đáp án đúng là “'+answer+'”.';
    render();
    document.querySelector('[data-next]').focus();
  }
  if ('next' in d) {
    if (game.index===4) return finish();
    game.index++;
    game.selected=null;
    game.feedback='';
    setChoices();
    render();
    document.querySelector('[data-answer]').focus();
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
    if (['home','progress'].includes(page) || (page==='auth' && event==='INITIAL_SESSION')) render();
  },0);
});
