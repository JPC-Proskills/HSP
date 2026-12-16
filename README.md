# Lowkeys

*(trước đây tên là Sổ Lặng)*

Nhật ký và bộ công cụ cân bằng dành cho người **hướng nội**, **nhạy cảm cao (HSP)** và **yêu sách**.
Đây là một web app cài được lên điện thoại (PWA), giao diện theo Material 3 và **chạy được khi không có mạng**. Dữ liệu chỉ lưu trên máy của bạn.

## Dùng thử và cài đặt

Địa chỉ sau khi bật GitHub Pages: **https://jpc-proskills.github.io/HSP/**

1. Merge pull request vào nhánh `main`.
2. Trên GitHub, vào **Settings → Pages**. Ở mục **Build and deployment**, chọn **Source: Deploy from a branch**, rồi chọn **Branch: `main`**, thư mục **`/ (root)`** và bấm **Save**.
3. Đợi khoảng 1–2 phút rồi mở địa chỉ trên bằng điện thoại.
4. Cài lên máy:
   - **Android (Chrome):** chạm biểu tượng tải xuống ở góc trên của app, hoặc vào menu ⋮ rồi chọn **Cài đặt ứng dụng**.
   - **iPhone (Safari):** chạm nút **Chia sẻ**, rồi chọn **Thêm vào MH chính**.
5. Mở app một lần khi có mạng. Từ lần sau, app chạy được cả khi offline.

### Dữ liệu
- Mọi ghi chép được lưu trong bộ nhớ của trình duyệt hoặc ứng dụng trên máy. Không có máy chủ, không đồng bộ.
- Đổi tên thành Lowkeys không làm mất dữ liệu: app vẫn dùng khoá lưu trữ cũ, và tệp sao lưu của Sổ Lặng vẫn khôi phục được.
- App xin trình duyệt giữ dữ liệu bền vững, nhưng bạn vẫn nên vào **Cài đặt → Sao lưu** thỉnh thoảng để tải về tệp `.json`. Khi đổi máy, dùng **Cài đặt → Khôi phục** để nạp lại tệp đó.
- Xoá dữ liệu trang web của trình duyệt, hoặc gỡ app, sẽ làm mất ghi chép chưa sao lưu.

### Trải nghiệm như app thật
- Thanh điều hướng nổi theo Material 3, gồm bốn mục: Hôm nay, Lắng, Suy ngẫm và Sổ. Thanh thấp, hơi trong để thấy lớp mờ phía dưới, và tự ẩn khi cuộn xuống.
- Màu thanh trạng thái đổi theo giao diện đang chọn (Mực tím, Sương xanh, Editorial, Đất nung; sáng hoặc tối). Màu khi mở app từ màn hình chính là nền giấy của Editorial. Trên iPhone, thanh trạng thái của app đã cài có thể giữ màu mặc định của iOS.
- Mỗi màn hình là một hoạt động. Nút Back của điện thoại quay lại màn hình trước, và cũng đóng bảng hoặc hộp thoại đang mở.
- Tắt kéo xuống để tải lại trang, tắt chọn chữ và tắt menu nhấn giữ (vẫn gõ được trong ô nhập). Màn hình được giữ sáng khi đang thở hoặc đếm một phút.
- Font chữ: Nunito cho tiêu đề, Be Vietnam Pro cho nội dung, Lora cho trang viết và trích dẫn. Font được đóng gói sẵn để dùng khi offline.

## Cấu trúc mã nguồn

| Tệp | Vai trò |
|---|---|
| `index.html` | Khung ứng dụng |
| `app.css` | Giao diện Material 3 với bốn bảng màu (Mực tím `#5b4bb0`, Sương xanh `#4f6f9f`, Editorial giấy ấm với nâu trầm và xanh xô thơm, Đất nung `#D97757` với Pampas `#F4F3EE`, Cloudy `#B1ADA1`, xanh `#6A9BCC` và `#788C5D`), mỗi bảng có sáng và tối; hiệu ứng chuyển cảnh |
| `app.js` | Toàn bộ logic: điều hướng, các màn hình, mô phỏng, lưu trữ. Âm thanh nền được tổng hợp bằng WebAudio ngay trên máy (mưa, sóng, bếp củi, đêm vườn, tiếng nâu, chuông chùa xa), không cần tệp âm thanh |
| `content.js` | Nội dung song ngữ Việt và Anh: câu hỏi, bài kệ, sáu chiếc nón, ống kính, nguồn gốc từng công cụ |
| `quotes.js` | Trích dẫn theo từng cuốn sách, bản gốc tiếng Anh kèm bản dịch, ghi rõ nguyên văn hay diễn ý |
| `sw.js` | Service worker, lưu đệm để chạy offline |
| `manifest.webmanifest` | Thông tin cài đặt: tên, icon, màu |
| `icons/` | Icon launcher (thường và maskable), icon cho iOS, favicon |
| `fonts/` | Nunito, Lora, Be Vietnam Pro, Newsreader (latin và tiếng Việt) |
| `vendor/matter.min.js` | Thư viện vật lý matter.js 0.20 (MIT) cho trò Xếp đá, chỉ tải khi mở trò chơi |

Khi sửa mã, hãy tăng giá trị `CACHE` trong `sw.js` (ví dụ `lowkeys-v4.4.1`) để máy đã cài nhận bản mới. Bản mới sẽ hiện ở lần mở app kế tiếp.

**Icon launcher:** những vòng sóng trên mặt hồ tĩnh, có một chấm hồng sen là một khoảnh khắc cộng hưởng. Hình này cũng chính là "Mặt hồ hôm nay" ở màn hình chính.

## Mới trong bản 4.7

- **Chế độ tập trung cho Thiền sỏi và Một phút cho mình** (giống Hơi thở):
  - Thiền sỏi: chạm vòng tròn để bắt đầu thì tiêu đề, hướng dẫn mờ đi; chỉ còn vòng tròn, tên viên sỏi, lời dẫn và số hơi thở ở giữa màn hình. Thở xong một viên thì mọi thứ hiện lại để lướt chọn viên khác. Chạm vòng tròn khi đang thở để dừng.
  - Một phút: bấm Bắt đầu thì chỉ còn mặt trời, câu hỏi và ba chấm. Chạm vào cảnh để dừng; hết một phút thì mọi thứ tự hiện lại.
