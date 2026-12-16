# Ghi chú bàn giao (cho phiên làm việc tiếp theo)

Bản hiện tại: **4.7** (`VERSION` trong `app.js`, `CACHE` trong `sw.js` là `lowkeys-v4.7`).

## Cách làm việc đã thống nhất
- Trả lời người dùng bằng tiếng Việt. Không tự tạo pull request; người dùng tự mở PR.
- Mỗi lần sửa: tăng `VERSION` và `CACHE` (ví dụ 4.1.1), cập nhật mục "Mới trong bản …" trong `README.md`.
- Chữ trong app luôn song ngữ qua `t('vi','en')` hoặc cặp `[vi,en]` trong `content.js`. Kiểm tra lại chế độ tiếng Anh sau mỗi lần thêm chữ.
- Trích dẫn ghi rõ nguyên văn (`st:'v'`) hay diễn ý (`st:'p'`); thiền ngữ là `st:'z'`, có `we` (nguồn tiếng Anh) và `mo` (hình minh hoạ).

## Cấu trúc nhanh
- `app.js` là một khối `{ … }` duy nhất (biến không truy cập được từ `window`).
  - Màn hình: `V.<tên>(arg)` trả về `{t, o, i, b, cls, fab, m}`.
  - Thao tác: `ACT` / `ACT2` (`data-act`), `SEG` (`data-seg`), `FIELD` (`data-f`, `data-fi`).
  - `PARENT` quyết định tab cha.
- **Danh mục công cụ:** `calmGroups()` và `thinkGroups()` là nguồn duy nhất cho tab Lắng, tab Suy ngẫm và bảng chọn lối tắt trên Hôm nay (`prefs.pins`, tối đa 4).
- **Luồng tự chuyển:** `flowV({t,o,i,steps,vis,onStep,onDone})`, dùng cho Thiền tâm từ, Tự thương mình, Thả lỏng cơ.
- **Xếp đá:** `V.cairn`, tải `vendor/matter.min.js` khi mở.
- **Icon:** chuỗi `ICONS` trong `app.js` được dựng lại từ gói `@material-symbols/svg-400` (rounded) bằng một script quét tên icon trong mã. Khi thêm icon mới, cần dựng lại.
- **Âm thanh hoạt động:** view trả về `snd:true` thì có nút loa (`sndBtn`) và `SO` là khoá hoạt động. Gọi `sfx('pluck'|'sparkle'|'whoosh'|'drop'|'knock'|'breath'|'pour'|'bell'|'done', …)`; `scrub()` cho tiếng cọ liên tục. Âm thanh tắt sẵn; hoạt động nào được bật lưu ở `prefs.snd`. `bellTone` cũng tự im khi hoạt động đang tắt (trừ chuông chánh niệm).
- **Giọng đọc:** đã bỏ từ 4.6 (người dùng muốn âm thanh nền thay giọng đọc). Không thêm lại.
- **Sổ:** `tlHtml()` dựng dòng thời gian, `tlReveal()` hiện dần bằng IntersectionObserver.
- **Lưu ý thứ tự:** `ACT2/SEG2/FIELD2` khai báo giữa file; mọi `Object.assign(ACT2…)` ở cấp ngoài phải đặt sau dòng đó.
- **Kéo thả dùng chung:** `dragTo(root,itemSel,zoneSel,onDrop)`.
- **Dữ liệu ngày mới:** `epi`, `tide`, `savour`, `lagom`, `out`, `krog` trong từng ngày.
- **Toàn màn hình:** bảng `FST` (tên màn hình → khung). `fsMount` gắn nút, `fsEnter`/`fsExit` thêm lớp `.fsmode` và một mục lịch sử để nút Back thoát ra. Không gọi `requestFullscreen` (trên Android nó tô đen vùng camera và hiện thông báo của Chrome). `fsTint()` tính màu mép trên (gradient CSS, `::after`, điểm ảnh canvas) rồi đặt vào `theme-color`, chạy lại mỗi 1,2 giây; `fsDrop` trả về `setBar`.
- **Thanh điều hướng:** từ 4.5 luôn hiện ở các tab, hình viên thuốc (CSS khối 4.5 ghi đè `.navbar.hide`). Các hàm `navHide/navShow` còn lại nhưng không còn được gọi khi cuộn.
- **Màu dải thanh cử chỉ Android:** `sysBg(c)` đặt `--sysbg`, là nền `html/body` trên điện thoại. `setBar` gọi nó; `fsTint` đặt màu mép dưới của hoạt động khi toàn màn hình.
- **Lướt đổi tab:** khối touch trên `#view`, chỉ chạy ở 4 tab; bỏ qua `#qcard`, `canvas`, ô nhập và `[data-noswipe]`. Hướng đi theo `SWMAP` (Sổ ở trái Hôm nay; Hôm nay → Lắng → Suy ngẫm → Hôm nay). `TPOS` quyết định hướng trượt khi bấm thanh điều hướng.
- **Tiêu đề nổi:** `.topbar` đặt tuyệt đối, có mask chuyển màu ở mép dưới; `#view` đệm trên bằng `--tbh` (đặt trong `show()`).
- **Lưu ý:** mọi `Object.assign(ACT2, …)` phải nằm trước dòng `Object.assign(ACT,ACT2)`; nếu đặt sau thì gán thẳng vào `ACT`.
- **Dữ liệu:** localStorage khoá `solang:v1`; `prefs` có `pal, mode, lang, pins, myq, qed, books, v`.

