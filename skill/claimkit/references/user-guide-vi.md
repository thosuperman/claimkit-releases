# Hướng dẫn sử dụng ClaimKit

ClaimKit là trợ lý riêng tư cho tài liệu, hóa đơn, ảnh và tài sản đã lưu trên NAS UGREEN của bạn. ClaimKit tìm thông tin quan trọng, cho biết nguồn của mọi dữ kiện và không ghi bất cứ thứ gì nếu bạn chưa đồng ý.

## Bắt đầu (hai phút)

1. Hỏi Uliya theo các ví dụ bên dưới. ClaimKit chọn quy trình phù hợp và hỏi một lần những gì còn thiếu (món đồ, ngày tháng, thư mục cần kiểm tra).
2. **Tùy chọn: chọn thư mục lưu trữ (vault)**, ví dụ `Documents/ClaimKit`. ClaimKit lưu các sổ ghi chép ở đó dưới dạng bảng Markdown mà bạn có thể tự mở. Không có vault thì ClaimKit không ghi nhớ giữa các cuộc trò chuyện.
3. Lưu hóa đơn, phiếu bảo hành, hợp đồng bảo hiểm và giấy chứng nhận trong thư mục cá nhân; lưu ảnh hóa đơn, nhãn sản phẩm và đồ đạc trong không gian ảnh cá nhân.

## Bạn có thể hỏi

| Mục đích | Ví dụ |
|---|---|
| Chuẩn bị yêu cầu bồi thường | "Laptop của tôi bị hỏng. Chuẩn bị mọi thứ để yêu cầu bảo hành." · "Lập hồ sơ bằng chứng cho chiếc xe đạp bị mất trộm." |
| Biết mình sở hữu gì | "Lập sổ tài sản cho đồ điện tử." · "Đồ giá trị nào không có hóa đơn?" |
| Quản lý tài liệu | "Tài liệu nào cần chú ý trong tháng này?" · "Hợp đồng bảo hiểm nhà 2025 và 2026 khác nhau thế nào?" |
| Chuẩn bị khẩn cấp | "Chuẩn bị bộ tài liệu khẩn cấp cho gia đình." |
| Kiểm tra quyền riêng tư | "Kiểm tra thư mục chia sẻ Family xem có ảnh giấy tờ tùy thân, thẻ ngân hàng hay mã khôi phục không." |
| Lưu giữ kỷ niệm | "Ảnh gia đình 2015–2020 nào chưa có bản sao trong thư mục sao lưu USB?" |
| Xem lại chi tiêu | "Tổng hợp hóa đơn tháng 10/2026." |
| Tìm một thứ | "Hóa đơn tivi ở đâu?" |

## Cách đọc kết quả

| Nhãn | Ý nghĩa |
|---|---|
| Sự thật đã xác minh | In trong tài liệu, có trích dẫn và tệp nguồn. |
| Diễn giải của AI | Đọc từ ảnh, do AI mô tả hoặc tính toán. Hãy kiểm tra lại. |
| Mâu thuẫn | Các nguồn khác nhau; bạn chọn. |
| Còn thiếu | Không tìm thấy sau khi tìm kiếm hoàn tất. |
| Cần xác nhận | Bạn cần kiểm tra hoặc phê duyệt. |

"Chưa xác nhận" nghĩa là việc tìm kiếm chưa hoàn tất (ví dụ ảnh đang được lập chỉ mục), nên ClaimKit không kết luận là thiếu.

## ClaimKit không bao giờ

- Xóa tệp, sửa tệp gốc hoặc ghi đè (trong kiểm tra rò rỉ, chỉ di chuyển những tệp bạn chọn từng cái và đã phê duyệt).
- Liên hệ công ty bảo hiểm, cửa hàng hay bất kỳ ai, hoặc gửi dữ liệu ra khỏi NAS.
- Kết luận yêu cầu có được chi trả hay tài liệu có hiệu lực pháp lý không.
- Hiển thị đầy đủ số giấy tờ, số thẻ, mật khẩu hay mã khôi phục.
- Xem thư mục chia sẻ hoặc camera nếu bạn không yêu cầu trong lần đó.

## Ghi dữ liệu và phê duyệt

Trước khi ghi, ClaimKit cho biết sẽ ghi gì, ở đâu, sẽ có bao nhiêu lần NAS hỏi phê duyệt, rồi chờ bạn trả lời "có". Sau đó NAS sẽ yêu cầu bạn phê duyệt từng thao tác. Trả lời "có" trong khung chat không thay thế được phê duyệt của NAS.

## Quyền riêng tư

Mọi xử lý đều chạy trên NAS qua các chuyên gia Uliya đã đăng ký. Nếu Uliya dùng mô hình đám mây, nội dung được xử lý sẽ gửi tới nhà cung cấp đó; mô hình cục bộ giữ mọi thứ trong NAS. Xem [disclosures.md](disclosures.md).