- **Tự vào toàn màn hình khi bắt đầu:** chạm lần đầu vào khung hoạt động là phóng to luôn, không cần bấm nút.
  - Bầu trời (chạm mây), Đàn mưa (thả giọt), Theo đom đóm, Hyggekrog, Cửa sổ khí trời: cú chạm đầu vẫn có tác dụng như thường.
  - Bình lắng, Vườn cát, Xếp đá, Mandala cát, Ensō: cú chạm đầu chỉ mở toàn màn hình, để nét vẽ hay viên đá không bị lệch khi khung lớn lên.
  - Thoát ra bằng nút ✕ hoặc nút Back; trong lần mở đó app không tự phóng to lại.
- **Một phút:** quầng sáng không còn bị cắt cạnh.

## Mới trong bản 4.6.1

- Icon Sổ trên thanh điều hướng đổi thành quyển sách mở (phương án A). Ba icon còn lại giữ nguyên.

## Mới trong bản 4.6

- **Thanh điều hướng:** Sổ lên đầu: Sổ, Hôm nay, Lắng, Suy ngẫm.
- **Không còn giọng đọc:** chữ hướng dẫn vẫn hiện trên màn hình. Thay vào đó, mỗi hoạt động Lắng có âm thanh nền riêng, tạo ngay trên máy, không trùng nhau:
  - Quá tải: pad ấm · Tự thương mình: piano nỉ · Bình lắng: hang động có giọt nước + glass harmonica · Bầu trời: gió + chuông gió
  - Hơi thở: tiếng ngân "om" · Thiền sỏi: suối nhỏ + kalimba · Một phút: guitar dây nylon (buổi tối thêm dế) · Trà chậm: đàn koto
  - Tâm từ: đàn hạc · Thả lỏng cơ: cello · Vườn cát: sáo shakuhachi · Xếp đá: sóng biển + handpan · Đàn mưa: mưa nhẹ
  - Mandala: tanpura + tingsha · Ngập ngừng: marimba · Nán lại: hộp nhạc · Ensō: chuông xoay (singing bowl) · Dọn một góc: đàn lyre
  - Đom đóm: không khí đêm hè lấp lánh + ếch xa · Thiền ngữ: chuông chùa xa + mõ · Hyggekrog: harmonium · Lagom: vibraphone · Cửa sổ khí trời: lá xào xạc + chim
  - Âm thanh vẫn tắt sẵn; bật bằng nút loa của từng hoạt động. Âm thanh hiện dần trong 3 giây và dừng khi rời trang hoặc tắt màn hình.
- **Một phút cho mình:** tối giản lại: một mặt trời, một quầng sáng mềm thở theo nhịp, một đường chân trời mảnh, màu theo bảng màu đang chọn.
- **Cuộn trang:** nội dung hiện dần khi cuộn tới, mờ sang rõ và nhích nhẹ lên, chậm và mềm hơn.
- **Mượt như iPhone:** chuyển trang theo đường cong kiểu iOS (vẫn nhanh như cũ); lướt đổi tab bám theo ngón tay hơn; kéo quá đầu hoặc cuối trang có hiệu ứng nảy; nút co nhẹ khi chạm.
- **Lối tắt:** tối đa 6 hoạt động trên trang Hôm nay.
- **Trang Hôm nay:** tiêu đề là "Hôm nay"; bỏ dòng ngày và hai nút lùi/tiến. Trang luôn là hôm nay; xem ngày cũ trong Sổ.
- **Thiền sỏi:** vòng tròn thở to nhỏ rõ hơn hẳn (từ một nửa lên gần trọn), nhịp mềm; hình bên trong cũng phồng nhẹ theo.
- **Tender (Bàn trộn giác quan):** chạm vào cả cột thanh trượt (kể cả nhãn và khoảng trống bên cạnh) đều kéo được thanh, trang không còn cuộn theo nên 5 thanh đứng yên.

## Mới trong bản 4.5

- **Không phóng to màn hình:** chụm hai ngón hay chạm đúp không còn phóng to giao diện.
- **Hơi thở:**
  - Mô tả dưới bốn nhịp thở gọn lại còn 1 đến 2 dòng. Phần trích nghiên cứu Stanford chuyển vào nút ⓘ.
  - Bấm Bắt đầu thì mọi thứ khác mờ dần và ẩn đi. Chỉ còn vòng tròn thở ở giữa màn hình và lời dẫn bên dưới.
  - Chạm vào vòng tròn để tạm dừng; mọi thứ hiện lại, có nút Tiếp tục và "Kết thúc và lưu". Chạm vòng tròn lần nữa để thở tiếp.
- **Thiền sỏi:**
  - Bỏ hai bát sỏi. Lướt vòng tròn qua lại để chọn Hoa, Núi, Nước tĩnh, Không gian; chạm vào để thở.
  - Bốn hình vẽ lại theo lối thuỷ mặc: sen, dãy núi trong sương, trăng trên mặt nước, vòng ensō giữa các vì sao.
  - Bốn chấm nhỏ cho biết viên nào đã thở xong. Xong một viên, vòng tròn tự lướt sang viên kế tiếp.
- **Một phút cho mình:**
  - Hai cảnh tự đổi theo giờ: bình minh (4 giờ đến 14 giờ) và hoàng hôn (từ 14 giờ).
  - Không còn khối cam có viền: quầng sáng là một gradient mềm quanh mặt trời, phồng lên rồi thu lại theo nhịp thở (hít 4 giây, thở 6 giây).
  - Bình minh: mặt trời vàng nhạt nhô lên khỏi mặt nước, trời sáng dần, có đôi chim bay. Hoàng hôn: mặt trời cam lặn dần, trời tím lại, vài ngôi sao hiện ra.
  - Mặt nước nhấp nhô và có vệt sáng phản chiếu.