## Kiểm thử đã dùng
- Chạy `python3 -m http.server 8765` ở thư mục gốc, rồi dùng Playwright với thiết bị Pixel 7.
- Bắt lỗi qua `pageerror` và console error, chụp ảnh từng màn.
- Quét chế độ tiếng Anh: tìm ký tự có dấu tiếng Việt trong `#view`.

## Ý tưởng đang chờ người dùng chọn
- Sáu công cụ Lenoir và Hygge đã làm ở bản 4.3 (`V.epi`, `V.tide`, `V.savour`, `V.krog`, `V.lagom`, `V.window`). Ghi chú nghiên cứu ở `docs/lenoir-hygge.md`. Có thể thêm chế độ "Một việc thôi" cho Nếm gấp đôi.
- Cần kiểm tra trên máy thật: kéo hạt giống bằng tay, giữ bấc nến, nghiêng máy làm lửa nghiêng.
- Cần thử trên máy thật: âm lượng âm thanh nền và các hiệu ứng, lướt tay trên các từ ở Gọi tên cảm xúc.
- Công cụ có nghiên cứu: Đi dạo kinh ngạc (awe walk), Viết biểu cảm 4 ngày (Pennebaker), Hẹn giờ để lo, Quét cơ thể, Thưởng thức chậm (savoring).
- Người dùng sẽ dùng thử rồi tinh gọn bớt công cụ.
- Cần người dùng thử trên máy thật: kéo đá, lật thẻ trích dẫn, độ rung, thời gian tự chuyển (hiện tối thiểu 3 giây, câu dài tối đa 9 giây).
- Nên đối chiếu chữ Hán của các bài kệ Việt Nam và Hàn Quốc trong `quotes.js` với bản in. Nên kiểm tra lại các trích dẫn nguyên văn Marcus 4.49, Enchiridion 11 và 43, Seneca thư 7.

## Sở thích của người dùng (rút ra từ các phiên trước)
- **Quy trình:** với thay đổi giao diện, đề xuất trước và chờ người dùng đồng ý rồi mới làm.
- **Thẩm mỹ:**
  - Nhẹ nhàng, liền mạch.
  - Thích gradient và chuyển tiếp mềm; không thích đường viền, đường kẻ rõ hay hiệu ứng lan toả rối mắt.
  - Thích bố cục bất đối xứng.
  - Thích nền sáng theo bảng màu đang chọn.
- **Máy dùng thử:** Samsung Android, điều hướng bằng cử chỉ, không có nút trên màn hình.
- **Âm thanh:** tắt sẵn, người dùng tự bật trong từng hoạt động.
- **Tham khảo:** người dùng thích hoạt động Finger Taichi của app Pause.

## Việc vừa làm (4.7)
- `focusMode(on, stage, els)` dùng chung cho Hơi thở (`brFocus`), Thiền sỏi (`pebFocus`, `pebCancel`), Một phút (`minFocus`). View có lớp `fv`; `.stage.focus` cố định giữa màn hình; phần tử `.bs.keep` không bị ẩn.
- `AUTOFS` (trong khối toàn màn hình): `pass` = cú chạm đầu mở toàn màn hình và vẫn chạy tiếp; `eat` = chỉ mở toàn màn hình. Gắn trong `fsMount`, mỗi lần vào trang chỉ tự mở một lần.

