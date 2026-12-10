# Sổ Lặng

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
- App xin trình duyệt giữ dữ liệu bền vững, nhưng bạn vẫn nên vào **Cài đặt → Sao lưu** thỉnh thoảng để tải về tệp `.json`. Khi đổi máy, dùng **Cài đặt → Khôi phục** để nạp lại tệp đó.
- Xoá dữ liệu trang web của trình duyệt, hoặc gỡ app, sẽ làm mất ghi chép chưa sao lưu.

### Trải nghiệm như app thật
- Thanh điều hướng dưới cùng theo Material 3, gồm bốn mục: Hôm nay, Thực hành, Nhật ký và Tủ sách.
- Mỗi màn hình là một hoạt động. Nút Back của điện thoại quay lại màn hình trước, và cũng đóng bảng hoặc hộp thoại đang mở.
- Tắt kéo xuống để tải lại trang, tắt chọn chữ và tắt menu nhấn giữ (vẫn gõ được trong ô nhập). Màn hình được giữ sáng khi đang thở hoặc đếm một phút.
- Font chữ: Nunito cho tiêu đề, Be Vietnam Pro cho nội dung, Lora cho trang viết và trích dẫn. Font được đóng gói sẵn để dùng khi offline.

## Cấu trúc mã nguồn

| Tệp | Vai trò |
|---|---|
| `index.html` | Khung ứng dụng |
| `app.css` | Giao diện Material 3: bảng màu tạo từ màu gốc `#5b4bb0` (mực tím), sáng và tối |
| `app.js` | Toàn bộ logic: điều hướng, các màn hình, lưu trữ |
| `sw.js` | Service worker, lưu đệm để chạy offline |
| `manifest.webmanifest` | Thông tin cài đặt: tên, icon, màu |
| `icons/` | Icon launcher (thường và maskable), icon cho iOS, favicon |
| `fonts/` | Nunito, Lora, Be Vietnam Pro (latin và tiếng Việt) |

Khi sửa mã, hãy tăng giá trị `CACHE` trong `sw.js` (ví dụ `so-lang-v2.0.1`) để máy đã cài nhận bản mới. Bản mới sẽ hiện ở lần mở app kế tiếp.

**Icon launcher:** những vòng sóng trên mặt hồ tĩnh, có một chấm hồng sen là một khoảnh khắc cộng hưởng. Hình này cũng chính là "Mặt hồ hôm nay" ở màn hình chính.

## Hướng đi

Sổ Lặng không đo năng suất. Ứng dụng giúp giữ cân bằng ở ba trục:

| Trục cân bằng | Tác giả nền tảng | Câu hỏi mỗi ngày |
|---|---|---|
| **Kích thích vừa đủ** | Elaine Aron, Ilse Sand | Hệ thần kinh của mình đang ở mức nào? Mình đã tiêu bao nhiêu năng lượng xã hội? |
| **Sự hiện diện** | Thích Nhất Hạnh, Ayya Khema, Spencer Johnson | Mình đã dừng lại, thở và chăm sóc bản thân chưa? |
| **Liên hệ có ý nghĩa** | Tal Ben-Shahar, Hartmut Rosa | Điều gì khiến mình rung động? Việc mình làm vừa vui vừa có ý nghĩa không? |

Ba nguyên tắc thiết kế:
- **Đủ.** Không ô nào bắt buộc. Một dòng cũng là một ngày trọn vẹn.
- **Chậm.** Không có chuỗi ngày, huy hiệu hay thông báo đẩy. Đây là điều Rosa phê phán ở xã hội tăng tốc.
- **Riêng.** Trang viết chỉ thuộc về bạn.

## Từ tư tưởng đến công cụ

