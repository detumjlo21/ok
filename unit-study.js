import { grade10Study } from './grade-10-study';

const storageKey = 'lingo-bloom-unit-study';
const titles = [
  ['Getting Started','Khởi động'], ['Language','Từ vựng, phát âm và ngữ pháp'],
  ['Reading','Đọc hiểu'], ['Speaking','Luyện nói'], ['Listening','Luyện nghe'],
  ['Writing','Luyện viết'], ['Communication','Giao tiếp'], ['Looking Back & Project','Ôn lại và dự án']
];

function readProgress() {
  try { return JSON.parse(localStorage.getItem(storageKey) || '{}') ?? {}; }
  catch { return {}; }
}

export function unitStudyCount(lesson) {
  const completed = readProgress()[lesson.id] ?? [];
  return titles.filter((_, index)=>completed.includes(index)).length;
}

export function updateUnitStudy(lesson, index, checked) {
  if (!titles[index]) return;
  const progress = readProgress();
  const completed = new Set(progress[lesson.id] ?? []);
  if (checked) completed.add(index);
  else completed.delete(index);
  progress[lesson.id] = [...completed];
  localStorage.setItem(storageKey, JSON.stringify(progress));
}

export function unitAudio(lesson, kind) {
  const material = grade10Study[lesson.unit-1];
  return kind==='sounds' ? material.sounds.replace(/ \([^)]*\)/g,'').replaceAll(' · ','. ') : material.listening;
}

export function renderUnitStudy(lesson, vocabulary) {
  const item = grade10Study[lesson.unit-1];
  const completed = readProgress()[lesson.id] ?? [];
  const selfCheck = (question, answer, transcript='') => `
    <p class="study-question" lang="en"><strong>${question}</strong></p>
    <details class="study-answer"><summary>${transcript?'Xem lời thoại và đáp án':'Xem đáp án'}</summary>
      ${transcript?`<p lang="en">${transcript}</p>`:''}<p lang="en">${answer}</p>
    </details>`;
  const sections = [
    `<p lang="en">${item.starter}</p><p>Trả lời bằng 2–3 câu trước khi xem phần từ vựng.</p>`,
    `<p><strong>${lesson.target}</strong></p><p>${lesson.description}</p>
      <p><strong>Phát âm</strong> · ${item.pronunciation}</p>
      <p lang="en">${item.sounds}</p><button class="outline" data-unit-audio="sounds">Nghe từ và câu mẫu</button>
      <p data-audio-status role="status"></p>${vocabulary}`,
    `<p lang="en">${item.reading}</p>${selfCheck(item.readingCheck,item.readingAnswer)}`,
    `<p lang="en">${item.speaking}</p><p>Nói khoảng 30–60 giây. Dùng ít nhất hai từ hoặc cụm từ trong Unit.</p>
      <p lang="en"><strong>${item.speakingStart}</strong></p>`,
    `<p>Nghe một lần để nắm ý, rồi nghe lại để tìm chi tiết.</p>
      <button class="outline" data-unit-audio="listening">Nghe đoạn tiếng Anh</button><p data-audio-status role="status"></p>
      ${selfCheck(item.listeningCheck,item.listeningAnswer,item.listening)}`,
    `<p>${item.writing}</p><p>Tự rà lại bài viết: đã trả lời đủ yêu cầu, dùng đúng mẫu ngữ pháp và kiểm tra chính tả chưa?</p>`,
    `<blockquote lang="en">${item.communication.replace(' B: ','<br>B: ')}</blockquote>
      <p>Đọc theo hai vai, sau đó thay đổi một chi tiết và diễn lại.</p>`,
    `<p>${item.project}</p><p>Sau khi hoàn thành, tự giới thiệu sản phẩm của bạn bằng tiếng Anh trong một phút.</p>
      <button class="primary" data-start="quiz">Kiểm tra cuối Unit</button>`
  ];
  return `<section aria-labelledby="unit-study-title" class="unit-study">
    <div class="section-heading"><h2 id="unit-study-title">Các chặng học</h2><span id="study-count" aria-live="polite">${unitStudyCount(lesson)}/${titles.length} chặng</span></div>
    <progress class="study-progress" id="study-progress" max="${titles.length}" value="${unitStudyCount(lesson)}" aria-label="Tiến độ các chặng học trong Unit"></progress>
    <p>Đánh dấu từng chặng sau khi hoàn thành. Dấu học được ghi nhớ trên trình duyệt này.</p>
    ${titles.map(([en,vi],index)=>`<details class="study-section" ${index===0?'open':''}>
      <summary><span class="study-number">${index+1}</span><span><strong>${vi}</strong><small lang="en">${en}</small></span></summary>
      <div class="study-body">${sections[index]}
        <label class="study-check"><input type="checkbox" data-study-step="${index}" ${completed.includes(index)?'checked':''}> Đánh dấu đã học</label>
      </div>
    </details>`).join('')}
  </section>`;
}