- **Lướt đổi tab:** Hôm nay vẫn là trang chủ. Sổ nằm bên trái Hôm nay; Lắng và Suy ngẫm ở bên phải. Lướt tiếp từ Suy ngẫm sẽ quay về Hôm nay.
- **Sổ:** mọi chấm đều nhỏ. Ngày càng nhiều điều thì chấm càng đậm. Những ngày lặng hiện thành chấm mờ có ghi ngày (từ 4 ngày lặng trở lên thì gộp lại một dòng).
- **Clay:** nền bớt ấm, ngả xám hơn một chút.
- **Cộng hưởng:** "Sách & việc" đổi thành "Sự vật" (Things), không còn bị dấu tick đè lên chữ.
- **Bầu trời:** cảnh theo giờ trong ngày: bình minh, ban ngày, hoàng hôn; đêm khuya có trăng sáng và nhiều sao, mây chuyển màu xanh đêm.
- **Đàn mưa:** mặt nước nhấp nhô thành nhiều lớp sóng. Giọt mưa rơi xuống làm mặt nước trũng nhẹ rồi dội lại.
- **Thanh điều hướng:** luôn hiện ở đáy các trang chính, bo tròn hẳn thành hình viên thuốc.
- **Thanh cử chỉ Android:** nền trang dùng đúng màu của trang, nên Chrome tô dải dưới cùng (chỗ thanh cử chỉ) cùng màu với app. Khi xem toàn màn hình, dải này lấy màu ở mép dưới của hoạt động.

## Mới trong bản 4.4.2

- **Toàn màn hình liền mạch:**
  - Không dùng chế độ toàn màn hình của hệ thống nữa, nên không còn dải đen ở vùng camera và không còn thông báo "Vuốt xuống từ trên cùng màn hình…" của Chrome.
  - Hoạt động phủ kín khung app, thanh trạng thái đổi theo đúng màu ở mép trên của hoạt động và cập nhật theo khi màu thay đổi (ví dụ đom đóm lan dần).
  - Bình lắng và Vườn cát không còn viền khi phóng to.
- **Thanh điều hướng ẩn sẵn:**
  - Lướt trái phải để đổi tab.
  - Thanh chỉ hiện khi cuộn dọc liền một mạch hơn nửa màn hình (khoảng nửa giây trở lên). Cuộn nhẹ thì thanh vẫn ẩn.
  - Thanh tự ẩn sau 4 giây ngừng cuộn, trừ khi bạn đang chạm vào nó. Nút tròn hạ xuống sát đáy khi thanh ẩn.
- **Sửa lỗi:** mở trang một ngày bằng địa chỉ không hợp lệ không còn hiện "NaN"; app mở ngày hôm nay.

## Mới trong bản 4.4.1

- **Theo đom đóm:**
  - Chỉ còn một khối gradient dưới ngón tay. Khối lớn dần và đậm dần theo thời gian bạn đi theo, khi kín màn hình thì phủ đều màu chủ đạo.
  - Không còn gợn sóng lan ra. Đốm sáng chỉ là một quầng mềm, không lõi, không chấm trắng.
- **Tiêu đề:** phần dưới thanh trạng thái là màu nền đặc, trùng màu thanh trạng thái; chỉ dải dưới chữ tiêu đề tan dần vào nội dung. Màu thanh trạng thái lúc mở app với bảng Đất nung cũng đã khớp.
- **Thẻ trích dẫn:** chạm hoặc vuốt thì câu cũ mờ đi, câu mới hiện ra nhẹ nhàng, thay cho hiệu ứng lật.
- **Khung mặt hồ:** gợi ý hoạt động ở góc trên bên trái, "Quá tải?" ở góc dưới bên phải.
- **Thanh điều hướng** trong hơn nữa, nhìn thấy nhiều nội dung bên dưới hơn.

## Mới trong bản 4.4

- **Thanh điều hướng cố định:** luôn hiện (không tự ẩn khi cuộn), sát mép dưới hơn, thấp hơn và trong hơn một chút, có lớp mờ giống tiêu đề.
- **Lướt trái phải để chuyển trang:**
  - Trên 4 trang chính, lướt ngang để sang Hôm nay, Lắng, Suy ngẫm, Sổ. Trang mới trượt vào theo đúng hướng.
  - Không áp dụng bên trong các hoạt động. Trên Hôm nay, vuốt thẻ trích dẫn vẫn là lật câu.
- **Tiêu đề liền mạch:** không còn đường gạch dưới. Khi cuộn, nội dung trượt bên dưới một lớp mờ trong suốt, mép dưới tan dần vào nội dung.
- **Không còn thanh cuộn** ở mép phải.
- **Chữ "Sửa"** ở Lối tắt của bạn nhỏ và mờ hơn.
- **Âm thanh mặc định là tắt.** Bấm nút loa trong từng hoạt động để bật; app nhớ lựa chọn riêng cho từng hoạt động.
- **Nút toàn màn hình (⛶):**
  - Có ở góc khung của Theo đom đóm, Bình lắng, Bầu trời, Vườn cát, Xếp đá, Đàn mưa, Mandala cát, Vòng Ensō, Hyggekrog, Cửa sổ khí trời.
  - Nút × mờ đi sau 3 giây, chạm màn hình để hiện lại. Nút Back cũng thoát ra.

## Mới trong bản 4.3.2

- **Theo đom đóm:** vòng tròn không còn đường viền. Màu đậm nhất ở giữa rồi nhạt dần ra mép; gợn sóng cũng là những dải màu mờ thay cho đường kẻ.

## Mới trong bản 4.3.1

- **Theo đom đóm làm lại:**
  - Nền sáng theo bảng màu đang chọn; ở chế độ tối thì nền tối.
  - Đốm sáng có viền rõ hơn.
  - Khi bạn đặt ngón tay, một vòng tròn lớn hiện dưới ngón tay, đủ rộng để không bị ngón tay che.
  - Càng đi theo lâu, vòng tròn càng nở rộng và thở nhẹ theo nhịp khoảng 10 giây, có những gợn sóng lan ra.
  - Sau khoảng hai phút rưỡi, vòng tròn phủ kín màn hình. Vòng càng to thì càng dễ ở gần đốm sáng.
  - Nhấc tay lên, vòng thu nhỏ dần; không mất phần đã đi được.

