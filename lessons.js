const originals = [
 {id:'greetings', grade:1, title:'Chào hỏi & giới thiệu', topic:'Giao tiếp', icon:'messages-square', color:'mint', description:'Mở đầu cuộc trò chuyện và giới thiệu bản thân.', items:[
 ['Hello','Xin chào','Hello, I’m Anna.'],
 ['Nice to meet you','Rất vui được gặp bạn','Nice to meet you, Ben!'],
 ['Good morning','Chào buổi sáng','Good morning, everyone!'],
 ['See you later','Hẹn gặp lại','See you later, Mia!'],
 ['How are you?','Bạn khỏe không?','Hi, Tom! How are you?']]},
 {id:'daily', grade:4, title:'Cuộc sống hằng ngày', topic:'Từ vựng', icon:'coffee', color:'peach', description:'Nói về những việc bạn làm mỗi ngày.', items:[
 ['Wake up','Thức dậy','I wake up at seven.'],
 ['Have breakfast','Ăn sáng','We have breakfast at home.'],
 ['Go to school','Đi học','I go to school by bus.'],
 ['Take a break','Nghỉ giải lao','Let’s take a break.'],
 ['Go to bed','Đi ngủ','I go to bed at ten.']]},
 {id:'food', grade:5, title:'Gọi món ăn', topic:'Giao tiếp', icon:'utensils', color:'lilac', description:'Dùng I’d like để gọi món lịch sự và Could we have the bill, please? để xin hóa đơn.', items:[
 ['Menu','Thực đơn','May I see the menu?'],
 ['I’d like…','Tôi muốn…','I’d like some soup.'],
 ['Water','Nước','Can I have some water?'],
 ['The bill','Hóa đơn','Could we have the bill, please?'],
 ['Delicious','Ngon','This soup is delicious.']]}
];

