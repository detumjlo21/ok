// Broad British English IPA and the grammatical role used in each lesson.
const types = {
  n:'noun · danh từ', np:'noun phrase · cụm danh từ',
  v:'verb · động từ', vp:'verb phrase · cụm động từ',
  adj:'adjective · tính từ', ap:'adjective phrase · cụm tính từ',
  prep:'preposition · giới từ', pp:'prepositional phrase · cụm giới từ',
  conj:'conjunction · liên từ', interj:'interjection · thán từ',
  greeting:'greeting · lời chào', expr:'expression · mẫu diễn đạt',
  clause:'clause · mệnh đề', passive:'passive verb phrase · cụm động từ bị động'
};

const entries = {
  greetings: 'interj:həˈləʊ|expr:naɪs tə ˈmiːt juː|greeting:ɡʊd ˈmɔːnɪŋ|expr:siː juː ˈleɪtə|expr:haʊ ə juː',
  colors: 'adj:red|adj:bluː|adj:ˈjeləʊ|adj:ɡriːn|adj:pɪŋk',
  classroom: 'np:ə pen|np:ə ˈpensəl|np:ə ˈruːlə|np:ən ɪˈreɪzə|np:ə ˈnəʊtbʊk',
  animals: 'n:kæt|n:dɒɡ|n:dʌk|n:ˈræbɪt|n:ˈelɪfənt',
  family: 'n:ˈmʌðə|n:ˈfɑːðə|n:ˈsɪstə|n:ˈbrʌðə|n:ˈɡrænmʌðə',
  abilities: 'vp:kən swɪm|vp:kən drɔː|vp:kən dɑːns|vp:kɑːnt sɪŋ|vp:kɑːnt raɪd ə baɪk',
  daily: 'vp:weɪk ʌp|vp:hæv ˈbrekfəst|vp:ɡəʊ tə skuːl|vp:teɪk ə breɪk|vp:ɡəʊ tə bed',
  'school-subjects': 'n:ˈɪŋɡlɪʃ|n:mæθs|n:ˈsaɪəns|n:ˈmjuːzɪk|n:ɑːt',
  food: 'n:ˈmenjuː|expr:aɪd laɪk|n:ˈwɔːtə|np:ðə bɪl|adj:dɪˈlɪʃəs',
  'past-holiday': 'v:ˈvɪzɪtɪd|v:went|v:steɪd|vp:tʊk ˈfəʊtəʊz|vp:ˈdɪdnt ˈtrævəl',
  neighborhood: 'vp:tɜːn left|vp:tɜːn raɪt|vp:ɡəʊ streɪt|prep:ˈɒpəzɪt|prep:nekst tə',
  comparatives: 'ap:ˈtɔːlə ðən|ap:ˈsmɔːlə ðən|ap:mɔː ˈkraʊdɪd ðən|ap:mɔː ɪkˈspensɪv ðən|ap:ˈbetə ðən',
  'healthy-habits': 'vp:ɡet ɪˈnʌf sliːp|vp:drɪŋk ˈwɔːtə|vp:skɪp ˈbrekfəst|vp:steɪ ˈæktɪv|vp:teɪk ə rest',
  connectors: 'conj:bɪˈkɒz|conj:səʊ|conj:bʌt|conj:ænd|conj:ɔː',
  environment: 'vp:rɪˈdjuːs weɪst|vp:ˌriːˈjuːz kənˈteɪnəz|vp:ˌriːˈsaɪkəl ˈpeɪpə|vp:seɪv ˈenədʒi|vp:prəˈtekt ˈwaɪldlaɪf',
  'first-conditional': 'clause:ɪf ɪt reɪnz|clause:ɪf wiː liːv naʊ|clause:ɪf juː ˈstʌdi|vp:wɪl seɪv ˈwɔːtə|vp:wɪl mɪs ðə bʌs',
  travel: 'np:ˈherɪtɪdʒ saɪt|np:ˈɡaɪdɪd tʊə|np:ˈləʊkəl kwɪˈziːn|np:ˈtrævəl aɪˈtɪnərəri|vp:prɪˈzɜːv trəˈdɪʃənz',
  'reported-speech': 'expr:sed ðət|expr:təʊld miː ðət|expr:ɑːskt ɪf|expr:ɑːskt weə|vp:təʊld əs tə weɪt',
  community: 'v:ˌvɒlənˈtɪə|vp:reɪz fʌndz|vp:dəʊˈneɪt səˈplaɪz|vp:ˈɔːɡənaɪz ə ˈwɜːkʃɒp|vp:səˈpɔːt ˈləʊkəl ˈfæməliz',
  passive: 'passive:ɪz kəˈlektɪd|passive:wəz bɪlt|passive:wə ɪnˈvaɪtɪd|passive:wɪl bi dɪˈlɪvəd|passive:kən bi ˌriːˈjuːzd',
  'independent-learning': 'vp:set ˌrɪəˈlɪstɪk ɡəʊlz|vp:praɪˈɒrətaɪz tɑːsks|vp:træk ˈprəʊɡres|vp:siːk ˈfiːdbæk|vp:ɪˈvæljueɪt ˈsɔːsɪz',
  perfect: 'vp:həv lɪvd hɪə fə jɪəz|vp:həz ˈstʌdid hɪə sɪns sepˈtembə|vp:həz ɔːlˈredi ˈfɪnɪʃt|vp:ˈhævənt rɪˈsiːvd ɪt jet|vp:həv ˈnevə traɪd ɪt',
  careers: 'vp:əˈplaɪ fər ə pəˈzɪʃən|vp:miːt ðə rɪˈkwaɪəmənts|np:trænsˈfɜːrəbəl skɪlz|vp:ɡeɪn ˈpræktɪkəl ɪkˈspɪəriəns|np:kəˈrɪə ˈprɒspekts',
  'complex-sentences': 'clause:ɔːlˈðəʊ ðə tɑːsk wəz ˈdɪfɪkəlt|pp:dɪˈspaɪt ðə dɪˈleɪ|clause:ˈiːvən ðəʊ ʃi wəz ˈnɜːvəs|clause:ɪf aɪ hæd mɔː taɪm|vp:wʊd əˈplaɪ fə ðə dʒɒb',
  'gs10-unit-1': 'vp:ʃeə tʃɔːz|vp:duː ðə ˌwɒʃɪŋ ˈʌp|vp:set ðə ˈteɪbəl|vp:teɪk tɜːnz|vp:ˈstreŋθən ˈfæməli bɒndz',
  'gs10-unit-2': 'vp:rɪˈdjuːs weɪst|np:ˌsɪŋɡəl ˈjuːs ˈplæstɪk|np:ˌriːˈjuːzəbəl bæɡ|vp:sɔːt ˈrʌbɪʃ|vp:seɪv ɪˌlekˈtrɪsəti',
  'gs10-unit-3': 'np:laɪv pəˈfɔːməns|np:ˈmjuːzɪkəl ˈɪnstrəmənt|n:ˈɔːdiəns|v:rɪˈhɜːs|np:sɒŋ ˈlɪrɪks',
  'gs10-unit-4': 'v:ˌvɒlənˈtɪə|vp:reɪz fʌndz|vp:dəʊˈneɪt bʊks|np:kəˈmjuːnəti ˈprɒdʒekt|vp:dɪˈlɪvə səˈplaɪz',
  'gs10-unit-5': 'n:ˈprəʊtətaɪp|np:ˈpɔːtəbəl dɪˈvaɪs|np:vɔɪs əˈsɪstənt|vp:tʃɑːdʒ ə ˈbætəri|vp:test ə dɪˈzaɪn',
  'gs10-unit-6': 'np:ˈiːkwəl ˌɒpəˈtjuːnətiz|np:ˈdʒendə ˈsteriətaɪp|np:feə ˈtriːtmənt|vp:ʃeə rɪˌspɒnsəˈbɪlətiz|np:kəˈrɪə tʃɔɪs',
  'gs10-unit-7': 'np:ˈmembə steɪt|np:ˈriːdʒənəl kəʊˌɒpəˈreɪʃən|np:ˌɪntəˈnæʃənəl əˈɡriːmənt|np:dɪˈveləpmənt ˈprəʊɡræm|np:hjuːˌmænɪˈteəriən eɪd',
  'gs10-unit-8': 'np:ˈɒnlaɪn kɔːs|np:ˈblendɪd ˈlɜːnɪŋ|np:ˈdɪdʒɪtəl ˈnəʊtbʊk|vp:wɜːk ət jər əʊn peɪs|np:ˌɪntərˈæktɪv kwɪz',
  'gs10-unit-9': 'np:eə pəˈluːʃən|np:ɪnˈdeɪndʒəd ˈspiːʃiːz|np:ˈnætʃərəl ˈhæbɪtæt|vp:prəˈtekt ˌbaɪəʊdaɪˈvɜːsəti|np:ˈkliːn ʌp kæmˈpeɪn',
  'gs10-unit-10': 'np:ˈɡaɪdɪd ˈneɪtʃə wɔːk|np:ˈləʊkəl ɡaɪd|vp:steɪ ɒn ðə treɪl|vp:ˈmɪnɪmaɪz jər ˈɪmpækt|vp:səˈpɔːt ˈləʊkəl ˈbɪznɪsɪz'
};

export const vocabularyDetails = Object.fromEntries(
  Object.entries(entries).map(([id, row])=>[id,row.split('|').map(entry=>{
    const [type,ipa] = entry.split(':');
    return { type:types[type], ipa };
  })])
);
