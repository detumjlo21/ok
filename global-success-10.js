const units = [
  {
    title: 'Family life', translation: 'Cuộc sống gia đình', target: 'Hiện tại đơn và hiện tại tiếp diễn',
    note: 'Dùng hiện tại đơn cho thói quen. Dùng am, is hoặc are + V-ing cho việc đang diễn ra.',
    terms: [
      ['share chores','chia sẻ việc nhà','We share chores every weekend.'],
      ['do the washing-up','rửa bát đĩa','I usually do the washing-up after dinner.'],
      ['set the table','bày bàn ăn','Minh is setting the table now.'],
      ['take turns','luân phiên','We take turns cooking.'],
      ['strengthen family bonds','thắt chặt tình cảm gia đình','Cooking together can strengthen family bonds.']
    ],
    questions: [
      ['Mai usually _____ the table before dinner.','sets','is setting','set','has set', 'Usually diễn tả thói quen nên dùng hiện tại đơn. Chủ ngữ Mai là ngôi thứ ba số ít, vì vậy set thêm -s.'],
      ['Look! Dad _____ dinner right now.','is cooking','cooks','cooked','cook', 'Look! và right now cho biết việc đang xảy ra. Dad là chủ ngữ số ít nên dùng is + cooking.']
    ]
  },
  {
    title: 'Humans and the environment', translation: 'Con người và môi trường', target: 'Will, be going to và câu bị động',
    note: 'Dùng will cho quyết định ngay lúc nói và be going to cho dự định đã có. Dùng be + quá khứ phân từ để chuyển trọng tâm sang đối tượng chịu tác động.',
    terms: [
      ['reduce waste','giảm rác thải','We are going to reduce waste at the school fair.'],
      ['single-use plastic','nhựa dùng một lần','Our class avoids single-use plastic.'],
      ['reusable bag','túi có thể dùng lại','I always carry a reusable bag.'],
      ['sort rubbish','phân loại rác','It takes only a minute to sort rubbish.'],
      ['save electricity','tiết kiệm điện','Turn off the fan to save electricity.']
    ],
    questions: [
      ['We bought the seedlings yesterday. We _____ them this Saturday.','are going to plant','are planted','planted','has planted', 'Việc mua cây giống hôm qua cho thấy kế hoạch trồng đã có từ trước. Với we, dùng are going to + plant.'],
      ['Empty cans _____ for recycling every Monday.','are collected','collect','are collecting','is collected', 'Vỏ lon được thu gom, và every Monday chỉ lịch lặp lại. Chủ ngữ số nhiều dùng are + collected.']
    ]
  },
  {
    title: 'Music', translation: 'Âm nhạc', target: 'Câu ghép và động từ nguyên mẫu',
    note: 'Dùng and, but hoặc so để nối hai mệnh đề độc lập. Sau want dùng to + động từ, còn sau let + tân ngữ dùng động từ nguyên mẫu.',
    terms: [
      ['live performance','buổi biểu diễn trực tiếp','We watched a live performance last night.'],
      ['musical instrument','nhạc cụ','Which musical instrument would you like to play?'],
      ['audience','khán giả','The audience clapped at the end.'],
      ['rehearse','tập dượt','The band needs to rehearse this afternoon.'],
      ['song lyrics','lời bài hát','I wrote down the song lyrics.']
    ],
    questions: [
      ['I wanted to hear the band, _____ I arrived early.','so','or','because','although', 'Đến sớm là kết quả của việc muốn nghe ban nhạc. So nối nguyên nhân với kết quả.'],
      ['Our teacher let us _____ our own song.','choose','to choose','chooses','chosen', 'Sau let + người thực hiện (us), dùng động từ nguyên mẫu không to: choose.']
    ]
  },
  {
    title: 'For a better community', translation: 'Vì một cộng đồng tốt đẹp hơn', target: 'Quá khứ đơn và quá khứ tiếp diễn',
    note: 'Dùng was hoặc were + V-ing cho hành động đang diễn ra trong quá khứ. Một việc xen vào thường dùng quá khứ đơn và có thể đi sau when.',
    terms: [
      ['volunteer','làm tình nguyện','My friends volunteer at a community centre.'],
      ['raise funds','gây quỹ','The club held a fair to raise funds.'],
      ['donate books','quyên góp sách','We decided to donate books to the library.'],
      ['community project','dự án cộng đồng','Their community project started in May.'],
      ['deliver supplies','chuyển đồ tiếp tế','The team helped deliver supplies to the village.']
    ],
    questions: [
      ['We _____ books when the lights went out.','were sorting','are sorting','sort','have sorted', 'Việc phân loại sách đang diễn ra thì đèn tắt, một sự việc xen vào trong quá khứ. Với we dùng quá khứ tiếp diễn were + sorting. Are sorting diễn tả việc đang xảy ra ở hiện tại.'],
      ['While Lan was packing food, the delivery van _____.','arrived','arrives','has arrived','is arriving', 'Lan đang đóng gói thì xe đến. Dùng quá khứ đơn arrived cho sự việc xảy ra trong lúc hành động kia đang tiếp diễn.']
    ]
  },
  {
    title: 'Inventions', translation: 'Các phát minh', target: 'Hiện tại hoàn thành, danh động từ và to-infinitive',
    note: 'Dùng have hoặc has + quá khứ phân từ cho việc có liên hệ với hiện tại. Sau enjoy dùng V-ing, còn sau decide dùng to + động từ.',
    terms: [
      ['prototype','mẫu thử','The students have built a working prototype.'],
      ['portable device','thiết bị di động','This portable device fits in my pocket.'],
      ['voice assistant','trợ lý giọng nói','A voice assistant can set a timer.'],
      ['charge a battery','sạc pin','Sunlight can help charge a battery.'],
      ['test a design','thử nghiệm một thiết kế','The group met to test a design.']
    ],
    questions: [
      ['The team _____ three prototypes so far.','has built','builds','is building','has build', 'So far nghĩa là cho đến hiện tại, nên dùng hiện tại hoàn thành. The team đi với has + built.'],
      ['We enjoy _____ new ideas in the workshop.','testing','to test','tested','tests', 'Sau enjoy, dùng động từ dạng -ing. Vì vậy chọn testing.']
    ]
  },
  {
    title: 'Gender equality', translation: 'Bình đẳng giới', target: 'Bị động với động từ khuyết thiếu',
    note: 'Dùng can, should hoặc must + be + quá khứ phân từ khi muốn nêu khả năng, lời khuyên hoặc yêu cầu ở thể bị động.',
    terms: [
      ['equal opportunities','cơ hội bình đẳng','All pupils deserve equal opportunities.'],
      ['gender stereotype','định kiến giới','The film challenges a common gender stereotype.'],
      ['fair treatment','sự đối xử công bằng','Fair treatment matters in every workplace.'],
      ['share responsibilities','chia sẻ trách nhiệm','Both leaders share responsibilities.'],
      ['career choice','lựa chọn nghề nghiệp','Each student can make their own career choice.']
    ],
    questions: [
      ['Every applicant should _____ fairly.','be treated','be treat','treated','being treated', 'Người nộp đơn là người được đối xử. Sau should, dùng dạng bị động be + treated.'],
      ['School rules must _____ equally to everyone.','be applied','applied','be apply','applying', 'Nội quy là thứ được áp dụng. Sau must, dùng be + quá khứ phân từ applied.']
    ]
  },
  {
    title: 'Viet Nam and international organisations', translation: 'Việt Nam và các tổ chức quốc tế', target: 'So sánh hơn và so sánh nhất',
    note: 'So sánh hai đối tượng với -er hoặc more và than. So sánh một đối tượng với cả nhóm bằng the + -est hoặc the most. Một số tính từ có dạng bất quy tắc.',
    terms: [
      ['member state','quốc gia thành viên','Each member state sent a delegate.'],
      ['regional cooperation','hợp tác khu vực','Regional cooperation helps countries share knowledge.'],
      ['international agreement','thỏa thuận quốc tế','The countries signed an international agreement.'],
      ['development programme','chương trình phát triển','The organisation funds a development programme.'],
      ['humanitarian aid','viện trợ nhân đạo','Local workers helped distribute humanitarian aid.']
    ],
    questions: [
      ['This year’s meeting was _____ than last year’s.','more productive','most productive','productivest','more productiver', 'Than cho biết câu đang so sánh năm nay với năm ngoái. Với productive, dùng more để tạo so sánh hơn.'],
      ['Of the three proposals, this was _____ to carry out.','the easiest','easier than','the most easy than','more easier', 'Of the three proposals cho biết so sánh trong một nhóm ba đối tượng. Easy ở dạng so sánh nhất là the easiest.']
    ]
  },
  {
    title: 'New ways to learn', translation: 'Những cách học mới', target: 'Mệnh đề quan hệ',
    note: 'Dùng who cho người, which cho vật và whose để chỉ sở hữu. Mệnh đề quan hệ bổ sung được ngăn bằng dấu phẩy và không dùng that.',
    terms: [
      ['online course','khóa học trực tuyến','I took an online course during the holiday.'],
      ['blended learning','học tập kết hợp','Our school uses blended learning twice a week.'],
      ['digital notebook','sổ ghi chép điện tử','I keep my ideas in a digital notebook.'],
      ['work at your own pace','học theo tốc độ của mình','This course lets you work at your own pace.'],
      ['interactive quiz','bài trắc nghiệm tương tác','We made an interactive quiz for the class.']
    ],
    questions: [
      ['The tutor, _____ joined last week, teaches online.','who','that','which','whose', 'The tutor chỉ người, và hai dấu phẩy đánh dấu mệnh đề quan hệ bổ sung. Dùng who trong mệnh đề này.'],
      ['I helped the student _____ laptop stopped working.','whose','who','which','whom', 'Chiếc laptop thuộc về học sinh, nên dùng whose đứng trước laptop để chỉ sở hữu.']
    ]
  },
  {
    title: 'Protecting the environment', translation: 'Bảo vệ môi trường', target: 'Câu tường thuật',
    note: 'Khi tường thuật lời nói ở quá khứ, có thể cần lùi thì, đổi đại từ và từ chỉ thời gian. Câu hỏi gián tiếp dùng trật tự chủ ngữ rồi đến động từ.',
    terms: [
      ['air pollution','ô nhiễm không khí','More trees alone cannot solve air pollution.'],
      ['endangered species','loài có nguy cơ tuyệt chủng','The reserve protects several endangered species.'],
      ['natural habitat','môi trường sống tự nhiên','Wetlands are a natural habitat for many birds.'],
      ['protect biodiversity','bảo vệ đa dạng sinh học','Small nature reserves help protect biodiversity.'],
      ['clean-up campaign','chiến dịch dọn vệ sinh','Our clean-up campaign attracted fifty volunteers.']
    ],
    questions: [
      ['“I am planting trees now,” Nam said yesterday. Nam said he _____ trees then.','was planting','is planting','has planted','plants', 'Nam nói ở quá khứ. Tường thuật am planting thành was planting, đồng thời đổi now thành then.'],
      ['“Where do you recycle paper?” Lan asked me where _____.','I recycled paper','did I recycle paper','do I recycle paper','recycled I paper', 'Sau asked me where, câu hỏi gián tiếp dùng trật tự chủ ngữ + động từ: I recycled paper.']
    ]
  },
  {
    title: 'Ecotourism', translation: 'Du lịch sinh thái', target: 'Câu điều kiện loại 1 và loại 2',
    note: 'Dùng if + hiện tại đơn, will + động từ cho điều kiện có thể xảy ra. Dùng if + quá khứ đơn, would + động từ cho giả định ở hiện tại hoặc tương lai.',
    terms: [
      ['guided nature walk','chuyến đi bộ khám phá thiên nhiên có hướng dẫn','We joined a guided nature walk at dawn.'],
      ['local guide','hướng dẫn viên địa phương','A local guide showed us the safest route.'],
      ['stay on the trail','đi đúng đường mòn','Please stay on the trail to protect young plants.'],
      ['minimise your impact','giảm tác động của bạn','Travel in small groups to minimise your impact.'],
      ['support local businesses','ủng hộ các cơ sở kinh doanh địa phương','Visitors can support local businesses by buying local food.']
    ],
    questions: [
      ['If we stay on the trail tomorrow, we _____ fewer plants.','will damage','would damage','damaged','have damaged', 'Việc đi đúng đường mòn ngày mai là điều kiện có thể xảy ra. Mệnh đề kết quả dùng will + damage.'],
      ['If I had more time, I _____ a nature reserve.','would visit','will visit','visit','had visited', 'If I had more time là giả định ở hiện tại, nên mệnh đề kết quả dùng would + visit.']
    ]
  }
];

export const globalSuccess10 = units.map(({title,translation,target,note,terms,questions},index)=>({
  id:`gs10-unit-${index+1}`, grade:10, unit:index+1,
  title, translation, target, description:note, topic:'Từ vựng và ngữ pháp',
  icon:'book-open', color:'mint', items:terms,
  exercises:questions.map(([prompt,...answers])=>{
    const explanation=answers.pop();
    return {prompt,answers,explanation};
  })
}));