## Mới trong bản 4.3

Sáu công cụ mới, lấy cảm hứng từ cuốn *Du bonheur* của Frédéric Lenoir và tinh thần Bắc Âu.

**Trong tab Suy ngẫm, nhóm "Nghệ thuật hạnh phúc":**
- **Vườn của Épicure:**
  - Mỗi điều bạn muốn là một hạt giống. Kéo hạt vào một trong ba luống:
    - Tự nhiên và cần thiết: hạt nảy mầm.
    - Tự nhiên, không cần thiết: thành chậu hoa.
    - Hão huyền: thành bồ công anh. Bấm Thổi để hạt bay đi.
  - Ý tưởng lấy từ Thư gửi Ménécée của Épicure.
- **Thuỷ triều Spinoza:**
  - Ghi một người, nơi chốn hay việc trong ngày, chọn mức Nhẹ, Rõ hoặc Mạnh, rồi chọn nó làm mình mạnh thêm hay yếu đi.
  - Mặt nước và mặt trời lên xuống theo đó.
  - Sau vài lần ghi, app cho biết điều gì thường nâng bạn lên trong 30 ngày qua.
- **Nếm gấp đôi:**
  - Theo câu của Montaigne «Quand je danse, je danse».
  - Viết một niềm vui nhỏ, chọn giác quan, rồi nhấn giữ khoảng 8 giây để bông hoa nở trong lúc bạn nếm lại khoảnh khắc ấy.
  - Hoa được ép thành con tem trong bộ sưu tập.

**Trong tab Lắng, nhóm "Ấm và vừa đủ":**
- **Hyggekrog:**
  - Dựng một góc ấm từ các vật: chăn, trà, sách, mưa ngoài cửa, mèo, chậu cây, dây đèn.
  - Nhấn giữ bấc để thắp nến. Ánh sáng lan ra, và ngọn lửa nghiêng theo điện thoại.
  - Có tiếng lửa bếp củi và công tắc **Đình chiến** để tạm tắt chuông chánh niệm.
- **Chén lagom:**
  - Mỗi việc trong ngày rót vài giọt vào chén; nghỉ ngơi làm nước bay hơi.
  - Khi nước quá vạch vừa đủ, chén rung nhẹ và mời bạn chọn một việc để bỏ bớt, kèm một câu từ chối nhẹ nhàng có thể chép.
- **Cửa sổ khí trời:**
  - Cửa sổ vẽ theo giờ và mùa thật.
  - Mở cửa để nhận lời mời ra ngoài 5, 10 hoặc 20 phút.
  - Khi về, treo lên dây trên khung cửa một điều bạn đã thấy, nghe, ngửi hoặc chạm.

Dòng thời gian trong Sổ và trang chi tiết từng ngày cũng hiện những gì bạn ghi bằng các công cụ này.

## Mới trong bản 4.2

- **Âm thanh đi cùng hình ảnh:**
  - Tiếng động nhẹ được tạo ngay trên máy, không cần tệp âm thanh. Ví dụ:
    - Hạt cát trong Bình lắng leng keng khi khuấy và khi lắng xuống.
    - Hơi thở có tiếng gió vào ra.
    - Mây tan có tiếng gió thoảng.
    - Đá chạm nhau trong Xếp đá.
    - Sỏi rơi xuống mặt hồ Cộng hưởng.
    - Mỗi ô Hamburger có nốt riêng.
    - Bút lông có tiếng sột soạt khi vẽ Ensō.
  - Âm thanh bật sẵn. Nút loa ở góc trên mỗi hoạt động bật hoặc tắt âm thanh riêng cho hoạt động đó.
- **Giọng đọc tiếng Anh:**
  - Các câu hướng dẫn được đọc chậm bằng giọng tiếng Anh có sẵn trên máy: Thiền tâm từ, Tự thương mình, Thả lỏng cơ, Hơi thở, Thiền sỏi, Trà chậm, Một phút cho mình, SOS, Thiền ngữ, Nhìn từ trên cao, Nán lại, Khoảng ngập ngừng.
  - Vào **Cài đặt → Âm thanh và giọng đọc** để chọn giọng và tốc độ đọc.
- **Tự chuyển chậm hơn:** mỗi câu dừng ít nhất 6 giây; khi giọng đọc chưa xong thì chờ đọc xong mới chuyển. Thanh thời gian ngắn lại, nằm giữa phía trên các nút.
- **Hamburger:** bốn ô có bốn màu riêng (vàng, xanh dương, đỏ san hô, xám), mỗi ô có một hình ẩn dụ in mờ:
  - Hạnh phúc: cây trĩu quả.
  - Chạy đua: bánh xe chạy vòng.
  - Hưởng thụ: cây kem đang chảy.
  - Buông xuôi: chiếc lá trôi.
- **Gọi tên cảm xúc:**
  - Bốn ô theo bốn màu dễ phân biệt: đỏ, vàng, xanh dương, xanh lá.
  - Lướt ngón tay hoặc rê chuột qua một từ để thấy một câu giải nghĩa ngắn hiện mờ bên dưới.
- **Sổ thành dòng thời gian:**
  - Thay cho lịch tháng: mỗi ngày có ghi chép là một chấm trên một đường dọc, hiện ra từ từ khi cuộn.
  - Chấm càng to, ngày càng có nhiều điều được giữ. Vòng quanh chấm là số lần cộng hưởng. Màu ấm là ngày quá tải.
  - Giữa những ngày trống hiện dòng "n ngày lặng".
