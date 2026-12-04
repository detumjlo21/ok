export const practiceGames = {
  sprint: { title:'Quiz tốc độ', description:'Trả lời 5 câu trong 30 giây.', icon:'zap', color:'peach' },
  match: { title:'Ghép cặp từ', description:'Nối cụm từ tiếng Anh với nghĩa tiếng Việt.', icon:'puzzle', color:'lilac' },
  listen: { title:'Nghe và viết', description:'Nghe phát âm rồi gõ lại từ hoặc cụm từ.', icon:'headphones', color:'mint' },
  sentence: { title:'Xếp từ thành câu', description:'Chạm vào các từ theo thứ tự để dựng lại câu mẫu.', icon:'list-ordered', color:'peach' },
  memory: { title:'Lật thẻ ghi nhớ', description:'Lật hai thẻ để tìm từ tiếng Anh và nghĩa tương ứng.', icon:'layers', color:'lilac' }
};

export function normalizeAnswer(value) {
  return value.toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?…;:]/g,'').replace(/\s+/g,' ').trim();
}

export function speakEnglish(text, onError, rate = 1) {
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
    onError();
    return;
  }
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang='en-GB';
  utterance.rate=rate;
  utterance.onerror=event=>{
    if (!['canceled','interrupted'].includes(event.error)) onError();
  };
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}