const units = [
[1,'colors','Màu sắc','Từ vựng','Dùng It’s + màu sắc để trả lời What colour is it?',
 'red|đỏ|It’s red.;blue|xanh dương|It’s blue.;yellow|vàng|It’s yellow.;green|xanh lá|It’s green.;pink|hồng|It’s pink.'],
[2,'classroom','Đồ dùng học tập','Từ vựng','Dùng a hoặc an trước danh từ đếm được số ít. Chọn a trước âm phụ âm và an trước âm nguyên âm.',
 'a pen|một cây bút mực|This is a pen.;a pencil|một cây bút chì|This is a pencil.;a ruler|một cây thước|I have a ruler.;an eraser|một cục tẩy|I have an eraser.;a notebook|một quyển vở|This is a notebook.'],
[2,'animals','Động vật quanh em','Từ vựng','Hỏi What is it? để nhận diện một con vật. Trả lời It’s a cat hoặc It’s an elephant.',
 'cat|con mèo|It’s a cat.;dog|con chó|It’s a dog.;duck|con vịt|I can see a duck.;rabbit|con thỏ|It’s a rabbit.;elephant|con voi|It’s an elephant.'],
[3,'family','Gia đình','Từ vựng','Dùng This is để giới thiệu một người ở gần và my để nói người đó thuộc gia đình mình.',
 'mother|mẹ|This is my mother.;father|bố|This is my father.;sister|chị hoặc em gái|This is my sister.;brother|anh hoặc em trai|This is my brother.;grandmother|bà|This is my grandmother.'],
[3,'abilities','Nói về khả năng','Ngữ pháp','Dùng can + động từ nguyên mẫu để nói có thể làm gì. Dạng phủ định là can’t. Đặt Can lên đầu câu để hỏi.',
 'can swim|có thể bơi|I can swim.;can draw|có thể vẽ|She can draw.;can dance|có thể nhảy múa|They can dance.;can’t sing|không thể hát|I can’t sing.;can’t ride a bike|không thể đi xe đạp|He can’t ride a bike.'],
[4,'school-subjects','Môn học và thời khóa biểu','Giao tiếp','Khi nói một môn học diễn ra vào ngày nào, dùng on + thứ trong tuần.',
 'English|môn tiếng Anh|I have English on Monday.;maths|môn toán|We have maths on Tuesday.;science|môn khoa học|I like science.;music|môn âm nhạc|We have music on Friday.;art|môn mỹ thuật|My favourite subject is art.'],
[5,'past-holiday','Kỳ nghỉ đã qua','Ngữ pháp','Dùng quá khứ đơn cho sự việc đã kết thúc. Động từ có quy tắc thường thêm -ed, còn go đổi thành went. Sau didn’t, dùng động từ nguyên mẫu.',
 'visited|đã đến thăm|I visited my grandparents.;went|đã đi|We went to the beach.;stayed|đã ở lại|We stayed at a hotel.;took photos|đã chụp ảnh|She took photos.;didn’t travel|đã không đi du lịch|He didn’t travel last summer.'],
[6,'neighborhood','Khu phố và chỉ đường','Giao tiếp','Hỏi Excuse me, where is the…? Khi chỉ đường, dùng động từ nguyên mẫu như turn hoặc go.',
 'turn left|rẽ trái|Turn left at the corner.;turn right|rẽ phải|Turn right after the bridge.;go straight|đi thẳng|Go straight along this road.;opposite|đối diện|The library is opposite the park.;next to|bên cạnh|The bakery is next to the school.'],
[6,'comparatives','So sánh hơn','Ngữ pháp','Tính từ ngắn thường thêm -er. Với nhiều tính từ dài, dùng more. Dùng than để nêu đối tượng so sánh. Good có dạng so sánh hơn là better.',
 'taller than|cao hơn|My brother is taller than me.;smaller than|nhỏ hơn|A village is usually smaller than a city.;more crowded than|đông đúc hơn|The market is more crowded than the park.;more expensive than|đắt hơn|This bag is more expensive than that one.;better than|tốt hơn|This route is better than the old one.'],
[7,'healthy-habits','Thói quen lành mạnh','Từ vựng','Dùng should hoặc shouldn’t + động từ nguyên mẫu để đưa ra lời khuyên.',
 'get enough sleep|ngủ đủ giấc|You should get enough sleep.;drink water|uống nước|You should drink water after exercise.;skip breakfast|bỏ bữa sáng|You shouldn’t skip breakfast.;stay active|duy trì vận động|Walking helps you stay active.;take a rest|nghỉ ngơi|You should take a rest.'],
[7,'connectors','Nối ý trong câu','Ngữ pháp','Dùng because cho nguyên nhân, so cho kết quả, but cho tương phản, and cho ý bổ sung, or cho lựa chọn. Either … or … nghĩa là hoặc cái này hoặc cái kia.',
 'because|bởi vì|I stayed inside because it was raining.;so|vì vậy|It was raining, so we went inside.;but|nhưng|I was tired, but I finished my homework.;and|và|She plays tennis and swims.;or|hoặc|Would you like tea or juice?'],
[8,'environment','Môi trường và rác thải','Từ vựng','Dùng reduce, reuse và recycle để phân biệt giảm sử dụng, dùng lại và tái chế.',
 'reduce waste|giảm rác thải|We can reduce waste at school.;reuse containers|dùng lại hộp đựng|We reuse containers for our lunches.;recycle paper|tái chế giấy|We recycle paper in class.;save energy|tiết kiệm năng lượng|Turn off the lights to save energy.;protect wildlife|bảo vệ động vật hoang dã|Forests help protect wildlife.'],
[8,'first-conditional','Câu điều kiện loại 1','Ngữ pháp','Với một điều kiện có thể xảy ra trong tương lai, dùng If + hiện tại đơn, will + động từ nguyên mẫu.',
 'if it rains|nếu trời mưa|If it rains, we’ll stay indoors.;if we leave now|nếu chúng ta đi ngay|If we leave now, we’ll arrive on time.;if you study|nếu bạn học|If you study, you’ll improve.;will save water|sẽ tiết kiệm nước|If we fix the tap, we will save water.;will miss the bus|sẽ lỡ xe buýt|If you leave late, you will miss the bus.'],
[9,'travel','Du lịch và di sản','Từ vựng','Khi mô tả một chuyến đi, nêu địa điểm, hành trình và trải nghiệm đáng nhớ.',
 'heritage site|địa điểm di sản|We visited a heritage site.;guided tour|chuyến tham quan có hướng dẫn|They joined a guided tour.;local cuisine|ẩm thực địa phương|We tried the local cuisine.;travel itinerary|lịch trình du lịch|She planned a travel itinerary.;preserve traditions|gìn giữ truyền thống|The festival helps preserve traditions.'],
[9,'reported-speech','Câu tường thuật','Ngữ pháp','Khi động từ tường thuật ở quá khứ, thường lùi thì nếu ngữ cảnh yêu cầu. Sau told cần có người nghe. Câu hỏi gián tiếp dùng trật tự câu kể.',
 'said that|nói rằng|Mia said that she was tired.;told me that|nói với tôi rằng|Leo told me that he needed help.;asked if|hỏi liệu|She asked if I was ready.;asked where|hỏi ở đâu|He asked where I lived.;told us to wait|bảo chúng tôi đợi|The guide told us to wait.'],
[10,'community','Hoạt động cộng đồng','Từ vựng','Để mô tả một hoạt động tình nguyện, nêu việc bạn làm, người được hỗ trợ và kết quả.',
 'volunteer|làm tình nguyện|I volunteer at a local library.;raise funds|gây quỹ|We raised funds for the project.;donate supplies|quyên góp vật dụng|Students donated school supplies.;organise a workshop|tổ chức buổi hướng dẫn|We organised a workshop for children.;support local families|hỗ trợ các gia đình địa phương|The project supports local families.'],
[10,'passive','Câu bị động','Ngữ pháp','Dùng be + quá khứ phân từ. Chia be theo thì và chủ ngữ. Dùng by khi cần nêu người thực hiện.',
 'is collected|được thu gom|Paper is collected every Friday.;was built|đã được xây|The bridge was built in 2010.;were invited|đã được mời|All students were invited.;will be delivered|sẽ được giao|The books will be delivered tomorrow.;can be reused|có thể được dùng lại|These jars can be reused.'],
[11,'independent-learning','Tự học hiệu quả','Từ vựng','Mô tả cách bạn đặt mục tiêu, sắp xếp thời gian và tự đánh giá kết quả.',
 'set realistic goals|đặt mục tiêu thực tế|Set realistic goals for the week.;prioritise tasks|ưu tiên các nhiệm vụ|I prioritise tasks by deadline.;track progress|theo dõi tiến bộ|A study journal helps me track progress.;seek feedback|chủ động xin góp ý|We seek feedback after each presentation.;evaluate sources|đánh giá nguồn thông tin|Students learn to evaluate sources.'],
[11,'perfect','Hiện tại hoàn thành','Ngữ pháp','Dùng have hoặc has + quá khứ phân từ. For đi với khoảng thời gian. Since nêu mốc bắt đầu. Yet thường đứng cuối câu phủ định hoặc câu hỏi.',
 'have lived here for years|đã sống ở đây nhiều năm|We have lived here for years.;has studied here since September|đã học ở đây từ tháng Chín|Mai has studied here since September.;has already finished|đã làm xong rồi|He has already finished the report.;haven’t received it yet|vẫn chưa nhận được|We haven’t received it yet.;have never tried it|chưa bao giờ thử nó|I have never tried it.'],
[12,'careers','Hướng nghiệp và phỏng vấn','Từ vựng','Khi trả lời phỏng vấn, dùng một ví dụ cụ thể để minh họa kỹ năng hoặc kinh nghiệm.',
 'apply for a position|ứng tuyển vào một vị trí|I plan to apply for a position in sales.;meet the requirements|đáp ứng yêu cầu|My qualifications meet the requirements.;transferable skills|kỹ năng có thể áp dụng ở nhiều công việc|Teamwork is one of my transferable skills.;gain practical experience|tích lũy kinh nghiệm thực tế|Internships help students gain practical experience.;career prospects|triển vọng nghề nghiệp|The course may improve my career prospects.'],
[12,'complex-sentences','Nhượng bộ và điều kiện giả định','Ngữ pháp','Although đi với mệnh đề. Despite đi với danh từ hoặc V-ing. Dùng if + quá khứ đơn, would + động từ để diễn tả giả định hiện tại hoặc tương lai.',
 'although the task was difficult|mặc dù nhiệm vụ khó|Although the task was difficult, we completed it.;despite the delay|mặc dù có sự chậm trễ|Despite the delay, we finished on time.;even though she was nervous|dù cô ấy rất lo lắng|Even though she was nervous, she spoke clearly.;if I had more time|nếu tôi có nhiều thời gian hơn|If I had more time, I would practise daily.;would apply for the job|sẽ ứng tuyển công việc đó|If I had the required experience, I would apply for the job.']
];

const icons = {'Từ vựng':'book-open','Giao tiếp':'messages-square','Ngữ pháp':'pencil'};
export const lessons = [...originals, ...units.map(([grade,id,title,topic,description,items]) => ({
  id, grade, title, topic, description, icon:icons[topic],
  color: topic==='Ngữ pháp'?'lilac':'mint',
  items:items.split(';').map(item=>item.split('|'))
}))].sort((a,b)=>a.grade-b.grade);