- **Ba hoạt động mới:**
  - **Đàn mưa:** chạm để thả giọt mưa, mỗi giọt là một nốt ngũ cung nên không có nốt nào sai. Có chế độ để mưa tự rơi.
  - **Theo đom đóm:** đặt ngón tay theo một đốm sáng chậm trong hai phút. Hợp âm ấm chỉ vang khi bạn đang đi theo nó.
  - **Mandala cát:** vẽ một nét, nét ấy được soi gương thành 6, 8 hoặc 12 cánh. Vẽ xong thì để gió cuốn cát đi.

## Mới trong bản 4.1

- **Trang Hôm nay gọn hơn:**
  - Sáu ô hoạt động cũ đã chuyển vào hai tab Lắng và Suy ngẫm.
  - Ô có dấu **+** cho phép ghim tối đa **4 lối tắt** tới hoạt động yêu thích. Lối tắt chỉ hiện tên, không có dòng mô tả.
  - Thẻ trích dẫn không còn nút. **Chạm vào thẻ** để lật sang câu khác như lật flashcard, hoặc vuốt sang trái, phải.
  - Các vòng đồng tâm trên mặt hồ thở nhẹ và có sóng lan dần ra ngoài.
- **Icon mới:** Hôm nay là khung lấy nét, Lắng là làn sóng gió. Không còn hình mang yếu tố tâm linh.
- **Theo nghiên cứu khoa học (4 công cụ mới):**
  - *Suy ngẫm → Theo nghiên cứu:*
    - **Gọi tên cảm xúc:** lưới bốn ô theo Mood Meter của Marc Brackett. Gọi tên cảm xúc bằng lời làm dịu hạch hạnh nhân (Lieberman, 2007).
    - **Nếu… thì…:** WOOP của Gabriele Oettingen, kết thúc bằng kế hoạch "Nếu… thì…" của Peter Gollwitzer (tổng hợp 94 nghiên cứu).
  - *Lắng:*
    - **Tự thương mình:** bài tạm dừng tự thương của Kristin Neff.
    - **Thả lỏng cơ:** thả lỏng cơ tăng dần của Edmund Jacobson, có hình người sáng lên theo nhóm cơ.
  - Kiểu thở **Thở dài** trong Hơi thở chánh niệm nay ghi rõ nghiên cứu của Stanford (Balban và cộng sự, 2023).
- **Tự chuyển bước:**
  - Thiền tâm từ, Tự thương mình và Thả lỏng cơ có thanh thời gian và tự sang bước tiếp. Mỗi bước tối thiểu khoảng 3 giây; câu dài thì lâu hơn một chút để kịp đọc.
  - Vẫn bấm Trước, Tiếp hay Tạm dừng được bất cứ lúc nào.
  - Hình chính và lời dẫn được căn giữa màn hình, kể cả ở Thiền sỏi, Trà chậm và Vòng Ensō.
- **Một phút cho mình:** bỏ số giây và vòng đếm. Thay vào đó, mặt trời mọc dần trên đồi trong một phút, kèm ba câu hỏi lần lượt hiện ra.
- **Xếp đá** (Lắng → Không gian lặng):
  - Kéo những viên đá to nhỏ khác nhau lên bệ đá ở giữa và giữ cho khối đá không đổ. Đá có mô phỏng vật lý (thư viện matter.js, giấy phép MIT, đóng gói sẵn để chạy offline).
  - Đá dẹt như sỏi sông và thả xuống có "hạ cánh mềm", để trò chơi nhẹ nhàng, không quá khó.
  - Bấm **Đá mới** để có bộ đá với hình dạng khác.
- **Thiền ngữ:**
  - Thêm 22 câu, tổng cộng 36 câu, từ các thiền sư Việt Nam (Vạn Hạnh, Mãn Giác, Không Lộ, Trần Nhân Tông), Trung Hoa, Nhật Bản và Hàn Quốc. Có cả công án *tiếng vỗ của một bàn tay* của Bạch Ẩn.
  - Các câu hiện theo thứ tự ngẫu nhiên: chạm vào màn hình hoặc bấm **Câu khác**.
  - Mỗi câu có một hình minh hoạ mờ phía sau (mặt trời, chén trà, lá rơi, dấu chân, trăng trên nước, cành mai…). Câu nhiều dòng được viết thành nhiều cột dọc.
- **Đất nung (Clay):** nền ấm và trầm hơn một chút ở cả chế độ sáng và tối.
- **Tiếng Anh:**
  - Sửa chỗ còn sót chữ "Hơi thở" trên trang Hôm nay.
  - Tên sách song ngữ chỉ hiện phần tiếng Anh.
  - Nguồn của thiền ngữ có bản tiếng Anh.

## Mới trong bản 4.0

Ứng dụng không chỉ giúp cân bằng mà còn giúp **đương đầu với khó khăn**, theo các triết gia Khắc kỷ, Byung-Chul Han và thiền sư Shunmyo Masuno.

- **Suy ngẫm → nhóm mới "Khi gặp khó"** (theo Epictetus, Marcus Aurelius, Seneca):
  - **Vòng kiểm soát:** kéo từng nỗi lo (viên sỏi) vào vòng *Trong tay mình* hoặc *Ngoài tầm tay*. Viên ngoài tầm tay thì buông cho chìm xuống nước; viên trong tay thì ghi một bước nhỏ tiếp theo.
  - **Nhìn từ trên cao:** lùi xa dần từ bàn làm việc, căn phòng, thành phố, đất nước, Trái Đất tới dải ngân hà (kéo, chụm hai ngón hoặc dùng nút).
  - **Chuẩn bị điều tệ nhất:** gọi tên nỗi sợ, nhìn thẳng điều tệ nhất, cách phòng tránh, cách đứng dậy; đo độ nặng của nỗi sợ trước và sau.
  - **Chướng ngại là đường đi:** dòng nước chảy vòng qua hòn đá; chọn đức tính mà trở ngại này cho mình luyện (khôn ngoan, can đảm, tử tế và công bằng, điều độ).
  - **Tự xét buổi tối:** ba câu hỏi của Seneca, rồi tắt đèn.
