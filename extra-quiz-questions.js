// Prompt | correct answer | three distractors | explanation.
const banks = {
  'tense-present-simple': [
    'My uncle _____ the news before breakfast every day.|watches|watch|is watch|have watched|Every day chỉ thói quen. Watch thêm -es sau chủ ngữ số ít.',
    'The Earth _____ around the Sun.|moves|move|moving|have moved|Đây là sự thật, nên dùng hiện tại đơn. The Earth là số ít.',
    'Our neighbours _____ coffee after dinner.|don’t drink|doesn’t drink|don’t drinks|not drink|Our neighbours là số nhiều. Dùng don’t + nguyên mẫu.',
    '_____ your brother walk to school every day?|Does|Do|Is|Are|Dùng Does để hỏi về thói quen của chủ ngữ số ít, rồi giữ walk ở dạng nguyên mẫu.',
    'The teachers _____ a meeting every Monday.|have|has|having|is having|The teachers là chủ ngữ số nhiều, nên dùng have trong hiện tại đơn.'
  ],
  'tense-present-continuous': [
    'Please keep quiet. The baby _____ right now.|is sleeping|are sleeping|is sleep|have slept|Right now cho biết việc đang xảy ra. The baby đi với is + sleeping.',
    'Look! The children _____ a kite in the park.|are flying|is flying|are fly|flies|The children là số nhiều. Dùng are + flying.',
    'I _____ my coat at the moment. I’m holding it.|am not wearing|isn’t wearing|am not wear|not wearing|Sau I dùng am not + wearing để phủ định việc đang diễn ra.',
    'Why _____ right now?|are you laughing|do you laughing|is you laughing|are you laugh|Câu hỏi hiện tại tiếp diễn đảo are lên trước you, rồi dùng laughing.',
    'Mai normally lives alone, but this week she _____ with her cousins while her flat is being repaired.|is staying|are staying|is stay|have stayed|Việc ở với anh chị em họ chỉ tạm thời trong tuần này. Mai đi với is + staying.'
  ],
  'tense-past-simple': [
    'Yesterday I _____ my keys under the sofa.|found|find|finded|have found|Yesterday chỉ thời điểm đã qua. Found là V2 của find.',
    'We _____ the museum last month because it was closed.|didn’t visit|didn’t visited|don’t visited|not visited|Sau didn’t, visit giữ dạng nguyên mẫu.',
    '_____ the match last night?|Did they win|Did they won|Do they won|Have they win|Last night dùng quá khứ đơn. Câu hỏi có did + they + win.',
    'The school play _____ at seven last Friday.|began|begin|begun|beginned|Quá khứ đơn của begin là began. Begun là quá khứ phân từ.',
    'I _____ ill on Monday, so I stayed home.|was|were|am|be|Dùng was với I trong quá khứ.'
  ],
  'tense-past-continuous': [
    'At six yesterday, the students _____ for their concert. They hadn’t finished rehearsing.|were practising|was practising|are practising|practise|Buổi tập đang diễn ra lúc sáu giờ hôm qua. The students đi với were + practising.',
    'I _____ across the bridge when it started to rain.|was walking|am walking|were walking|walks|Việc đi bộ đang diễn ra thì trời bắt đầu mưa. I đi với was + walking.',
    'The children _____ attention when the coach gave the instructions, so they missed them.|weren’t paying|wasn’t paying|aren’t paying|weren’t pay|The children là số nhiều. Dùng weren’t + paying trong quá khứ tiếp diễn phủ định.',
    '_____ when the alarm went off?|Were you sleeping|Were you sleep|Was you sleeping|Are you sleeping|Đảo were trước you để hỏi về hành động đang diễn ra khi chuông reo.',
    'While Dad was washing the dishes, Mum _____ the kitchen floor.|was cleaning|were cleaning|is cleaning|has cleaned|Hai hoạt động đang diễn ra song song trong quá khứ. Mum đi với was + cleaning.'
  ],
  'tense-present-perfect': [
    'How many books _____ so far this month?|have you read|have you reading|has you read|did you reading|So far nối khoảng thời gian với hiện tại. Đảo have lên trước you, rồi dùng V3 read.',
    'We _____ that café since it opened.|have visited|has visited|have visit|are visited|Since nêu mốc bắt đầu, nên dùng have + visited.',
    'Nhi _____ her project yet.|hasn’t finished|haven’t finished|hasn’t finish|isn’t finished|Nhi là số ít. Dùng hasn’t + finished để nói việc chưa xong.',
    'They have known each other _____ primary school.|since|for|ago|during|Primary school chỉ mốc bắt đầu, nên dùng since.',
    'The shop has been open _____ two hours.|for|since|ago|yet|Two hours là độ dài thời gian. Dùng for.'
  ],
  'tense-future-will': [
    'Someone is at the door. I _____ who it is.|will check|will checks|will to check|will checking|Đây là quyết định vừa đưa ra. Sau will dùng check.',
    'I promise we _____ your secret.|won’t tell|won’t told|will not telling|don’t will tell|Lời hứa phủ định dùng won’t + nguyên mẫu tell.',
    'You look tired. I _____ the rest of the work for you.|will do|will doing|will does|will to do|Đây là lời đề nghị giúp đỡ. Dùng will + do.',
    '_____ you help me carry this box, please?|Will|Are will|Do will|Will to|Đặt Will trước chủ ngữ you để đưa ra lời nhờ vả.',
    'I think the match _____ close, but I’m not sure.|will be|will being|will is|will to be|I think giới thiệu dự đoán. Will đi với nguyên mẫu be.'
  ],
  'tense-future-going-to': [
    'I have bought the paint. I _____ my room this weekend.|am going to paint|is going to paint|am going paint|am going to painted|Việc mua sơn cho thấy kế hoạch có trước. I đi với am going to + paint.',
    'Look at that glass on the edge! It _____.|is going to fall|are going to fall|is going to falls|is going fall|Vị trí của cốc là dấu hiệu hiện tại. It đi với is going to + fall.',
    'They have made a plan. They _____ a short video tomorrow.|are going to film|is going to film|are going film|are going to filmed|Dự định đã có. They đi với are going to + film.',
    'She has decided to stay home. She _____ to the party.|isn’t going to go|aren’t going to go|isn’t going go|isn’t going to goes|She đi với isn’t going to + nguyên mẫu go.',
    'What _____ after you finish school?|are you going to do|is you going to do|are you going do|are you going to doing|Câu hỏi về dự định dùng are + you + going to + do.'
  ],
  passive: [
    'The library _____ by the caretaker every morning before classes.|is cleaned|cleans|are cleaned|is clean|The library là thứ được dọn. Chủ ngữ số ít dùng is + cleaned.',
    'The windows _____ at the moment. Please wait outside.|are being replaced|is being replaced|are replacing|have replace|At the moment chỉ việc đang diễn ra. Bị động hiện tại tiếp diễn dùng are being + replaced.',
    'Three computers _____ since Monday, and all of them work now.|have been repaired|has been repaired|have repaired|have been repair|Three computers là thứ được sửa. Dùng have been + repaired ở hiện tại hoàn thành.',
    'The invitations _____ last night.|were sent|was sent|are sent|sent|Last night chỉ quá khứ. The invitations số nhiều nên dùng were + sent.',
    'These forms must _____ before Friday.|be submitted|submitted|be submit|being submitted|Bị động sau must dùng be + quá khứ phân từ submitted.'
  ]
};

export const extraQuizQuestions=Object.fromEntries(Object.entries(banks).map(([id,rows])=>[
  id, rows.map(row=>{
    const [prompt,...answers]=row.split('|');
    const explanation=answers.pop();
    return {prompt,answers,explanation};
  })
]));
