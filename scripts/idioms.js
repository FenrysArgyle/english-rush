(function registerIdioms(window) {
  "use strict";
  window.SoonLabGame ||= {};
  const entries = [
    ["Break the ice", "To initiate conversation or ease tension in an unfamiliar or awkward social situation.", "Phá vỡ sự ngại ngùng, bắt chuyện để làm không khí bớt gượng gạo lúc mới gặp gỡ.", "He told a funny joke to break the ice at the meeting.", "Anh ấy kể một câu chuyện cười để phá tan sự ngại ngùng trong cuộc họp.", "Búa phá lớp băng cứng giống như một lời bắt chuyện phá tan khoảng cách ngại ngùng.", "break ice"],
    ["Spill the tea", "To share gossip, juicy news, or personal secrets.", '"Hóng hớt", buôn chuyện hoặc tiết lộ thông tin/bí mật thú vị.', "Come over tonight—I have so much tea to spill about work!", "Tối nay qua chơi đi—tớ có nhiều chuyện hay ho để kể lắm!", "Trà tràn khỏi tách tượng trưng cho những câu chuyện hoặc bí mật được tiết lộ ra ngoài.", "spill tea"],
    ["Piece of cake", "Something very easy to do.", "Dễ như ăn bánh, chuyện nhỏ không mất nhiều công sức.", "The English quiz was a piece of cake for her.", "Bài kiểm tra tiếng Anh dễ như ăn bánh đối với cô ấy.", "Một miếng bánh nhỏ dễ ăn gợi liên tưởng đến một việc rất dễ hoàn thành.", "piece cake"],
    ["Bite the bullet", "To force yourself to do something difficult, unpleasant, or painful that you have been avoiding.", "Cắn răng chịu đựng hoặc buộc mình làm một việc khó khăn/không mong muốn nhưng cần phải làm.", "I hate going to the dentist, but I have to bite the bullet today.", "Mình ghét đi nha sĩ, nhưng hôm nay phải cắn răng đi thôi.", "Nhân vật cắn chặt viên đạn gợi hình ảnh cắn răng đối mặt với việc khó chịu. Đây chỉ là minh họa, không làm theo.", "bite bullet"],
    ["Cost an arm and a leg", "To be extremely expensive.", "Đắt đỏ cắt cổ, tốn kém khủng khiếp.", "That vintage camera cost an arm and a leg.", "Chiếc máy ảnh cổ đó đắt cắt cổ.", "Giá tiền kèm hình tay và chân phóng đại cái giá quá lớn phải trả, không phải mất tay chân thật.", "cost arm leg"],
    ["Once in a blue moon", "Very rarely; hardly ever.", "Hiếm khi xảy ra, lâu lắm mới có một lần.", "We only eat fast food once in a blue moon.", "Nhà mình hiếm khi ăn đồ ăn nhanh lắm, lâu lâu mới có một lần.", "Mặt trăng xanh khác thường gợi một điều hiếm gặp, rất lâu mới xuất hiện.", "once blue moon"],
    ["Under the weather", "Feeling slightly ill, tired, or low in energy.", "Cảm thấy hơi mệt mỏi, uể oải hoặc không được khỏe trong người.", "I’m feeling a bit under the weather, so I’ll stay home today.", "Hôm nay tớ hơi mệt trong người nên sẽ ở nhà.", "Người mệt mỏi đứng ngay dưới mây mưa: ở dưới thời tiết xấu gợi trạng thái không khỏe.", "under weather"],
    ["Hit the sack", "To go to bed to sleep.", "Đi ngủ, chui vào chăn/giường nghỉ ngơi.", "It’s past midnight—I’m going to hit the sack.", "Quá nửa đêm rồi—mình đi ngủ đây.", "Người nằm phịch lên bao tải gợi việc thả mình xuống chỗ ngủ để nghỉ ngơi.", "hit sack"],
    ["Bark up the wrong tree", "To pursue a mistaken or misguided line of thought or accusation.", "Đổ lỗi nhầm người hoặc đi nhầm hướng, tìm sai chỗ.", "If you think I took your charger, you’re barking up the wrong tree.", "Nếu cậu nghĩ tớ lấy sạc của cậu thì cậu nhầm người rồi.", "Chó sủa vào cái cây trống không là tìm nhầm nơi, giống như nghi ngờ sai người.", "bark wrong tree"],
    ["Burn the midnight oil", "To stay up late working or studying.", "Thức khuya làm việc hoặc cày cuốc học tập.", "She’s been burning the midnight oil to finish her thesis.", "Cô ấy đang thức khuya cày cuốc để hoàn thành luận văn.", "Đèn dầu vẫn cháy khi đồng hồ chỉ nửa đêm gợi việc còn thức học hay làm việc rất muộn.", "burn midnight oil"],
    ["Let the cat out of the bag", "To reveal a secret accidentally or prematurely.", "Lỡ miệng làm lộ bí mật.", "We planned a surprise party, so don’t let the cat out of the bag!", "Bọn mình lên kế hoạch tiệc bất ngờ đấy, đừng lỡ miệng làm lộ nhé!", "Mèo nhảy khỏi chiếc túi đang giấu nó giống như bí mật bất ngờ bị lộ ra ngoài.", "let cat out bag"],
    ["Stab someone in the back", "To betray someone who trusts you.", "Đâm sau lưng, phản bội người tin tưởng mình.", "I never expected him to stab me in the back like that.", "Mình không ngờ anh ta lại đâm sau lưng mình như vậy.", "Dao đồ chơi chạm phía sau lưng minh họa sự tấn công bất ngờ từ người được tin tưởng, không có máu hay thương tích.", "stab back"],
    ["Cold turkey", "To quit a habit or addiction abruptly and completely without gradual reduction.", "Bỏ thói quen/chất gây nghiện đột ngột và dứt khoát ngay lập tức (không giảm dần).", "He decided to quit coffee cold turkey last Monday.", "Anh ấy quyết định bỏ cà phê phăng phăng từ thứ Hai tuần trước.", "Gà tây trên đá lạnh ghép hai từ cold và turkey; nghĩa bóng là dừng hẳn một thói quen.", "cold turkey"],
    ["Elephant in the room", "An obvious problem or sensitive issue that everyone avoids talking about.", "Vấn đề hiển nhiên, nhức nhối mà ai cũng thấy nhưng ngại nhắc tới.", "Let’s address the elephant in the room: our budget is running out.", "Hãy nói thẳng vào vấn đề ai cũng thấy: ngân sách của chúng ta sắp hết rồi.", "Con voi quá lớn trong phòng nhỏ không thể không thấy, giống như vấn đề rõ ràng mà mọi người né tránh.", "elephant room"],
    ["Kill two birds with one stone", "To achieve two goals with a single action or effort.", "Một mũi tên trúng hai đích, giải quyết hai việc cùng lúc.", "Walking to work helps me save money and exercise—killing two birds with one stone.", "Đi bộ đi làm giúp tớ tiết kiệm tiền và tập thể dục—một công đôi việc.", "Một viên đá chạm hai chú chim hoạt hình cùng lúc biểu thị một hành động đạt hai mục tiêu; không có thương tích.", "kill two birds one stone"]
  ];
  entries.push(
    ["Hold your horses", "Wait a moment; slow down and be patient.", "Từ từ nào, bình tĩnh lại, khoan vội vàng.", "Hold your horses! We haven’t checked the ticket price yet.", "Khoan đã nào! Chúng ta chưa xem giá vé đâu.", "Người ghì dây cương giữ hai con ngựa đang phi gợi lời nhắc chậm lại và kiên nhẫn.", "hold horses"],
    ["On cloud nine", "Feeling extremely happy and excited.", "Vui sướng lâng lâng, hạnh phúc tột độ.", "She’s been on cloud nine since she got the job offer.", "Cô ấy vui lâng lâng từ lúc nhận được lời mời làm việc.", "Ngồi thảnh thơi trên đám mây số 9 gợi cảm giác hạnh phúc lâng lâng.", "cloud nine"],
    ["Jump the gun", "To start doing something too soon before the right time.", "Hành động quá sớm, vội vàng làm trước khi đến lúc hoặc chưa có thông tin đầy đủ.", "Don’t jump the gun—wait for the official announcement first.", "Đừng vội vàng—hãy đợi thông báo chính thức trước đã.", "Vận động viên chạy trước tín hiệu xuất phát minh họa việc hành động quá sớm.", "jump gun"],
    ["Miss the boat", "To miss an opportunity because you were too slow to act.", "Lỡ mất cơ hội vì chậm chân hoặc chần chừ.", "If you don’t apply by Friday, you’ll miss the boat.", "Nếu không nộp hồ sơ trước thứ Sáu, bạn sẽ lỡ cơ hội đấy.", "Người chạy tới bến khi tàu đã rời đi giống như bỏ lỡ cơ hội vì đến quá muộn.", "miss boat"],
    ["Take it with a grain of salt", "To view something with skepticism and not take it completely literally.", "Nghe có chọn lọc, bán tín bán nghi chứ không tin tuyệt đối.", "Rumors online should always be taken with a grain of salt.", "Tin đồn trên mạng thì nên nghe có chọn lọc.", "Một bàn tay rắc hạt muối nhỏ lên tờ thông tin gợi việc tiếp nhận thông tin với sự hoài nghi.", "take grain salt"],
    ["Break a leg", "Good luck (especially before a performance, show, or speech).", "Chúc may mắn (thường dùng trước khi biểu diễn, thi đấu hoặc thuyết trình).", "You’ve practiced so much for the play—break a leg tonight!", "Cậu tập vở kịch nhiều lắm rồi—tối nay diễn thật tốt nhé!", "Chân băng bó bên chiếc nạng minh họa nghĩa đen vui nhộn; thành ngữ là lời chúc may mắn, không phải lời mong bị thương.", "break leg"],
    ["Caught red-handed", "Caught in the act of doing something wrong or illegal.", "Bị bắt quả tang đang làm điều sai trái.", "He tried to sneak a cookie, but his mom caught him red-handed.", "Cậu bé định lén lấy bánh quy nhưng bị mẹ bắt quả tang.", "Đôi bàn tay dính sơn đỏ bị đèn pin soi thấy gợi việc bị bắt ngay khi đang làm điều sai trái.", "caught red handed"],
    ["Hit the nail on the head", "To describe or identify the exact truth or main point.", "Nói trúng phóc, đánh trúng trọng tâm vấn đề.", "That’s it! You really hit the nail on the head.", "Chuẩn luôn! Cậu nói trúng phóc vấn đề rồi đấy.", "Búa gõ đúng mũ đinh giống như lời nói trúng chính xác trọng tâm vấn đề.", "hit nail head"],
    ["Cup of tea", "Something that matches one’s taste, interest, or preference (often used in negative sentences).", "Thứ hợp gu, đúng sở thích của ai đó (thường dùng trong câu phủ định ‘not my cup of tea’ = không hợp gu mình).", "Horror movies aren’t really my cup of tea.", "Phim kinh dị không thật sự hợp gu mình lắm.", "Tách trà nóng trên đĩa lót gợi một thức uống hợp khẩu vị, từ đó chỉ điều hợp sở thích.", "cup tea"],
    ["Through thick and thin", "Through both good times and bad times; loyally.", "Vượt qua mọi gian nan, sát cánh bên nhau cả lúc thuận lợi lẫn khó khăn.", "True friends stick together through thick and thin.", "Bạn bè chân chính luôn sát cánh bên nhau qua mọi thăng trầm.", "Hai người đồng hành qua rừng rậm rồi tới vùng thưa cây gợi sự sát cánh trong mọi hoàn cảnh.", "through thick thin"],
    ["Pull someone’s leg", "To tease or joke with someone playfully.", "Trêu chọc, nói đùa cho vui.", "Relax, I’m just pulling your leg! There’s no pop quiz today.", "Yên tâm đi, tớ chỉ trêu cậu thôi! Hôm nay không có bài kiểm tra bất ngờ đâu.", "Nhân vật kéo nhẹ chân người bên cạnh minh họa nghĩa đen; nghĩa bóng chỉ việc trêu đùa.", "pull leg"],
    ["Cry over spilled milk", "To waste time feeling upset about something that has already happened and cannot be changed.", "Tiếc nuối, buồn bã vô ích về chuyện đã rồi không thể vãn hồi.", "The file wasn’t saved, but there’s no use crying over spilled milk.", "File chưa được lưu rồi, nhưng buồn bã chuyện đã qua cũng chẳng ích gì.", "Người khóc bên sữa đã đổ gợi nỗi tiếc nuối không thể làm chuyện đã xảy ra thay đổi.", "cry spilled milk"],
    ["Out of the blue", "Completely unexpectedly and without warning.", "Bất thình lình, hoàn toàn bất ngờ không báo trước.", "She called me out of the blue after three years.", "Cô ấy bất ngờ gọi cho tớ sau ba năm.", "Tia sét xuất hiện giữa trời xanh không mây gợi sự việc hoàn toàn bất ngờ.", "out blue"],
    ["In hot water", "In trouble or a difficult situation.", "Gặp rắc rối, rơi vào tình thế khó xử.", "If you miss that deadline again, you’ll be in hot water.", "Nếu cậu trễ deadline đó lần nữa là gặp rắc rối lớn đấy.", "Người lo lắng trong chậu bốc hơi minh họa cảm giác ở trong tình thế rắc rối; chỉ là tranh vui, không làm theo.", "hot water"],
    ["Blessing in disguise", "Something that seems bad or unlucky at first but turns out to be good.", "‘Trong cái rủi có cái may’, chuyện tưởng chừng xui xẻo hóa ra lại mang đến kết quả tốt.", "Missing that flight was a blessing in disguise because it was delayed for hours.", "Lỡ chuyến bay đó hóa ra lại là cái may vì chuyến đó bị hoãn nhiều tiếng.", "Hộp quà đẹp ẩn trong lớp vỏ gai góc gợi điều tốt lành được che giấu sau vẻ ngoài không may.", "blessing disguise"]
  );
  function shuffle(items) { return items.map(value => ({ value, order: Math.random() })).sort((first, second) => first.order - second.order).map(item => item.value); }
  function normalize(text) { return text.toLowerCase().replace(/[^a-z\s]/g, " ").trim().replace(/\s+/g, " "); }
  function illustrate(canvas, index) {
    const context = canvas.getContext("2d");
    const ink = "#27334d";
    context.clearRect(0, 0, 640, 310);
    context.fillStyle = ["#e2f5ff", "#fff1dc", "#ffe7ef", "#f1ecff"][index % 4];
    context.fillRect(0, 0, 640, 310);
    context.lineWidth = 4; context.lineJoin = "round"; context.lineCap = "round";
    function line(points, color = ink, width = 4) { context.beginPath(); points.forEach((point, position) => position ? context.lineTo(...point) : context.moveTo(...point)); context.strokeStyle = color; context.lineWidth = width; context.stroke(); }
    function ellipse(horizontal, vertical, radiusX, radiusY, fill, stroke = ink) { context.beginPath(); context.ellipse(horizontal, vertical, radiusX, radiusY, 0, 0, Math.PI * 2); context.fillStyle = fill; context.fill(); if (stroke) { context.strokeStyle = stroke; context.lineWidth = 4; context.stroke(); } }
    function box(horizontal, vertical, width, height, fill) { context.fillStyle = fill; context.fillRect(horizontal, vertical, width, height); context.strokeStyle = ink; context.lineWidth = 4; context.strokeRect(horizontal, vertical, width, height); }
    function polygon(points, fill) { context.beginPath(); points.forEach((point, position) => position ? context.lineTo(...point) : context.moveTo(...point)); context.closePath(); context.fillStyle = fill; context.fill(); context.strokeStyle = ink; context.lineWidth = 4; context.stroke(); }
    function text(value, horizontal, vertical, size = 24, color = ink) { context.font = `bold ${size}px sans-serif`; context.fillStyle = color; context.textAlign = "center"; context.fillText(value, horizontal, vertical); }
    function face(horizontal, vertical, unhappy = false) { ellipse(horizontal, vertical, 32, 34, "#ffd9ab"); ellipse(horizontal - 11, vertical - 4, 2, 3, ink); ellipse(horizontal + 11, vertical - 4, 2, 3, ink); line([[horizontal - 10, vertical + (unhappy ? 15 : 9)], [horizontal, vertical + (unhappy ? 10 : 15)], [horizontal + 10, vertical + (unhappy ? 15 : 9)]]); }
    function person(horizontal, vertical, unhappy = false) { face(horizontal, vertical, unhappy); box(horizontal - 25, vertical + 36, 50, 65, "#a797f4"); line([[horizontal - 12, vertical + 103], [horizontal - 20, vertical + 145]]); line([[horizontal + 12, vertical + 103], [horizontal + 23, vertical + 145]]); }
    function star(horizontal, vertical) { line([[horizontal - 7, vertical], [horizontal + 7, vertical]], "#ffbf40", 3); line([[horizontal, vertical - 7], [horizontal, vertical + 7]], "#ffbf40", 3); }
    function ice(horizontal, vertical, size = 35) { polygon([[horizontal, vertical], [horizontal + size, vertical - 12], [horizontal + size + 12, vertical + size], [horizontal + 10, vertical + size + 8]], "#9ee7ff"); line([[horizontal + 8, vertical + 8], [horizontal + size - 5, vertical]], "white", 3); }
    function bird(horizontal, vertical, color) { ellipse(horizontal, vertical, 27, 24, color); ellipse(horizontal - 7, vertical + 3, 12, 10, "#fff2d1"); ellipse(horizontal + 8, vertical - 8, 3, 3, ink); polygon([[horizontal + 25, vertical - 5], [horizontal + 38, vertical], [horizontal + 25, vertical + 5]], "#ffc24d"); line([[horizontal, vertical + 24], [horizontal, vertical + 37]]); }
    ellipse(320, 277, 230, 13, "#c4c7dc55", null);
    switch (index) {
      case 0:
        ice(237, 160, 125); line([[300, 150], [320, 181], [296, 207], [327, 247]], "#388fb4", 6);
        context.save(); context.translate(315, 95); context.rotate(-.6); box(-9, -10, 18, 100, "#c89361"); box(-48, -29, 96, 36, "#788baf"); context.restore();
        ice(188, 221, 26); ice(405, 207, 23); line([[203, 161], [179, 145]]); line([[401, 150], [428, 131]]); break;
      case 1:
        box(115, 254, 420, 15, "#cba380"); ellipse(371, 246, 100, 12, "#c78635");
        context.save(); context.translate(265, 144); context.rotate(.65); ellipse(60, 27, 25, 30, "#fff5e4"); box(-55, -15, 110, 80, "#fffefa"); ellipse(0, -15, 55, 13, "#a66b2d"); context.restore();
        line([[314, 164], [350, 201], [356, 238]], "#c78635", 15); ellipse(406, 235, 10, 4, "#548e62"); ellipse(433, 246, 9, 4, "#548e62"); break;
      case 2:
        ellipse(320, 249, 145, 24, "#fff"); polygon([[237, 137], [401, 168], [401, 232], [237, 217]], "#f2b679"); polygon([[237, 137], [321, 98], [401, 168]], "#fff7e3"); line([[240, 177], [398, 204]], "#ffe9f3", 14); ellipse(321, 107, 18, 17, "#f26078"); line([[320, 90], [332, 72]], "#538757"); star(430, 111); break;
      case 3:
        ellipse(320, 156, 90, 100, "#ffd9ab"); line([[268, 109], [293, 122]]); line([[345, 122], [370, 108]]); line([[278, 143], [295, 143]]); line([[346, 143], [362, 143]]); box(266, 175, 108, 43, "#794153"); box(270, 176, 100, 12, "#fff"); box(270, 206, 100, 11, "#fff");
        polygon([[281, 190], [344, 190], [363, 198], [344, 206], [281, 206]], "#c8a34e"); line([[292, 191], [292, 205]]); text("!", 428, 125, 45); break;
      case 4:
        box(145, 72, 160, 169, "#fffdf1"); text("$ 999,999", 225, 133, 24); line([[170, 162], [281, 162]], "#9299ab"); text("↑ ↑ ↑", 225, 206, 30, "#e66b70");
        line([[366, 101], [351, 169], [405, 169]], ink, 26); line([[366, 101], [351, 169], [405, 169]], "#ffd9ab", 18); ellipse(412, 168, 14, 12, "#ffd9ab");
        line([[456, 108], [446, 208], [479, 220]], ink, 28); line([[456, 108], [446, 208], [479, 220]], "#ffd9ab", 20); break;
      case 5:
        context.fillStyle = "#20254c"; context.fillRect(0, 0, 640, 310); for (let count = 0; count < 22; count++) star((count * 107 + 38) % 620, (count * 67 + 30) % 290);
        ellipse(320, 155, 101, 101, "#477ef1", "#92d3ff"); ellipse(289, 126, 23, 20, "#3465ce", null); ellipse(351, 184, 30, 23, "#3465ce", null); ellipse(352, 111, 14, 14, "#7ab4ff", null); break;
      case 6:
        person(320, 123, true); [[280, 60, 40], [327, 47, 49], [373, 66, 39]].forEach(part => ellipse(part[0], part[1], part[2], 30, "#9ca9bc"));
        for (let count = 0; count < 7; count++) line([[228 + count * 31, 110], [217 + count * 31, 133]], "#62aee9", 4);
        polygon([[407, 85], [387, 118], [402, 117], [389, 150], [429, 105], [410, 108]], "#ffe078"); break;
      case 7:
        ellipse(332, 220, 153, 45, "#c3a477"); polygon([[471, 204], [508, 192], [506, 249], [470, 237]], "#c3a477"); line([[476, 200], [476, 244]], "#7a6043", 7);
        face(231, 161); polygon([[263, 143], [367, 159], [356, 193], [265, 184]], "#9b8ce8"); line([[364, 169], [411, 170], [438, 190]], ink, 10); line([[363, 185], [402, 193], [427, 206]], ink, 10); text("z z z", 290, 96, 25); break;
      case 8:
        box(376, 89, 34, 177, "#b78962"); line([[391, 155], [332, 106], [328, 75]], ink, 15); line([[395, 123], [459, 78]], ink, 15);
        ellipse(215, 231, 51, 26, "#d7a76a"); ellipse(250, 193, 26, 31, "#d7a76a"); ellipse(230, 193, 12, 25, "#8e633f"); ellipse(264, 181, 3, 3, ink); polygon([[270, 183], [291, 175], [283, 201]], "#d7a76a"); line([[184, 225], [162, 200]]); line([[192, 248], [187, 269]]); line([[242, 248], [245, 269]]); line([[293, 162], [309, 146]]); line([[301, 186], [325, 184]]); text("?", 455, 167, 40); break;
      case 9:
        context.fillStyle = "#252c4a"; context.fillRect(0, 0, 640, 310); ellipse(426, 89, 51, 51, "#fff9db"); text("12", 426, 65, 20); line([[426, 89], [426, 69]]); line([[426, 89], [426, 75]], ink, 6); text("00:00", 427, 165, 20, "#fff");
        ellipse(270, 253, 64, 15, "#e9b759"); box(239, 213, 62, 37, "#e9b759"); ellipse(270, 169, 38, 62, "#fff1bf", "#c6d9e9"); polygon([[270, 132], [248, 181], [269, 204], [288, 181]], "#ffaf47"); line([[270, 203], [270, 220]]); break;
      case 10:
        polygon([[252, 176], [387, 176], [409, 265], [230, 265]], "#c6ad85"); ellipse(319, 176, 68, 18, "#665540"); ellipse(321, 142, 41, 48, "#f9b466"); ellipse(337, 91, 35, 30, "#f9b466"); polygon([[307, 77], [310, 43], [332, 65]], "#f9b466"); polygon([[345, 64], [369, 43], [370, 83]], "#f9b466"); ellipse(329, 89, 3, 4, ink); ellipse(351, 89, 3, 4, ink); line([[280, 156], [260, 122], [275, 103]], "#b97638", 12); line([[349, 141], [394, 122]], "#b97638", 12); line([[420, 184], [434, 161]]); break;
      case 11:
        person(354, 107); line([[350, 120], [366, 120]]); polygon([[208, 161], [329, 188], [215, 193]], "#a8bacb"); line([[212, 150], [203, 207]], "#d3a459", 10); line([[201, 177], [161, 168]], "#8659b5", 17); star(329, 189); text("!", 414, 102, 42); break;
      case 12:
        ellipse(320, 246, 158, 25, "#e5f5ff"); [206, 254, 309, 372, 411].forEach(horizontal => ice(horizontal, 224, 27)); ellipse(320, 190, 95, 47, "#bb713e"); ellipse(261, 190, 33, 24, "#e29a54"); ellipse(375, 195, 30, 20, "#e29a54"); line([[252, 189], [225, 176]], "#ffefdf", 12); line([[381, 191], [406, 176]], "#ffefdf", 12); [200, 450, 385].forEach(horizontal => { line([[horizontal, 104], [horizontal, 143]], "#62bddd"); line([[horizontal - 15, 113], [horizontal + 15, 134]], "#62bddd"); line([[horizontal + 15, 113], [horizontal - 15, 134]], "#62bddd"); }); break;
      case 13:
        box(110, 36, 420, 230, "#fff9f0"); line([[110, 231], [530, 231]], "#ba9a7e"); box(144, 173, 118, 69, "#dc9eaa"); box(144, 200, 118, 29, "#efbec4"); line([[470, 117], [470, 246]]); polygon([[444, 111], [494, 111], [485, 66], [453, 66]], "#ffd775");
        ellipse(329, 158, 100, 70, "#a4acc1"); box(266, 196, 32, 57, "#a4acc1"); box(358, 196, 31, 57, "#a4acc1"); ellipse(399, 143, 47, 51, "#a4acc1"); ellipse(366, 146, 33, 43, "#bdc2d2"); line([[431, 158], [439, 206], [421, 216]], ink, 25); line([[431, 158], [439, 206], [421, 216]], "#a4acc1", 17); ellipse(411, 130, 4, 5, ink); break;
      case 14:
        line([[171, 240], [498, 240]], "#936842", 12); bird(323, 200, "#ffcc72"); bird(402, 200, "#96cfde"); ellipse(265, 169, 20, 16, "#9da9bb"); line([[139, 175], [228, 170]], "#929cb5", 4); line([[161, 158], [217, 154]], "#929cb5", 3); star(296, 177); star(371, 174); break;
      case 15:
        person(120, 110, true);
        [0, 125].forEach(offset => { ellipse(320 + offset, 175, 57, 29, "#bc8656"); polygon([[346 + offset, 166], [350 + offset, 115], [377 + offset, 99], [398 + offset, 126], [372 + offset, 139], [367 + offset, 174]], "#bc8656"); polygon([[354 + offset, 115], [351 + offset, 88], [370 + offset, 106]], "#bc8656"); ellipse(377 + offset, 118, 3, 3, ink); line([[290 + offset, 193], [271 + offset, 220], [248 + offset, 225]]); line([[345 + offset, 196], [367 + offset, 221], [392 + offset, 211]]); line([[265 + offset, 166], [246 + offset, 145]], "#69492f", 9); line([[386 + offset, 132], [160, 173]], "#795c45", 3); });
        line([[103, 154], [159, 173], [145, 149]], "#ffd9ab", 9); break;
      case 16:
        person(320, 65); [[240, 228, 58], [310, 225, 77], [388, 225, 61]].forEach(part => ellipse(part[0], part[1], part[2], 36, "#fff")); text("9", 320, 246, 35); star(197, 114); star(434, 82); break;
      case 17:
        line([[130, 264], [555, 264]], "#dc866b"); line([[256, 200], [256, 281]], "#fff", 8); person(370, 88); line([[346, 139], [303, 164]], ink, 8); line([[391, 140], [429, 116]], ink, 8); line([[278, 126], [321, 126]], "#8091ac");
        box(134, 91, 73, 19, "#788baf"); box(141, 111, 18, 35, "#788baf"); text("…", 219, 83, 30); text("!", 430, 63, 32); break;
      case 18:
        box(70, 250, 246, 22, "#bd916b"); box(274, 269, 18, 35, "#bd916b"); person(237, 99, true); line([[258, 139], [300, 124]], ink, 8); line([[336, 266], [580, 266]], "#5cbbdf", 6); polygon([[407, 191], [556, 191], [530, 232], [433, 232]], "#e69b70"); box(445, 153, 64, 35, "#fff"); line([[476, 149], [476, 95]]); polygon([[482, 97], [482, 145], [526, 145]], "#a797f4"); break;
      case 19:
        box(221, 174, 208, 98, "#fff"); text("NEWS", 325, 207, 23); line([[248, 229], [400, 229]], "#9ca9bc"); line([[248, 247], [368, 247]], "#9ca9bc"); line([[180, 90], [265, 100], [300, 129]], "#ffd9ab", 22); ellipse(313, 131, 21, 10, "#ffd9ab"); ellipse(324, 161, 5, 5, "#fff", "#ac9d83"); star(345, 159); break;
      case 20:
        line([[295, 74], [293, 172], [328, 232], [378, 232]], ink, 32); line([[295, 74], [293, 172], [328, 232], [378, 232]], "#ffd9ab", 24); polygon([[288, 165], [310, 155], [348, 219], [321, 235]], "#fff"); line([[297, 181], [324, 174]], "#b0bed0"); line([[306, 198], [334, 190]], "#b0bed0"); line([[315, 215], [343, 207]], "#b0bed0"); line([[192, 90], [220, 255]], "#b38b59", 11); line([[170, 94], [214, 85]], "#b38b59", 12); line([[184, 148], [211, 143]], "#b38b59", 9); break;
      case 21:
        polygon([[524, 131], [215, 80], [215, 256]], "#fff5bd"); person(300, 101, true); line([[276, 144], [232, 122]], "#ffd9ab", 9); line([[326, 144], [370, 123]], "#ffd9ab", 9); ellipse(230, 114, 17, 22, "#f04e54"); ellipse(372, 114, 17, 22, "#f04e54"); polygon([[516, 115], [567, 133], [555, 161], [506, 143]], "#788baf"); text("!", 307, 52, 37); break;
      case 22:
        box(177, 232, 297, 33, "#c99a6b"); line([[320, 168], [320, 233]], "#788baf", 8); line([[302, 166], [338, 166]], "#788baf", 8); box(351, 78, 20, 116, "#c89361"); box(298, 60, 120, 37, "#788baf"); line([[320, 109], [320, 142]], "#8091ac"); star(289, 153); star(350, 153); break;
      case 23:
        ellipse(320, 243, 126, 22, "#fff"); ellipse(411, 177, 34, 32, "#fff"); ellipse(411, 177, 20, 18, "#ffe7ef"); box(237, 133, 158, 96, "#fff"); ellipse(316, 133, 79, 20, "#aa703c"); [279, 317, 355].forEach(horizontal => line([[horizontal, 105], [horizontal - 9, 87], [horizontal + 5, 67], [horizontal, 48]], "#a0afbe", 3)); break;
      case 24:
        polygon([[89, 295], [238, 170], [472, 140], [589, 204], [352, 214], [221, 295]], "#e4c69a"); [76, 128, 181, 231, 292, 547].forEach((horizontal, tree) => { box(horizontal, 105, 13, 112, "#9f7953"); ellipse(horizontal + 6, 95, tree === 5 ? 24 : 35, 49, "#6fa77d"); }); person(369, 103); person(440, 109); line([[392, 154], [415, 159]], "#ffd9ab", 9); break;
      case 25:
        person(391, 87); face(220, 168); polygon([[248, 171], [294, 195], [275, 225], [226, 206]], "#a797f4"); line([[276, 215], [268, 266]], ink, 9); line([[239, 208], [203, 254]], ink, 9); line([[279, 191], [324, 222], [372, 223]], "#ffd9ab", 10); ellipse(373, 223, 12, 9, "#ffd9ab"); text("?", 455, 87, 33); break;
      case 26:
        person(418, 112, true); ellipse(404, 131, 4, 9, "#60bceb", null); ellipse(431, 134, 4, 9, "#60bceb", null); ellipse(270, 254, 104, 20, "#fff", "#b2c7dc"); context.save(); context.translate(204, 204); context.rotate(-.65); box(-30, -56, 60, 91, "#eaf7ff"); text("MILK", 0, -6, 16); context.restore(); line([[243, 218], [269, 241]], "#fff", 13); break;
      case 27:
        context.fillStyle = "#80caff"; context.fillRect(0, 0, 640, 310); ellipse(500, 66, 30, 30, "#ffe887", null); polygon([[337, 27], [272, 150], [318, 145], [281, 256], [393, 109], [344, 117], [384, 27]], "#fff29a"); person(147, 118, true); text("!", 208, 100, 40); break;
      case 28:
        person(320, 123, true); ellipse(320, 218, 112, 24, "#85d1ed"); polygon([[208, 218], [229, 277], [410, 277], [432, 218]], "#cba5db"); [224, 273, 367, 415].forEach(horizontal => line([[horizontal, 181], [horizontal - 8, 156], [horizontal + 6, 134], [horizontal, 108]], "#a0afbe", 3)); break;
      case 29:
        polygon([[179, 245], [209, 198], [181, 157], [236, 139], [259, 85], [300, 112], [345, 72], [369, 123], [428, 111], [424, 173], [468, 209], [421, 250]], "#8d96ab"); box(261, 153, 122, 103, "#ffce77"); box(251, 141, 142, 26, "#f6b85f"); box(314, 142, 17, 113, "#ee7c9e"); ellipse(302, 126, 24, 14, "#f3a4bd"); ellipse(344, 126, 24, 14, "#f3a4bd"); star(234, 116); star(408, 86); break;
    }
  }
  window.SoonLabGame.createIdioms = function createIdioms({ audio }) {
    const root = document.getElementById("idiom-screen");
    let order = shuffle(entries.map((entry, index) => index));
    let position = 0, score = 0, streak = 0, correctCount = 0, hintLevel = 0;
    let phase = "ready", mode = "choice", selected = [], bank = [], options = [], missed = false;
    let message = "Nhìn hình nghĩa đen, đoán thành ngữ tiếng Anh!";
    const current = () => entries[order[position]];
    function cancelSpeech() { if (window.speechSynthesis) window.speechSynthesis.cancel(); }
    function speak() {
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance || document.querySelector("[data-audio-toggle]")?.getAttribute("aria-pressed") === "true") return;
      cancelSpeech(); const utterance = new SpeechSynthesisUtterance(current()[0]); utterance.lang = "en-US"; utterance.rate = .85; window.speechSynthesis.speak(utterance);
    }
    function prepare() { hintLevel = 0; selected = []; missed = false; bank = shuffle(current()[0].split(" ").map((word, id) => ({ word, id }))); options = shuffle([order[position], ...shuffle(entries.map((entry, index) => index).filter(index => index !== order[position])).slice(0, 3)]); phase = "playing"; message = "Chọn đáp án hoặc chuyển sang ghép từ / nhập từ khóa."; }
    function restart() { cancelSpeech(); order = shuffle(entries.map((entry, index) => index)); position = 0; score = 0; streak = 0; correctCount = 0; phase = "ready"; message = "Câu hỏi ngẫu nhiên · Không giới hạn thời gian · Học theo nhịp của bạn"; render(); }
    function answer(value) {
      if (phase !== "playing") return;
      const expected = normalize(current()[0]);
      const submitted = normalize(value);
      const keywords = current()[6];
      if (submitted !== expected && submitted !== keywords) { missed = true; streak = 0; message = "Chưa đúng, thử lại nhé! Bạn có thể dùng gợi ý hoặc xem đáp án."; audio.hit(); render(); return; }
      const reward = Math.max(30, 100 - hintLevel * 20 - (missed ? 30 : 0)) + Math.min(streak, 5) * 10;
      streak++; correctCount++; score += reward; phase = "revealed"; message = `Chính xác! +${reward} điểm · Chuỗi đúng ${streak}`; audio.correct(); render(); speak();
    }
    function skip() { if (phase !== "playing") return; streak = 0; phase = "revealed"; message = "Cùng học câu này nhé! Bỏ qua không cộng điểm."; render(); }
    function render() {
      const entry = current();
      root.innerHTML = `<div class="idiom-heading"><div><span class="arcade-kicker">04 / NHÌN HÌNH · ĐOÁN NGHĨA</span><h1 id="idiom-title" tabindex="-1">Idiom Studio</h1></div><button data-idiom="restart">Chơi lại ↻</button></div><div class="idiom-stats"><span>ĐIỂM <b>${score}</b></span><span>CHUỖI ĐÚNG <b>${streak}</b></span><span>ĐÃ KHÁM PHÁ <b>${phase === "complete" ? order.length : position + (phase === "revealed" ? 1 : 0)}</b></span></div>`;
      if (phase === "ready" || phase === "complete") {
        root.innerHTML += `<div class="idiom-welcome"><span class="idiom-emblem">Aa ✦ ?</span><h2>${phase === "complete" ? "Hoàn thành lượt khám phá!" : "Hình quen. Nghĩa không ngờ!"}</h2><p>${phase === "complete" ? `Bạn giải được ${correctCount} câu và đạt ${score} điểm.` : "Mỗi bức tranh kể một nghĩa đen. Bạn tìm được thành ngữ ẩn sau nó chứ?"}</p><p>4 đáp án hoặc ghép từ / nhập từ khóa · 2 tầng gợi ý<br>Đúng mở thẻ giải thích Anh–Việt · Bỏ qua để học đáp án</p><button class="idiom-primary" data-idiom="start">${phase === "complete" ? "Chơi một lượt mới →" : "Bắt đầu khám phá →"}</button></div>`;
      } else {
        root.innerHTML += `<div class="idiom-layout"><div class="idiom-picture"><span class="idiom-picture-label">TRANH ${position + 1} · NGHĨA ĐEN</span><canvas id="idiom-canvas" width="640" height="310" role="img" aria-label="Minh họa nghĩa đen câu ${position + 1}; dùng gợi ý nếu cần trợ giúp"></canvas><p>Hãy nghĩ bằng hình ảnh, rồi nối thành câu!</p></div><div class="idiom-interaction">${phase === "revealed" ? `<article class="idiom-explanation"><h2>${entry[0]}</h2><p><b>Meaning</b><br>${entry[1]}</p><p><b>Nghĩa tiếng Việt</b><br>${entry[2]}</p><p><b>Ví dụ</b><br><span lang="en">${entry[3]}</span><br>${entry[4]}</p><p><b>Vì sao lại là hình này?</b><br>${entry[5]}</p><div class="idiom-actions"><button data-idiom="speak">Nghe phát âm ♫</button><button class="idiom-primary" data-idiom="next">${position === order.length - 1 ? "Xem kết quả" : "Câu tiếp theo →"}</button></div></article>` : `<div class="idiom-tabs" role="group" aria-label="Cách trả lời"><button data-idiom="choice" aria-pressed="${mode === "choice"}">Trắc nghiệm nhanh</button><button data-idiom="words" aria-pressed="${mode === "words"}">Ghép từ / Nhập</button></div>${mode === "choice" ? `<div class="idiom-options">${options.map((index, slot) => `<button data-answer-idiom="${index}"><b>${"ABCD"[slot]}</b> ${entries[index][0]}</button>`).join("")}</div>` : `<div class="idiom-built" aria-label="Các từ đã chọn">${selected.length ? selected.map(id => `<button data-remove-word="${id}">${bank.find(token => token.id === id).word} ×</button>`).join("") : "Chạm các từ bên dưới theo đúng thứ tự…"}</div><div class="idiom-bank">${bank.map(token => `<button data-word="${token.id}" ${selected.includes(token.id) ? "disabled" : ""}>${token.word}</button>`).join("")}</div><button data-idiom="check">Kiểm tra các từ đã ghép</button><form id="idiom-form"><label for="idiom-input">Hoặc nhập thành ngữ / các từ khóa chính theo thứ tự</label><div><input id="idiom-input" autocomplete="off" spellcheck="false" placeholder="Nhập câu trả lời…" maxlength="120"><button type="submit">Gửi</button></div></form>`}<div class="idiom-actions"><button data-idiom="hint" ${hintLevel >= 2 ? "disabled" : ""}>Gợi ý ${Math.min(2, hintLevel + 1)} · −20 điểm</button><button data-idiom="skip">Bỏ qua / Xem đáp án</button></div><div class="idiom-hints">${hintLevel >= 1 ? `<p>💡 ${entry[2]}</p>` : ""}${hintLevel >= 2 ? `<p class="idiom-initials">${entry[0].split(" ").map(word => word[0].toUpperCase() + " _".repeat(word.length - 1)).join("   /   ")}</p>` : ""}</div>`}</div></div>`;
      }
      root.innerHTML += `<p class="idiom-status ${phase === "revealed" && message.startsWith("Chính") ? "idiom-celebrate" : ""}" role="status" aria-live="polite">${message}</p>`;
      const canvas = document.getElementById("idiom-canvas"); if (canvas) illustrate(canvas, order[position]);
      root.querySelectorAll("[data-idiom]").forEach(button => button.addEventListener("click", () => act(button.dataset.idiom)));
      root.querySelectorAll("[data-answer-idiom]").forEach(button => button.addEventListener("click", () => answer(entries[Number(button.dataset.answerIdiom)][0])));
      root.querySelectorAll("[data-word]").forEach(button => button.addEventListener("click", () => { selected.push(Number(button.dataset.word)); render(); }));
      root.querySelectorAll("[data-remove-word]").forEach(button => button.addEventListener("click", () => { selected = selected.filter(id => id !== Number(button.dataset.removeWord)); render(); }));
      root.querySelector("form")?.addEventListener("submit", event => { event.preventDefault(); answer(document.getElementById("idiom-input").value); });
    }
    function act(action) {
      if (action === "restart") return restart();
      if (action === "start" && ["ready", "complete"].includes(phase)) { if (phase === "complete") restart(); audio.unlock(); prepare(); }
      if (action === "choice" || action === "words") mode = action;
      if (action === "hint" && phase === "playing" && hintLevel < 2) hintLevel++;
      if (action === "skip") return skip();
      if (action === "check") return answer(selected.map(id => bank.find(token => token.id === id).word).join(" "));
      if (action === "speak" && phase === "revealed") return speak();
      if (action === "next" && phase === "revealed") { cancelSpeech(); if (position === order.length - 1) { phase = "complete"; message = "Bạn đã hoàn thành lượt khám phá. Chơi lại để ghi nhớ lâu hơn!"; } else { position++; prepare(); } }
      render();
    }
    document.querySelectorAll("[data-audio-toggle]").forEach(button => button.addEventListener("click", cancelSpeech));
    return { restart, stop: cancelSpeech, snapshot: () => ({ phase, mode, position, total: entries.length, score, streak, correctCount, hintLevel, idiom: current()[0], options: options.map(index => entries[index][0]), order: order.slice() }), simulate(input) { if (input.action === "answer") answer(String(input.answer || "")); else act(input.action); } };
  };
})(window);