- **Lắng → nhóm mới "Chậm lại"** (theo Byung-Chul Han và Shunmyo Masuno):
  - **Khoảng ngập ngừng:** giữ một vòng tròn 30, 60 hoặc 90 giây trước khi cầm điện thoại, trả lời hay mua; buông sớm cũng không sao.
  - **Nán lại:** ở lại với một vật, một âm thanh hay một khung cửa, không đếm giờ.
  - **Vòng Ensō:** vẽ một vòng tròn bằng một nét trong một hơi thở ra; các vòng gần đây được giữ lại.
  - **Dọn một góc:** chọn một góc nhỏ, đếm ngược vài phút, dọn từng món.
  - **Thiền ngữ:** 14 câu thiền (日日是好日, 一期一会, 喫茶去…) chữ Hán dọc, âm Hán Việt, cách đọc tiếng Nhật và nghĩa.
- **Trích dẫn:** thêm 51 câu (23 nguyên văn, 28 diễn ý) từ *Meditations*, *Enchiridion*, *Letters from a Stoic*, *The Burnout Society*, *The Scent of Time*, *Zen: The Art of Simple Living*. Thiền ngữ cũng xuất hiện trong vòng xoay trích dẫn và trong thư viện.
- **Tủ sách:** thêm sáu cuốn trên vào mục *Muốn đọc*.
- **Nhật ký ngày** ghi lại vòng Ensō, những góc đã dọn và phần tự xét buổi tối.

## Mới trong bản 3.3

- Trang Hôm nay gọn hơn: nút Nền tảng (ⓘ) và Cài đặt chuyển sang thẻ **Sổ**.
- Trên mặt hồ, cạnh nút **Quá tải?** (đã bỏ chữ SOS), mỗi ngày có một gợi ý luân phiên: Bình lắng, Hơi thở, Vườn cát, Bầu trời.
- Mục Lắng: mỗi nhóm có một sắc icon riêng, nhẹ, theo bảng màu của từng giao diện, cả sáng và tối.
- Hơi thở: nút chọn kiểu thở hai dòng (tên và nhịp), không còn chồng chữ trên màn hẹp.
- Ô Tender trên trang Hôm nay đã có icon.

## Mới trong bản 3.2

- **Giao diện Đất nung (Clay):** chữ serif như Editorial, màu chính cam đất `#D97757`, nền trắng và trắng ngà Pampas `#F4F3EE`, trung tính Cloudy `#B1ADA1`, accent phụ xanh dương `#6A9BCC`, accent cấp ba xanh lá `#788C5D`. Chế độ tối dùng nền đen.
- **Kho trích dẫn:** vào **Sổ → Tủ sách → Trích dẫn và câu ở lại**, hoặc chạm ⋯ trên thẻ trích dẫn ở trang Hôm nay.
  - Tự thêm câu: lời trích, bản dịch hoặc dòng thứ hai, người viết, sách hoặc nguồn, trang. Chọn loại: nguyên văn, diễn ý hoặc ghi chú. Câu mới hiện ngay trên trang Hôm nay và sau đó luân phiên ngẫu nhiên cùng các câu khác.
  - Sửa mọi câu có sẵn trong app (bản gốc, bản dịch, người viết, sách, trang), ẩn câu khỏi trang Hôm nay, hoặc khôi phục bản gốc bất cứ lúc nào.
  - Câu bạn thêm cho một cuốn sách có trong Tủ sách sẽ hiện trong trang của cuốn sách đó. Mọi thứ nằm trong tệp sao lưu.
- **SOS:** mặc định không phát âm thanh (bật tiếng mưa bằng nút loa ở góc trên). Ở bước 5-4-3-2-1, chạm vào bất kỳ đâu trên màn hình để đếm.
- **Bàn trộn giác quan:** chữ không còn đè lên các vòng tròn; con số trên mỗi thanh luôn đọc được.
- Ô "Kích thích" ở trang Hôm nay đổi tên thành **Tender**.

## Mới trong bản 3.1

- **Bầu trời.** Mỗi đám mây là một suy nghĩ; gõ để đặt tên cho nó, chạm để nó tan. Khi mây tan hết, bầu trời trong và nắng (hoặc trăng sao khi tối) hiện ra. Tâm trống không phải là không có gì, mà là bầu trời vẫn luôn ở đó. Thỉnh thoảng một đám mây lạc sẽ quay lại, và điều đó cũng bình thường.
- **Vườn cát.** Kéo ngón tay để cào những đường cát kiểu vườn thiền, có tiếng cát sột soạt theo tốc độ tay. Đặt hoặc nhấc tối đa bảy viên đá, mỗi viên có vòng sóng cát quanh nó. Không có gì cần hoàn thành.
- **Thiền sỏi.** Bốn viên sỏi: hoa, núi, nước tĩnh, không gian. Mỗi viên là ba hơi thở cùng một hình ảnh, rồi viên sỏi được chuyển sang bát bên phải.
- **Trà chậm.** Chọn trà xanh, trà sen hoặc trà gừng. Rót nước, chờ trà ngấm (màu trà đậm dần, hơi nước bốc lên), rồi chạm vào tách để uống từng ngụm, mỗi ngụm một lời nhắc.
- **Lowkey moves.** Tự thêm những việc nhỏ giúp bạn nạp lại năng lượng, theo ngày hoặc theo tuần (ví dụ "đi bộ một mình, 3 lần mỗi tuần"). Đánh dấu ngay ở màn hình Hôm nay. Bảng đo nhẹ: bảy chấm của tuần, số tuần đủ nhịp trong sáu tuần gần đây, và lưới bốn tuần càng đậm khi ngày đó bạn chăm sóc mình nhiều hơn.
- **Âm thanh nền tự nhiên hơn:** mưa có giọt to nhỏ khác nhau, sóng biển không đều nhịp, bếp củi có tiếng nổ lách tách, đêm vườn có gió và dế, chuông chùa vọng từ xa.
- **Editorial trầm hơn:** bỏ màu hồng nổi, dùng nâu đất, giấy ngà và xanh xô thơm.

## Hướng đi

Lowkeys không đo năng suất. Ứng dụng giúp giữ cân bằng ở ba trục:

