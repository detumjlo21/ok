// Each row contains a sentence with a blank, the correct form, three distractors, then the explanation.
const banks = {
  abilities: [
    'I can _____ in the pool.|swim|swims|swimming|to swim|Sau can, dùng động từ nguyên mẫu không có to. Vì vậy chọn swim.',
    'She can _____ a cat.|draw|draws|drawing|to draw|Can không thay đổi theo chủ ngữ she. Động từ sau can giữ dạng nguyên mẫu draw.',
    'They can _____ together.|dance|dances|dancing|to dance|Sau can, dùng dance ở dạng nguyên mẫu.',
    'He _____ sing yet.|can’t|doesn’t can|not can|can to|Yet cho thấy người đó vẫn chưa biết hát. Dùng can’t + sing để nói chưa có khả năng.',
    '_____ you ride a bike?|Can|Do can|Are can|Does can|Đưa Can lên trước chủ ngữ you để hỏi về khả năng. Ride giữ dạng nguyên mẫu.'
  ],
  'past-holiday': [
    'I _____ my grandparents last weekend.|visited|visit|visits|am visiting|Last weekend chỉ thời điểm đã kết thúc. Visit là động từ có quy tắc nên thêm -ed.',
    'We _____ to the beach yesterday.|went|go|goes|goed|Yesterday yêu cầu quá khứ đơn. Went là dạng quá khứ bất quy tắc của go.',
    'Last summer, we _____ at a hotel.|stayed|stay|stays|will stay|Last summer chỉ thời gian đã qua. Stay thêm -ed thành stayed.',
    'She _____ photos on yesterday’s trip.|took|takes|take|has taken|Chuyến đi đã diễn ra hôm qua. Took là dạng quá khứ của take trong take photos.',
    'He didn’t _____ last summer.|travel|travelled|travels|travelling|Didn’t đã mang dấu hiệu quá khứ, nên động từ theo sau giữ dạng nguyên mẫu travel.'
  ],
  comparatives: [
    'My brother is _____ than me.|taller|tall|more taller|tallest|Than báo hiệu so sánh hơn. Tính từ ngắn tall thêm -er thành taller.',
    'This village is _____ than that city.|smaller|smallest|more smaller|small|Small là tính từ ngắn nên thêm -er. Than nối với đối tượng được so sánh.',
    'The market is _____ than the park.|more crowded|crowded|most crowded|more crowd|Crowded dùng more để tạo dạng so sánh hơn: more crowded than.',
    'This bag is more expensive _____ that one.|than|as|to|of|Than đứng sau cụm so sánh hơn more expensive để giới thiệu vật được đem ra so sánh.',
    'This route is _____ than the old one.|better|good|best|more better|Better là dạng so sánh hơn bất quy tắc của good.'
  ],
  connectors: [
    'I stayed inside _____ it was raining.|because|so|or|but|Trời mưa là nguyên nhân ở trong nhà. Because giới thiệu nguyên nhân.',
    'My hands were cold, _____ I put on gloves.|so|because|or|but|Đeo găng là kết quả của việc tay bị lạnh. So nối nguyên nhân với kết quả.',
    'I was tired, _____ I still finished my homework.|but|because|or|so|Việc vẫn làm xong bài tương phản với việc bị mệt. But nối hai ý tương phản.',
    'She speaks both English _____ French.|and|or|because|but|Cấu trúc both … and … dùng để nói cả tiếng Anh lẫn tiếng Pháp.',
    'You can choose either tea _____ juice.|or|and|but|because|Cấu trúc either … or … nêu hai lựa chọn: trà hoặc nước trái cây.'
  ],
  'first-conditional': [
    'If it _____ tomorrow, we’ll stay indoors.|rains|will rain|rain|raining|Câu điều kiện loại 1 dùng hiện tại đơn sau if. Chủ ngữ it đi với rains.',
    'If we _____ now, we’ll arrive on time.|leave|will leave|leaving|leaves|Trong mệnh đề if của điều kiện loại 1, dùng hiện tại đơn. Sau we dùng leave.',
    'You’ll improve if you _____ every day.|practise|will practise|practises|practising|You’ll improve nằm ở mệnh đề kết quả. Mệnh đề if dùng hiện tại đơn: you practise.',
    'If we fix the tap, we will _____ water.|save|saves|saving|saved|Sau will dùng động từ nguyên mẫu save.',
    'If you leave late, you _____ the bus.|will miss|will misses|will missing|will to miss|Leave late là điều kiện có thể xảy ra. Mệnh đề kết quả dùng will + miss.'
  ],
  'reported-speech': [
    '“I am tired,” Mia said yesterday. Mia said that she _____ tired then.|was|were|will be|be|Lời nói trực tiếp dùng am. Khi kể lại với said và then, lùi về was để nói trạng thái lúc đó.',
    'Leo _____ me that he needed help.|told|said|says|spoke|Tell có thể đi trực tiếp với người nghe: told me that. Với say phải dùng said to me.',
    '“Are you ready?” she asked. She asked _____ I was ready.|if|that|what|where|Câu hỏi gốc trả lời có hoặc không, nên câu tường thuật dùng asked if.',
    '“Where do you live?” he asked. He asked where _____.|I lived|did I live|do I live|lived I|Câu hỏi tường thuật giữ trật tự chủ ngữ rồi đến động từ: where I lived. Không đảo trợ động từ.',
    '“Wait here,” the guide said to us. The guide told us _____ there.|to wait|wait|waiting|waited|Lời yêu cầu được tường thuật bằng told + người nghe + to + động từ nguyên mẫu.'
  ],
  passive: [
    'Paper _____ every Friday.|is collected|is collect|collects|is collecting|Paper là thứ được thu gom. Hiện tại đơn bị động với paper dùng is + collected.',
    'The bridge _____ in 2010.|was built|is built|builds|has been built|In 2010 chỉ thời điểm quá khứ. The bridge là chủ ngữ số ít nên dùng was + built.',
    'All students _____ to yesterday’s ceremony.|were invited|was invited|are invited|invited|Yesterday chỉ quá khứ, all students là số nhiều và được mời. Dùng were + invited.',
    'The books will _____ tomorrow.|be delivered|delivered|delivers|be delivering|Các cuốn sách được giao trong tương lai. Sau will, cấu trúc bị động là be + delivered.',
    'These jars can _____ many times.|be reused|been reused|are reused|be reuse|Sau can, cấu trúc bị động là be + quá khứ phân từ reused.'
  ],
  perfect: [
    'We have lived here _____ six years.|for|since|ago|yet|Six years là một khoảng thời gian, nên dùng for.',
    'Mai has studied here _____ September.|since|for|ago|yet|September là mốc bắt đầu, nên dùng since.',
    'He has already _____ the report.|finished|finish|finishes|finishing|Sau has cần quá khứ phân từ. Finish thêm -ed thành finished.',
    'We haven’t received it _____.|yet|ago|yesterday|last week|Yet thường ở cuối câu hiện tại hoàn thành phủ định để nói việc vẫn chưa xảy ra.',
    'This is new to me. I have never _____ it before.|tried|try|tries|trying|Hiện tại hoàn thành dùng have + quá khứ phân từ tried. Never đứng giữa have và tried.'
  ],
  'complex-sentences': [
    '_____ the task was difficult, we completed it.|Although|Despite|Because of|In spite of|Sau chỗ trống là mệnh đề the task was difficult. Although nối mệnh đề này với kết quả tương phản.',
    '_____ the delay, we finished on time.|Despite|Although|Even though|Unless|The delay là cụm danh từ, nên đứng sau despite. Although và even though cần mệnh đề.',
    'Even though she _____ nervous, she spoke clearly.|was|being|be|been|Sau even though cần một mệnh đề có chủ ngữ và động từ chia thì. She đi với was ở quá khứ.',
    'If I _____ more time, I would practise daily.|had|would have|having|has|Đây là giả định hiện tại. Câu điều kiện loại 2 dùng quá khứ đơn had trong mệnh đề if.',
    'If I had enough experience, I _____ for the job.|would apply|would applied|would applying|would to apply|Mệnh đề kết quả của điều kiện loại 2 dùng would + động từ nguyên mẫu apply.'
  ]
};

export const grammarQuestions = Object.fromEntries(
  Object.entries(banks).map(([id, rows]) => [id, rows.map(row => {
    const [prompt, ...answers] = row.split('|');
    const explanation = answers.pop();
    return { prompt, answers, explanation };
  })])
);
