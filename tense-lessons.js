const topics = [
  ['present-simple','Hiện tại đơn','Present simple',
    'Dùng cho thói quen, sự thật và lịch cố định. Với he, she, it, động từ thường thêm -s hoặc -es.',
    ['S + V/V-s/es','S + do/does not + V','Do/Does + S + V?'],
    'Sau does hoặc doesn’t, dùng động từ nguyên mẫu. Với động từ be, dùng am/is/are và đảo be lên đầu khi hỏi.',
    [
      ['works','làm việc (ngôi thứ ba số ít)','She works at a library.','She usually _____ at a library.','work|is working|worked','Usually nói về thói quen. She đi với works.'],
      ['study','học','We study together on Fridays.','We _____ together every Friday.','studies|studying|is studying','Every Friday chỉ thói quen. Sau we dùng study.'],
      ['doesn’t eat','không ăn','He doesn’t eat meat.','My brother is vegetarian. He _____ meat.','don’t eat|doesn’t eats|not eat','Dùng doesn’t với he, sau đó dùng eat ở dạng nguyên mẫu.'],
      ['do you play','bạn có chơi không','Do you play tennis every week?','How often _____ tennis?','does you play|do you plays|are you play','Câu hỏi với you dùng do + chủ ngữ + động từ nguyên mẫu.'],
      ['opens','mở cửa','The museum opens at nine.','According to its regular schedule, the museum _____ at nine.','open|opening|have opened','Lịch cố định dùng hiện tại đơn. The museum là số ít nên dùng opens.']
    ]],
  ['present-continuous','Hiện tại tiếp diễn','Present continuous',
    'Dùng cho việc đang xảy ra hoặc tình huống tạm thời quanh thời điểm nói.',
    ['S + am/is/are + V-ing','S + am/is/are not + V-ing','Am/Is/Are + S + V-ing?'],
    'So sánh: I study every evening là thói quen. I am studying now là việc đang diễn ra.',
    [
      ['is reading','đang đọc','She is reading a novel.','Look! She _____ a novel right now.','reads|read|are reading','Right now chỉ việc đang diễn ra. She đi với is + reading.'],
      ['am waiting','đang đợi','I am waiting for the bus.','I can’t leave yet. I _____ for the bus right now.','are waiting|waits|am wait','Với I dùng am + waiting.'],
      ['are playing','đang chơi','They are playing outside.','Listen! They _____ a game outside right now.','plays|is playing|are play','They đi với are, sau đó dùng playing.'],
      ['isn’t working','đang không hoạt động','The printer isn’t working.','The printer _____ right now. Try the other one.','aren’t working|isn’t work|not working','The printer là số ít, nên dùng isn’t + working.'],
      ['are you doing','bạn đang làm gì','What are you doing now?','What _____ right now?','is you doing|are you do|do you doing','Đảo are lên trước you, rồi dùng doing.']
    ]],
  ['past-simple','Quá khứ đơn','Past simple',
    'Dùng cho sự việc đã kết thúc trong quá khứ. Động từ thường thêm -ed, còn động từ bất quy tắc có dạng riêng.',
    ['S + V2/V-ed','S + did not + V','Did + S + V?'],
    'Sau did hoặc didn’t, dùng động từ nguyên mẫu. Với be, dùng was/were mà không thêm did.',
    [
      ['visited','đã đến thăm','We visited Hue last summer.','We _____ Hue last summer.','visit|will visit|have visited','Last summer là thời điểm đã kết thúc. Visit thêm -ed.'],
      ['went','đã đi','They went home at six.','Yesterday they _____ home at six.','goed|go|have gone','Yesterday yêu cầu quá khứ đơn. Went là quá khứ của go.'],
      ['didn’t buy','đã không mua','I didn’t buy the jacket.','I tried on the jacket yesterday, but I _____ it.','didn’t bought|don’t buy|not buy','Didn’t đã mang dấu hiệu quá khứ, nên theo sau là buy.'],
      ['Did she call','cô ấy đã gọi chưa','Did she call you yesterday?','_____ you yesterday?','Did she called|Does she called|Has she call','Câu hỏi quá khứ đơn dùng did + she + call.'],
      ['were','đã ở (chủ ngữ số nhiều)','They were at home last night.','They _____ at home last night.','was|is|be','Last night chỉ quá khứ và they đi với were.']
    ]],
  ['past-continuous','Quá khứ tiếp diễn','Past continuous',
    'Dùng cho hành động đang diễn ra tại một thời điểm trong quá khứ hoặc làm nền cho một việc xen vào.',
    ['S + was/were + V-ing','S + was/were not + V-ing','Was/Were + S + V-ing?'],
    'So sánh: We were studying when the lights went out. Việc học đang diễn ra, còn đèn tắt là sự việc xen vào.',
    [
      ['were sorting','đang phân loại trong quá khứ','We were sorting books when the lights went out.','We _____ books when the lights went out.','are sorting|have sorted|sort','Việc phân loại đang diễn ra thì đèn tắt. We đi với were + sorting.'],
      ['was cooking','đang nấu ăn trong quá khứ','She was cooking when I arrived.','When I arrived, she _____ dinner and hadn’t finished yet.','is cooking|were cooking|cook','Việc nấu ăn đang diễn ra lúc tôi tới. She đi với was + cooking.'],
      ['were waiting','đang đợi trong quá khứ','They were waiting for the train at eight.','At eight yesterday, they _____ for the train. They were still there at half past eight.','are waiting|was waiting|have waited','Đó là hành động đang tiếp diễn tại một thời điểm đã qua. They đi với were.'],
      ['wasn’t listening','đã không chú ý nghe','He wasn’t listening when the teacher called his name.','He _____ when the teacher called his name, so he didn’t hear her.','weren’t listening|isn’t listening|wasn’t listen','He đi với wasn’t + listening trong dạng phủ định quá khứ tiếp diễn.'],
      ['were you doing','lúc đó bạn đang làm gì','What were you doing at midnight?','What _____ when I called you last night?','was you doing|were you do|are you doing','Câu hỏi dùng were + you + doing để hỏi việc đang xảy ra lúc cuộc gọi đến.']
    ]],
  ['present-perfect','Hiện tại hoàn thành','Present perfect',
    'Dùng cho trải nghiệm, việc có kết quả liên quan đến hiện tại hoặc việc bắt đầu trong quá khứ và còn tiếp tục.',
    ['S + have/has + V3','S + have/has not + V3','Have/Has + S + V3?'],
    'Dùng since với mốc bắt đầu, for với khoảng thời gian. Dùng quá khứ đơn nếu nêu thời điểm đã kết thúc như yesterday.',
    [
      ['has finished','đã hoàn thành (kết quả hiện tại)','She has finished her homework.','She _____ her homework, so she can go out now.','have finished|has finish|is finished','Kết quả liên quan đến hiện tại. She đi với has + finished.'],
      ['have seen','đã xem (trải nghiệm)','We have seen that film twice.','We _____ that film twice so far.','has seen|have saw|are seeing','So far chỉ khoảng thời gian tới hiện tại. Saw là V2, seen mới là V3.'],
      ['since','kể từ một mốc thời gian','I have lived here since 2020.','I have lived here _____ 2020.','for|ago|yet','2020 là mốc bắt đầu, nên dùng since.'],
      ['for','trong một khoảng thời gian','They have been friends for five years.','They have been friends _____ five years.','since|ago|already','Five years là khoảng thời gian, nên dùng for.'],
      ['haven’t received','vẫn chưa nhận được','We haven’t received the email yet.','We _____ the email yet.','hasn’t received|haven’t receive|aren’t received','We đi với haven’t + received. Yet thường đứng cuối câu phủ định.']
    ]],
  ['future-will','Tương lai với will','Future with will',
    'Dùng will cho quyết định ngay lúc nói, lời hứa, lời đề nghị giúp đỡ và dự đoán dựa trên suy nghĩ.',
    ['S + will + V','S + will not (won’t) + V','Will + S + V?'],
    'Sau will hoặc won’t luôn dùng động từ nguyên mẫu. So với be going to, will thường phù hợp khi quyết định vừa được đưa ra.',
    [
      ['will answer','sẽ trả lời','The phone is ringing. I’ll answer it.','The phone is ringing. Don’t get up. I _____ it.','will answers|will to answer|will answering','Người nói vừa quyết định nghe máy. Dùng will + answer.'],
      ['will call','sẽ gọi','I promise I will call you.','I promise I _____ you when I arrive.','will calls|will calling|will to call','Đây là lời hứa. Sau will dùng call.'],
      ['won’t forget','sẽ không quên','I won’t forget your birthday.','Don’t worry. I _____ your birthday.','won’t forgot|will not forgetting|don’t will forget','Won’t là dạng rút gọn của will not và đi với forget.'],
      ['will help','sẽ giúp','Those bags look heavy. I’ll help you.','Those bags look heavy. I _____ you with them.','will helps|will to help|am will help','Người nói đề nghị giúp ngay lúc đó. Dùng will + help.'],
      ['Will it be','liệu nó sẽ như thế nào','Will it be cold tomorrow?','_____ cold tomorrow, do you think?','Will it is|It will being|Does it will be','Đưa will lên trước it để hỏi, còn be giữ dạng nguyên mẫu.']
    ]],
  ['future-going-to','Tương lai với be going to','Future with be going to',
    'Dùng be going to cho dự định có từ trước hoặc dự đoán dựa trên dấu hiệu đang thấy.',
    ['S + am/is/are going to + V','S + am/is/are not going to + V','Am/Is/Are + S + going to + V?'],
    'So sánh: I’ll help you! là lời đề nghị vừa đưa ra. I’m going to study tonight là kế hoạch đã có.',
    [
      ['am going to visit','dự định đến thăm','I am going to visit my aunt on Sunday.','I booked my ticket yesterday. I _____ my aunt on Sunday.','am going visit|is going to visit|am going to visiting','Việc đặt vé cho thấy dự định đã có. Với I dùng am going to + visit.'],
      ['is going to rain','trời sắp mưa','Look at those dark clouds. It is going to rain.','Look at those dark clouds! It _____ soon.','are going to rain|is going to rains|is going rain','Mây đen là dấu hiệu hiện tại. It đi với is going to + rain.'],
      ['are going to plant','dự định trồng','We are going to plant trees on Saturday.','We already bought the seedlings. We _____ trees on Saturday.','is going to plant|are going to planted|going to plant','Việc mua cây giống cho thấy kế hoạch đã có. We đi với are going to + plant.'],
      ['isn’t going to join','không định tham gia','He isn’t going to join the club.','He has decided to spend his time elsewhere. He _____ the club.','aren’t going to join|isn’t going join|isn’t going to joins','He đi với isn’t going to. Join giữ dạng nguyên mẫu.'],
      ['are they going to stay','họ định ở đâu','Where are they going to stay?','Where _____ during their holiday?','Is they going to stay|Are they going stay|Do they going to stay','Đảo are lên trước they trong câu hỏi, rồi dùng going to + stay.']
    ]]
];

export const tenseLessons = topics.map(([slug,title,english,description,forms,tip,rows])=>({
  id:'tense-'+slug, title, english, description, forms, tip, grade:10, topic:'Ngữ pháp',
  icon:'book-open', color:'mint',
  items:rows.map(([word,meaning,example])=>[word,meaning,example]),
  exercises:rows.map(([answer,,,prompt,options,explanation])=>({prompt,answers:[answer,...options.split('|')],explanation}))
}));