| Trục cân bằng | Tác giả nền tảng | Câu hỏi mỗi ngày |
|---|---|---|
| **Kích thích vừa đủ** | Elaine Aron, Ilse Sand | Hệ thần kinh của mình đang ở mức nào? Mình đã tiêu bao nhiêu năng lượng xã hội? |
| **Sự hiện diện** | Thích Nhất Hạnh, Ayya Khema, Spencer Johnson | Mình đã dừng lại, thở và chăm sóc bản thân chưa? |
| **Liên hệ có ý nghĩa** | Tal Ben-Shahar, Hartmut Rosa | Điều gì khiến mình rung động? Việc mình làm vừa vui vừa có ý nghĩa không? |

Ba nguyên tắc thiết kế:
- **Đủ.** Không ô nào bắt buộc. Một dòng cũng là một ngày trọn vẹn.
- **Chậm.** Không huy hiệu, không bảng xếp hạng, không thông báo đẩy. Đây là điều Rosa phê phán ở xã hội tăng tốc. Bảng đo của Lowkey moves chỉ để nhìn lại nhẹ nhàng: không có ô nào là "trượt".
- **Riêng.** Trang viết chỉ thuộc về bạn.

## Từ tư tưởng đến công cụ

| Tác giả | Ý tưởng cốt lõi | Công cụ trong app |
|---|---|---|
| **Spencer Johnson**, *One Minute for Yourself* | Chăm mình trước thì mới có sức chăm người. Nhiều lần trong ngày, dừng một phút để xem hành động có khớp với điều mình thật sự muốn không. | **Một phút cho mình**: đếm ngược 60 giây với ba câu hỏi, mục tiêu ba lần mỗi ngày. |
| **Tal Ben-Shahar**, *Happier* | Hạnh phúc = niềm vui (lợi ích bây giờ) + ý nghĩa (lợi ích về sau). Bốn kiểu "bánh hamburger": hưởng thụ, chạy đua, buông xuôi, hạnh phúc. Biết ơn và *cho phép mình được là con người*. | **Bánh hamburger** (ma trận 2×2 cho các hoạt động), **Ba điều biết ơn**, **Hôm nay mình cho phép mình cảm thấy…** |
| **Ayya Khema**, *Being Nobody, Going Nowhere* | Buông xả cái tôi và sự bám giữ. Tâm từ (mettā) lan dần từ mình ra muôn loài. | **Thiền tâm từ** năm vòng, **Điều mình buông xuống tối nay**. |
| **Thích Nhất Hạnh**, *An lạc từng bước chân* | Hơi thở chánh niệm, chuông chánh niệm, bài kệ. Thiền sỏi: hoa, núi, nước tĩnh, không gian. Thiền trà: uống trà như thể trái đất xoay quanh chén trà. Tâm như bầu trời, suy nghĩ như mây. | **Hơi thở chánh niệm** (vào 4 nhịp, ra 6 nhịp, theo kệ "Thở vào, tâm tĩnh lặng…"), **Chuông chánh niệm**, **Thiền sỏi**, **Trà chậm**, **Bầu trời**. |
| **Hartmut Rosa**, *Resonance* | Đời sống tốt là đời sống có cộng hưởng với thế giới, theo ba trục: ngang (con người), chéo (đồ vật, công việc, sách), dọc (thiên nhiên, nghệ thuật, điều thiêng liêng). Cộng hưởng không thể ép buộc. | **Cộng hưởng**: ghi khoảnh khắc theo trục. **Mặt hồ hôm nay**: hình minh hoạ chính của app. |
| **Elaine Aron**, *The Highly Sensitive Person* | Khoảng 15–20% người có hệ thần kinh nhạy cảm cao (DOES: xử lý sâu, dễ quá tải, cảm xúc mạnh, nhận ra điều tinh tế). Mỗi người có một mức kích thích tối ưu, và thời gian nghỉ là nhu cầu. | **Bàn trộn giác quan** (năm thanh: ánh sáng, âm thanh, con người, màn hình, việc dở), **Thời gian lặng**, **SOS hạ nhiệt** (thở, đếm 5-4-3-2-1, hộp xoa dịu), **Âm thanh che chắn**. |
| **Ilse Sand**, *Highly Sensitive People in an Insensitive World* | Người nhạy cảm hay đặt chuẩn quá cao, ôm trách nhiệm và khó nói không. Biết giới hạn, lên kế hoạch nghỉ và nói thẳng nhu cầu. | **Năng lượng xã hội**: ngân sách điểm cho các cuộc gặp mỗi ngày, cùng mẫu **câu nói không nhẹ nhàng** để chép. |
| **Edward de Bono**, *Six Thinking Hats* | Khó khăn lớn nhất của tư duy là sự rối: cảm xúc, dữ kiện, lý lẽ và hy vọng cùng ùa vào một lúc. Mỗi lúc chỉ nghĩ theo một kiểu. | **Sáu chiếc nón** từng bước, ra một bản đồ sáu màu. Thêm ba công cụ chống quyết định vội: **Phòng chờ quyết định** (niêm phong, mở lại với 10-10-10), **Bản nháp nguội**, **Ống kính góc nhìn**, và **Bình lắng** để chờ tâm lắng trước khi nghĩ. |
| **Marcus Aurelius, Epictetus, Seneca** (Khắc kỷ) | Phân biệt điều trong tay mình và điều ngoài tầm tay. Nhìn sự việc từ trên cao. Tập trước điều tệ nhất trong tâm trí. Trở ngại cho hành động lại thúc đẩy hành động. Tự xét mỗi tối. | **Vòng kiểm soát**, **Nhìn từ trên cao**, **Chuẩn bị điều tệ nhất**, **Chướng ngại là đường đi**, **Tự xét buổi tối**. |
| **Byung-Chul Han**, *The Burnout Society*, *The Scent of Time* | Xã hội thành tích khiến ta tự bóc lột chính mình. Thiếu khả năng ngập ngừng, nán lại và chiêm nghiệm; thời gian mất đi "hương thơm". | **Khoảng ngập ngừng**, **Nán lại**. |
| **Shunmyo Masuno**, *Zen: The Art of Simple Living* | Thiền nằm trong việc nhỏ hằng ngày: dọn dẹp, sắp xếp, làm chậm, mỗi lần một việc. | **Vòng Ensō**, **Dọn một góc**, **Thiền ngữ**. |
| **Nghiên cứu tâm lý học**: Matthew Lieberman, Lisa Feldman Barrett, Marc Brackett, Gabriele Oettingen, Peter Gollwitzer, Kristin Neff, Edmund Jacobson, Balban và cộng sự (Stanford) | Gọi tên cảm xúc làm dịu vùng báo động của não. Kế hoạch "Nếu… thì…" giúp làm được điều đã định. Tự thương mình giảm lo âu và tự trách. Siết rồi thả cơ giúp cơ thể học cách buông. Thở dài theo nhịp cải thiện tâm trạng. | **Gọi tên cảm xúc**, **Nếu… thì…**, **Tự thương mình**, **Thả lỏng cơ**, kiểu thở **Thở dài**. |

