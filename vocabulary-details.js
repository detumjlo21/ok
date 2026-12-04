// Broad British English IPA and the grammatical role used in each lesson.
const types = {
  n:'noun · danh từ', np:'noun phrase · cụm danh từ',
  v:'verb · động từ', vp:'verb phrase · cụm động từ',
  adv:'adverb · trạng từ', nv:'noun / verb · danh từ / động từ',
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

// Extra study words in Global Success 10 unit order, with original examples.
const unitWords = [
  [
    ['benefit','n','ˈbenɪfɪt','Lợi ích','One benefit of sharing chores is that everyone has more free time.'],
    ['bond','n','bɒnd','Sự gắn bó, kết nối','Cooking together helps build a close bond between us.'],
    ['breadwinner','n','ˈbredwɪnə','Người trụ cột đi làm nuôi gia đình','My aunt is the main breadwinner in her family.'],
    ['character','n','ˈkærəktə','tính cách','Keeping promises is part of building good character.'],
    ['cheer up','v','tʃɪər ˈʌp','Cổ vũ, làm cho ai đó vui lên','We made a card to cheer up our sister.'],
    ['damage','v','ˈdæmɪdʒ','Phá hỏng, làm hỏng','Too much water can damage the wooden table.'],
    ['gratitude','n','ˈɡrætɪtjuːd','Sự biết ơn, lòng biết ơn','I wrote a note to show my gratitude.'],
    ['grocery','n','ˈɡrəʊsəri','Thực phẩm và tạp hóa (thường dùng dạng số nhiều: groceries)','We do our grocery shopping on Saturdays.'],
    ['heavy lifting','n','ˌhevi ˈlɪftɪŋ','Mang vác nặng','We asked a neighbour to help with the heavy lifting.'],
    ['homemaker','n','ˈhəʊmmeɪkə','người nội trợ','A homemaker often plans meals for the whole family.'],
    ['laundry','n','ˈlɔːndri','Quần áo, đồ giặt là','Please put your dirty laundry in the basket.'],
    ['manner','n','ˈmænə','Tác phong, cách ứng xử','She spoke to the children in a calm manner.'],
    ['responsibility','n','rɪˌspɒnsəˈbɪləti','trách nhiệm','Feeding the cat is my responsibility.'],
    ['routine','n','ruːˈtiːn','Lệ thường, công việc hằng ngày','Setting the table is part of our evening routine.'],
    ['rubbish','n','ˈrʌbɪʃ','Rác rưởi','I take out the rubbish after dinner.'],
    ['spotlessly','adv','ˈspɒtləsli','Sạch không tì vết','My brother left the kitchen spotlessly clean.'],
    ['strengthen','v','ˈstreŋθən','Củng cố, làm mạnh thêm','Family meals can strengthen the bond between parents and children.'],
    ['support','nv','səˈpɔːt','sự hỗ trợ; hỗ trợ, ủng hộ','My parents support me, and I’m grateful for their support.'],
    ['truthful','adj','ˈtruːθfəl','Trung thực','My parents encourage me to be truthful about my mistakes.'],
    ['value','n','ˈvæljuː','giá trị','Honesty is an important value in our home.'],
    ['washing-up','n','ˌwɒʃɪŋ ˈʌp','Rửa chén bát','There was a lot of washing-up after the family dinner.']
  ],
  [
    ['adopt','v','əˈdɒpt','theo, chọn theo','Our family decided to adopt a greener lifestyle.'],
    ['appliance','n','əˈplaɪəns','thiết bị, dụng cụ','This kitchen appliance uses very little electricity.'],
    ['awareness','n','əˈweənəs','nhận thức','The campaign raises awareness of plastic pollution.'],
    ['calculate','v','ˈkælkjəleɪt','tính toán','We calculate how much water we use each week.'],
    ['carbon footprint','n','ˌkɑːbən ˈfʊtprɪnt','dấu chân carbon, lượng phát thải carbon','Cycling to school can reduce your carbon footprint.'],
    ['chemical','n','ˈkemɪkəl','hóa chất','The factory stopped using a harmful chemical.'],
    ['eco-friendly','adj','ˌiːkəʊ ˈfrendli','thân thiện với môi trường','Our club designed eco-friendly packaging.'],
    ['electrical','adj','ɪˈlektrɪkəl','thuộc về điện','We repair electrical equipment instead of throwing it away.'],
    ['emission','n','ɪˈmɪʃən','sự thải ra, thoát ra','The emission of carbon dioxide contributes to global warming.'],
    ['encourage','v','ɪnˈkʌrɪdʒ','khuyến khích, động viên','Our teachers encourage us to bring reusable bottles.'],
    ['energy','n','ˈenədʒi','năng lượng','Turning off the lights saves energy.'],
    ['estimate','v','ˈestɪmeɪt','ước tính, ước lượng','The pupils estimate how much paper the school wastes each month.'],
    ['global','adj','ˈɡləʊbəl','toàn cầu','Plastic pollution is a global problem.'],
    ['human','n','ˈhjuːmən','con người','Like all living things, every human needs clean water.'],
    ['issue','n','ˈɪʃuː','vấn đề','Air pollution is a serious issue in many cities.'],
    ['lifestyle','n','ˈlaɪfstaɪl','lối sống, cách sống','A greener lifestyle can start with small daily changes.'],
    ['litter','n','ˈlɪtə','rác thải vứt bừa bãi','The pupils picked up litter around the playground.'],
    ['material','n','məˈtɪəriəl','nguyên liệu, vật liệu','Bamboo is a useful material for making baskets.'],
    ['organic','adj','ɔːˈɡænɪk','hữu cơ','My grandparents grow organic vegetables.'],
    ['public transport','n','ˌpʌblɪk ˈtrænspɔːt','giao thông công cộng','I use public transport when it rains.'],
    ['refillable','adj','ˌriːˈfɪləbəl','có thể làm đầy lại','I take a refillable bottle to football practice.'],
    ['resource','n','rɪˈzɔːs','tài nguyên','Fresh water is a valuable natural resource.'],
    ['sustainable','adj','səˈsteɪnəbəl','bền vững','The school is looking for a sustainable way to save water.']
  ],
  [
    ['talented','adj','ˈtæləntɪd','có tài năng','A talented pianist opened the concert.'],
    ['judge','n','dʒʌdʒ','giám khảo','Each judge gave the singer a score.'],
    ['contestant','n','kənˈtestənt','thí sinh','The youngest contestant played the guitar.'],
    ['perform','v','pəˈfɔːm','biểu diễn','Our school band will perform on Friday.'],
    ['competition','n','ˌkɒmpəˈtɪʃən','cuộc thi','Mai entered a singing competition.'],
    ['eliminate','v','ɪˈlɪmɪneɪt','loại khỏi cuộc thi','The judges eliminate one contestant after each round.'],
    ['vote','v','vəʊt','bình chọn','You can vote for your favourite performer.'],
    ['melody','n','ˈmelədi','giai điệu','I can still remember the melody of that song.'],
    ['concert','n','ˈkɒnsət','buổi hòa nhạc','The students organised a concert in the hall.'],
    ['stage','n','steɪdʒ','sân khấu','The singer walked slowly onto the stage.']
  ],
  [
    ['voluntary','adj','ˈvɒləntri','tự nguyện','Participation in the clean-up is voluntary.'],
    ['charity','n','ˈtʃærəti','tổ chức từ thiện','The charity provides meals to older people.'],
    ['donation','n','dəʊˈneɪʃən','khoản quyên góp','A small donation can buy several notebooks.'],
    ['disadvantaged','adj','ˌdɪsədˈvɑːntɪdʒd','có hoàn cảnh khó khăn','The club supports disadvantaged children.'],
    ['remote area','np','rɪˌməʊt ˈeəriə','vùng xa xôi','A team delivered winter clothes to a remote area.'],
    ['benefit','v','ˈbenɪfɪt','mang lại lợi ích cho','The new reading room will benefit local children.'],
    ['contribute','v','kənˈtrɪbjuːt','đóng góp','Everyone can contribute an idea to the project.'],
    ['fundraising event','np','ˈfʌndreɪzɪŋ ɪˈvent','sự kiện gây quỹ','We sold handmade cards at the fundraising event.'],
    ['take part in','vp','teɪk ˈpɑːt ɪn','tham gia','Would you like to take part in the book drive?'],
    ['shelter','n','ˈʃeltə','nơi trú ẩn','The shelter gives people a warm place to sleep.']
  ],
  [
    ['invention','n','ɪnˈvenʃən','phát minh','The invention made it easier to store food.'],
    ['inventor','n','ɪnˈventə','nhà phát minh','The inventor explained how the machine worked.'],
    ['artificial intelligence','np','ˌɑːtɪfɪʃəl ɪnˈtelɪdʒəns','trí tuệ nhân tạo','Artificial intelligence can help sort images.'],
    ['robot','n','ˈrəʊbɒt','rô-bốt','The robot can follow a line on the floor.'],
    ['software','n','ˈsɒftweə','phần mềm','I used free software to edit the recording.'],
    ['hardware','n','ˈhɑːdweə','phần cứng','A keyboard is a piece of computer hardware.'],
    ['application','n','ˌæplɪˈkeɪʃən','ứng dụng','This application reminds me to drink water.'],
    ['laboratory','n','ləˈbɒrətri','phòng thí nghiệm','The students tested the battery in the laboratory.'],
    ['experiment','n','ɪkˈsperɪmənt','thí nghiệm','In our experiment, sunlight powered a small fan.'],
    ['convenient','adj','kənˈviːniənt','tiện lợi','A portable charger is convenient on long journeys.']
  ],
  [
    ['gender equality','np','ˈdʒendər iˈkwɒləti','bình đẳng giới','Our class discussed gender equality in sports.'],
    ['discrimination','n','dɪˌskrɪmɪˈneɪʃən','sự phân biệt đối xử','The law protects workers from discrimination.'],
    ['equal pay','np','ˌiːkwəl ˈpeɪ','mức lương bình đẳng','The workers called for equal pay for work of equal value.'],
    ['treat','v','triːt','đối xử','We should treat every applicant fairly.'],
    ['domestic violence','np','dəˌmestɪk ˈvaɪələns','bạo lực gia đình','The centre supports survivors of domestic violence.'],
    ['child marriage','np','ˈtʃaɪld ˌmærɪdʒ','tảo hôn','Education can help prevent child marriage.'],
    ['leadership','n','ˈliːdəʃɪp','khả năng lãnh đạo','The project helped pupils develop leadership skills.'],
    ['qualified','adj','ˈkwɒlɪfaɪd','đủ năng lực hoặc có bằng cấp phù hợp','Both candidates are qualified for the job.'],
    ['workforce','n','ˈwɜːkfɔːs','lực lượng lao động','Many graduates will join the workforce this summer.'],
    ['promote','v','prəˈməʊt','thúc đẩy','The campaign aims to promote fair treatment at work.']
  ],
  [
    ['international organisation','np','ˌɪntəˈnæʃənəl ˌɔːɡənaɪˈzeɪʃən','tổ chức quốc tế','An international organisation funded the training course.'],
    ['peacekeeping','n','ˈpiːskiːpɪŋ','hoạt động gìn giữ hòa bình','The officer received training in peacekeeping.'],
    ['economic growth','np','ˌiːkəˈnɒmɪk ɡrəʊθ','tăng trưởng kinh tế','New trade links can support economic growth.'],
    ['trade','n','treɪd','thương mại','Trade connects local businesses with customers abroad.'],
    ['representative','n','ˌreprɪˈzentətɪv','người đại diện','A representative from each country attended the meeting.'],
    ['essential','adj','ɪˈsenʃəl','thiết yếu','Clean water is essential for good health.'],
    ['technical support','np','ˌteknɪkəl səˈpɔːt','hỗ trợ kỹ thuật','The organisation provided technical support to local schools.'],
    ['education programme','np','ˌedʒuˈkeɪʃən ˈprəʊɡræm','chương trình giáo dục','The education programme offers free lessons to children.'],
    ['global issue','np','ˌɡləʊbəl ˈɪʃuː','vấn đề toàn cầu','Climate change is a global issue.'],
    ['cooperate','v','kəʊˈɒpəreɪt','hợp tác','The two countries cooperate on public health projects.']
  ],
  [
    ['face-to-face learning','np','ˌfeɪs tə ˈfeɪs ˈlɜːnɪŋ','học trực tiếp','Face-to-face learning is useful for group discussions.'],
    ['access','v','ˈækses','truy cập','Students can access the videos from home.'],
    ['learning materials','np','ˈlɜːnɪŋ məˈtɪəriəlz','tài liệu học tập','Our teacher uploaded the learning materials yesterday.'],
    ['assignment','n','əˈsaɪnmənt','bài tập được giao','I finished the assignment before dinner.'],
    ['submit','v','səbˈmɪt','nộp','Please submit your work by Friday.'],
    ['feedback','n','ˈfiːdbæk','ý kiến phản hồi','My teacher’s feedback helped me improve my essay.'],
    ['interaction','n','ˌɪntərˈækʃən','sự tương tác','Pair work increases interaction in class.'],
    ['flexible','adj','ˈfleksəbəl','linh hoạt','The online course has a flexible schedule.'],
    ['learning platform','np','ˈlɜːnɪŋ ˈplætfɔːm','nền tảng học tập','We use a learning platform to share our homework.'],
    ['take notes','vp','teɪk nəʊts','ghi chép','I take notes while listening to a lecture.']
  ],
  [
    ['biodiversity','n','ˌbaɪəʊdaɪˈvɜːsəti','đa dạng sinh học','Wetlands help maintain biodiversity.'],
    ['deforestation','n','diːˌfɒrɪˈsteɪʃən','nạn phá rừng','Deforestation leaves many animals without shelter.'],
    ['global warming','np','ˌɡləʊbəl ˈwɔːmɪŋ','sự nóng lên toàn cầu','Global warming can change rainfall patterns.'],
    ['greenhouse gas','np','ˈɡriːnhaʊs ɡæs','khí nhà kính','Methane is a greenhouse gas.'],
    ['ecosystem','n','ˈiːkəʊsɪstəm','hệ sinh thái','A pond is a small ecosystem.'],
    ['conservation','n','ˌkɒnsəˈveɪʃən','sự bảo tồn','The park teaches visitors about wildlife conservation.'],
    ['extinction','n','ɪkˈstɪŋkʃən','sự tuyệt chủng','Habitat loss can drive a species to extinction.'],
    ['threaten','v','ˈθretən','đe dọa','Plastic waste can threaten marine life.'],
    ['raise awareness','vp','reɪz əˈweənəs','nâng cao nhận thức','The posters raise awareness of water pollution.'],
    ['take action','vp','teɪk ˈækʃən','hành động','Students can take action by reducing food waste.']
  ],
  [
    ['ecotourism','n','ˈiːkəʊtʊərɪzəm','du lịch sinh thái','Ecotourism can bring income to nearby villages.'],
    ['tourist attraction','np','ˈtʊərɪst əˈtrækʃən','điểm thu hút khách du lịch','The waterfall is a popular tourist attraction.'],
    ['destination','n','ˌdestɪˈneɪʃən','điểm đến','The island is our final destination.'],
    ['local community','np','ˌləʊkəl kəˈmjuːnəti','cộng đồng địa phương','The local community runs several homestays.'],
    ['nature reserve','np','ˈneɪtʃə rɪˌzɜːv','khu bảo tồn thiên nhiên','We saw rare birds in the nature reserve.'],
    ['wildlife','n','ˈwaɪldlaɪf','động vật hoang dã','Keep a safe distance from wildlife.'],
    ['souvenir','n','ˌsuːvəˈnɪə','quà lưu niệm','I bought a handmade basket as a souvenir.'],
    ['responsible tourism','np','rɪˌspɒnsəbəl ˈtʊərɪzəm','du lịch có trách nhiệm','Responsible tourism respects local customs.'],
    ['environmental impact','np','ɪnˌvaɪrənˈmentəl ˈɪmpækt','tác động đến môi trường','We discussed the environmental impact of the new resort.'],
    ['respect local customs','vp','rɪˌspekt ˌləʊkəl ˈkʌstəmz','tôn trọng phong tục địa phương','Ask your guide how to respect local customs.']
  ]
];

export const extraVocabulary = unitWords.map(unit => unit.map(([en,type,ipa,vi,example]) => ({
  en, type:types[type], ipa, vi, example
})));