## Việc đã làm (4.6)
- Bỏ giọng đọc: `say/sayNow/hush` còn tên nhưng không đọc gì; phần Cài đặt chỉ còn mô tả âm thanh.
- **Âm thanh nền:** `AMBR` (công thức từng nhạc cụ/tiếng thiên nhiên), `AMBOF` (hoạt động → lớp âm), `ambStart(n)` gọi ở cuối `show()` khi loa của hoạt động bật, `ambStop()` khi đổi trang, tắt loa hoặc ẩn app. Thêm hoạt động Lắng mới thì thêm một dòng vào `AMBOF`, tránh trùng nhạc cụ.
- `TABS` đặt Sổ đầu tiên. `PINMAX=6`.
- Trang Hôm nay luôn đặt `cur=todayKey()`; các thao tác `dprev/dnext/dtoday` không còn nút gọi.
- `reveal(vw)`: lớp `.rv` → `.rv.in` qua IntersectionObserver, chỉ ở trang không phải `full`.
- Nảy khi kéo quá mép: thuộc tính `translate` trên `#view` (không đụng `transform` của lướt tab).
- Bàn trộn: sự kiện gắn vào cả `.fader`, `touch-action:none`.
- Một phút: `dawnSvg()` tối giản, màu `--dsc` theo bảng màu.
- Icon thanh điều hướng: người dùng chọn `menu_book` cho Sổ (4.6.1), giữ nguyên Hôm nay `center_focus_weak`, Lắng `airwave`, Suy ngẫm `lightbulb`. Các bộ đã xem trước: A `menu_book, wb_twilight, spa, emoji_objects`; B `ink_pen, light_mode, self_improvement, psychology`; C `book, today, air, neurology`. Khi đổi cần dựng lại chuỗi `ICONS` từ `@material-symbols/svg-400` (rounded, có bản `-fill`).

## Việc đã làm (4.5)
- Tắt phóng to (viewport `user-scalable=no`, `touch-action:pan-x pan-y`, chặn `gesturestart`).
- Hơi thở: chế độ tập trung (`brFocus`, `brPause`, `brResume`; lớp `body.bfocus`, `.stage.focus`).
- Thiền sỏi: một vòng tròn lướt chọn (`pebSwipe`, `PB.sel`), hình `PIMG` mới.
- Một phút: `dawnSvg()` vẽ cảnh bình minh hoặc hoàng hôn theo `dawnMode()`.
- Bầu trời: `skyPhase()` trả về lớp `s-dawn`, `s-day`, `s-dusk`, `s-night`. Không dùng tên lớp `dawn` trần vì trùng với cảnh Một phút.
- Đàn mưa: `surf(x)` là mặt nước nhấp nhô, `S.bumps` là chỗ trũng khi giọt mưa rơi.
- Sổ: chấm cố định 10px, độ đậm `--op`; ngày lặng là `.tlquiet`.

## Việc đã làm (4.4.x)
- 4.4.2: toàn màn hình không dùng API hệ thống, thanh trạng thái theo màu hoạt động; thanh điều hướng ẩn sẵn, chỉ hiện khi cuộn dài.
- Thanh điều hướng rất trong.
- Lướt trái phải để đổi tab.
- Tiêu đề màu đặc, chỉ dải dưới chữ tan dần vào nội dung.
- Nút toàn màn hình cho 10 hoạt động có khung.
- Theo đom đóm: một khối gradient lớn và đậm dần, phủ kín màn hình khi xong.
- Thẻ trích dẫn đổi câu bằng hiệu ứng mờ và nhoè.

## Đang chờ phản hồi trên máy thật
- 4.5: dải thanh cử chỉ trên Samsung S25 có cùng màu với app chưa (cần cài lại hoặc mở lại app).
- 4.5: lướt vòng tròn Thiền sỏi; chạm vòng tròn Hơi thở để tạm dừng.
- 4.5: giờ đổi cảnh bình minh/hoàng hôn (hiện 4 giờ và 14 giờ).
- Thanh điều hướng ẩn sẵn: ngưỡng cuộn để hiện (hơn nửa màn hình) và 4 giây tự ẩn có vừa không.
- Màu thanh trạng thái khi toàn màn hình có liền với hoạt động không.
- Lướt đổi tab có hay nhầm với cuộn dọc không.
- Tốc độ vòng gradient trong Theo đom đóm (hiện khoảng 2,5 phút để phủ kín).
- Giọng đọc tiếng Anh.
