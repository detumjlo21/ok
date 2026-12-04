const commonMeanings = {
  a:'một', an:'một', the:'mạo từ xác định', and:'và', or:'hoặc', but:'nhưng',
  because:'bởi vì', with:'với', without:'không có', from:'từ', to:'đến',
  in:'trong', on:'trên', at:'ở, tại', of:'của', for:'cho',
  i:'tôi', you:'bạn', he:'anh ấy', she:'cô ấy', we:'chúng tôi', they:'họ',
  is:'là, thì, ở', are:'là, thì, ở', was:'đã là, đã ở', were:'đã là, đã ở',
  have:'có', went:'đã đi', go:'đi', come:'đến', see:'nhìn thấy',
  read:'đọc', write:'viết', learn:'học', study:'học, nghiên cứu', speak:'nói',
  school:'trường học', student:'học sinh', teacher:'giáo viên',
  book:'sách', lesson:'bài học', family:'gia đình', friend:'bạn bè',
  garden:'khu vườn', beautiful:'xinh đẹp', happy:'vui vẻ', important:'quan trọng',
  water:'nước', music:'âm nhạc', community:'cộng đồng', homework:'bài tập về nhà',
  environment:'môi trường', pollution:'ô nhiễm', invention:'phát minh',
  volunteer:'tình nguyện viên, làm tình nguyện', recycling:'việc tái chế'
};

const cache = new Map();

async function getJSON(url) {
  const response = await fetch(url, {signal:AbortSignal.timeout(9000)});
  if (!response.ok) throw new Error('Dictionary request failed');
  return response.json();
}

export async function lookupWord(word) {
  const key = word.toLowerCase().replaceAll('’',"'");
  if (cache.has(key)) return cache.get(key);
  const encoded = encodeURIComponent(key);
  const [dictionary,translation] = await Promise.allSettled([
    getJSON('https://api.dictionaryapi.dev/api/v2/entries/en/'+encoded),
    Object.hasOwn(commonMeanings,key) ? null : getJSON('https://api.mymemory.translated.net/get?q='+encoded+'&langpair=en%7Cvi')
  ]);
  const entry = dictionary.value?.[0];
  const meaning = entry?.meanings?.[0];
  const translated = translation.value;
  const candidate = Number(translated?.responseStatus)===200 && !translated.quotaFinished
    ? translated.responseData?.translatedText : '';
  const vietnamese = Object.hasOwn(commonMeanings,key) ? commonMeanings[key]
    : typeof candidate==='string' && candidate.toLowerCase()!==key ? candidate : '';
  const result = {
    ipa:entry?.phonetic || entry?.phonetics?.find(item=>item.text)?.text,
    type:meaning?.partOfSpeech,
    definition:meaning?.definitions?.[0]?.definition,
    vietnamese
  };
  if (result.ipa || result.definition || result.vietnamese) cache.set(key,result);
  return result;
}