| Tác giả | Ý tưởng cốt lõi | Công cụ trong app |
|---|---|---|
| **Spencer Johnson**, *One Minute for Yourself* | Chăm mình trước thì mới có sức chăm người. Nhiều lần trong ngày, dừng một phút để xem hành động có khớp với điều mình thật sự muốn không. | **Một phút cho mình**: đếm ngược 60 giây với ba câu hỏi, mục tiêu ba lần mỗi ngày. |
| **Tal Ben-Shahar**, *Happier* | Hạnh phúc = niềm vui (lợi ích bây giờ) + ý nghĩa (lợi ích về sau). Bốn kiểu "bánh hamburger": hưởng thụ, chạy đua, buông xuôi, hạnh phúc. Biết ơn và *cho phép mình được là con người*. | **Bánh hamburger** (ma trận 2×2 cho các hoạt động), **Ba điều biết ơn**, **Hôm nay mình cho phép mình cảm thấy…** |
| **Ayya Khema**, *Being Nobody, Going Nowhere* | Buông xả cái tôi và sự bám giữ. Tâm từ (mettā) lan dần từ mình ra muôn loài. | **Thiền tâm từ** năm vòng, **Điều mình buông xuống tối nay**. |
| **Thích Nhất Hạnh**, *An lạc từng bước chân* | Hơi thở chánh niệm, chuông chánh niệm, bài kệ. | **Hơi thở chánh niệm** (vào 4 nhịp, ra 6 nhịp, theo kệ "Thở vào, tâm tĩnh lặng…"), **Chuông chánh niệm** reo theo khoảng thời gian bạn chọn. |
| **Hartmut Rosa**, *Resonance* | Đời sống tốt là đời sống có cộng hưởng với thế giới, theo ba trục: ngang (con người), chéo (đồ vật, công việc, sách), dọc (thiên nhiên, nghệ thuật, điều thiêng liêng). Cộng hưởng không thể ép buộc. | **Cộng hưởng**: ghi khoảnh khắc theo trục. **Mặt hồ hôm nay**: hình minh hoạ chính của app. |
| **Elaine Aron**, *The Highly Sensitive Person* | Khoảng 15–20% người có hệ thần kinh nhạy cảm cao (DOES: xử lý sâu, dễ quá tải, cảm xúc mạnh, nhận ra điều tinh tế). Mỗi người có một mức kích thích tối ưu, và thời gian nghỉ là nhu cầu. | **Nhiệt kế kích thích** 0–10 kèm gợi ý hạ kích thích, **Thời gian lặng**, danh sách **Khi quá tải**. |
| **Ilse Sand**, *Highly Sensitive People in an Insensitive World* | Người nhạy cảm hay đặt chuẩn quá cao, ôm trách nhiệm và khó nói không. Biết giới hạn, lên kế hoạch nghỉ và nói thẳng nhu cầu. | **Năng lượng xã hội**: ngân sách điểm cho các cuộc gặp mỗi ngày, cùng mẫu **câu nói không nhẹ nhàng** để chép. |

Các câu trích hiện trong app là ý được diễn đạt lại theo tinh thần của tác giả, không phải nguyên văn.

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

- **Hôm nay:** mặt hồ cùng sáu ô hoạt động (Viết, Kích thích, Biết ơn, Cộng hưởng, Hamburger, Năng lượng). Mỗi ô mở ra một màn hình riêng. Hai mũi tên ở trên dùng để lùi về các ngày trước.
- **Thực hành:** Hơi thở chánh niệm, Một phút cho mình, Chuông chánh niệm, Thiền tâm từ, Khi quá tải.
- **Nhật ký:** lịch tháng (màu mỗi ô là mức kích thích, chấm là khoảnh khắc cộng hưởng), xem lại từng ngày, tổng kết bảy ngày qua.
- **Tủ sách:** ghi phút đọc trong ngày, những câu ở lại, danh sách sách và trạng thái đọc.
- **Nền tảng** (biểu tượng ⓘ) và **Cài đặt** (biểu tượng bánh răng): tư tưởng gốc của từng công cụ, ngân sách năng lượng, mục tiêu thời gian lặng, sao lưu và khôi phục.

## Hướng phát triển tiếp

- Nhắc "Một phút cho mình" bằng thông báo của hệ điều hành, kể cả khi app đang đóng.
- Thiền đi theo Thích Nhất Hạnh, có nhịp bước và bài kệ.
- Bản xem lại hằng tháng.
- Lập kế hoạch trước một sự kiện xã hội theo Ilse Sand.