Mỗi câu trích ghi rõ nguyên văn hay diễn ý (xem mục *Về trích dẫn*).

## Mặt hồ hôm nay

Hình minh hoạ trung tâm lấy từ ẩn dụ "cộng hưởng" của Rosa:
- Mỗi việc chăm sóc bản thân hoàn thành thì thêm một **vòng sóng**.
- Mỗi khoảnh khắc cộng hưởng là một **chấm sáng** trên trục tương ứng.
- Khi nhiệt kế kích thích lên từ 7 trở lên, mặt hồ **gợn sóng mạnh** và đổi sang màu hồng sen, như một lời nhắc dành thời gian lặng.

## Nhịp một ngày đề xuất

| Lúc | Thực hành |
|---|---|
| Thức dậy | Ba hơi thở với bài kệ trước khi cầm điện thoại; đo kích thích lần đầu. |
| Đầu ngày | Cộng điểm năng lượng xã hội; vượt ngân sách thì dời một việc hoặc chuẩn bị lối về sớm. |
| Trong ngày | Chuông mỗi 45 phút; ba lần "Một phút cho mình", nhất là trước và sau các cuộc gặp đông người. |
| Chiều | 15–30 phút lặng: đi bộ, trà, không màn hình. |
| Tối | Đọc ít nhất 20 phút; trang viết, biết ơn, cộng hưởng, buông; kết thúc bằng tâm từ. |
| Cuối tuần | Một "ngày làm biếng" không lịch hẹn; xem lại bảy ngày qua trong mục Nhật ký. |

## Các màn hình

Thanh điều hướng nổi, bo tròn, tự ẩn khi cuộn xuống và hiện lại khi cuộn lên.

- **Hôm nay:** thẻ trích dẫn (chạm để lật sang câu khác, hoặc vuốt), mặt hồ có sóng lan nhẹ với nút **Quá tải?** và một hoạt động gợi ý đổi theo ngày, thẻ **Lowkey moves**, và tối đa 4 **lối tắt** do bạn chọn bằng ô dấu +.
- **Lắng**, chia bốn nhóm:
  - *Khi quá tải:* Quá tải (hạ nhiệt từng bước), Tự thương mình, Bình lắng, Bầu trời, Tender (bàn trộn giác quan), Năng lượng xã hội.
  - *Thở và có mặt:* Hơi thở (bốn nhịp), Thiền sỏi, Một phút cho mình, Trà chậm, Thiền tâm từ, Thả lỏng cơ.
  - *Không gian lặng:* Vườn cát, Xếp đá, Âm thanh che chắn, Chuông chánh niệm.
  - *Chậm lại:* Khoảng ngập ngừng, Nán lại, Vòng Ensō, Dọn một góc, Thiền ngữ.
- **Suy ngẫm**, chia bốn nhóm, cùng các phong bì đang chờ và các buổi gần đây:
  - *Nhìn lại ngày:* Viết, Biết ơn và buông, Cộng hưởng, Hamburger.
  - *Trước khi quyết định:* Sáu chiếc nón, Phòng chờ quyết định, Bản nháp nguội, Ống kính góc nhìn.
  - *Khi gặp khó:* Vòng kiểm soát, Nhìn từ trên cao, Chuẩn bị điều tệ nhất, Chướng ngại là đường đi, Tự xét buổi tối.
  - *Theo nghiên cứu:* Gọi tên cảm xúc, Nếu… thì….
- **Sổ:** hai phần **Nhật ký** (lịch tháng, xem lại từng ngày, bảy ngày qua) và **Tủ sách** (phiên đọc có tiếng mưa, trích dẫn song ngữ của từng cuốn, câu ở lại của bạn).
- Mỗi công cụ có nút ⓘ giải thích vì sao có công cụ đó.
- **Cài đặt:** bốn giao diện (Mực tím, Sương xanh, Editorial, Đất nung), sáng/tối/theo máy, tiếng Việt hoặc tiếng Anh, ngân sách năng lượng, hộp xoa dịu, sao lưu và khôi phục.

### Về trích dẫn

Mỗi câu ghi rõ **Nguyên văn** (lời văn đã được đối chiếu với từ hai nguồn trở lên) hay **Diễn ý** (ý của tác giả, diễn đạt lại). Thiền ngữ ghi kèm chữ Hán, âm Hán Việt và cách đọc tiếng Nhật. Bản tiếng Việt do Lowkeys dịch. Khi chuyển giao diện sang tiếng Anh, chỉ còn bản gốc.

## Hướng phát triển tiếp

- Nhắc "Một phút cho mình" bằng thông báo của hệ điều hành, kể cả khi app đang đóng.
- Thiền đi theo Thích Nhất Hạnh, có nhịp bước và bài kệ.
- Bản xem lại hằng tháng.
- Lập kế hoạch trước một sự kiện xã hội theo Ilse Sand.
- Đợt 2: pin xã hội dự báo cho cả tuần, tập nói không bằng hội thoại mô phỏng.
