# Chính sách Bảo mật & Quyền riêng tư · Security & Privacy Policy

**FrameNeo** được thiết kế theo nguyên tắc **không thu thập tài khoản Google, không lưu ảnh người dùng trên máy chủ trung gian, miễn phí 100% và không quảng cáo**.

---

## 🇻🇳 Cam kết Bảo mật & Quyền riêng tư (Tiếng Việt)

1. **Không thu thập tài khoản & ảnh Google Photos:**
   - Người dùng đăng nhập Google Photos trực tiếp trong WebView của thiết bị mình (hoặc dùng link Album chia sẻ). FrameNeo không đọc mật khẩu, không gửi cookie Google và không tải/lưu bất kỳ ảnh nào lên máy chủ trung gian.
2. **Điều khiển từ xa 4G an toàn (`frameneo-api.cuongthethoi.com`):**
   - Mỗi thiết bị tự sinh **Mã khung 8 ký tự (`FN-XXXX-XXXX`)** và **PIN ngẫu nhiên 6 số**.
   - PIN truyền qua **HTTPS POST body** (từ chối `?pin=` trên URL), lưu dạng băm **SHA-256 + salt ngẫu nhiên**, so sánh hằng thời gian (timing-safe) trên byte UTF-8.
   - Bảo vệ chống dò PIN **2 tầng**: tối đa 5 lần sai / mã khung + IP (khóa 15 phút) và 12 lần sai / IP (khóa 30 phút), kèm giới hạn tạo khung mới (`5 khung/giờ/IP`) và tự xóa cấu hình sau **90 ngày không hoạt động**.
3. **Chống SSRF, Prototype Pollution & DOM XSS:**
   - Worker proxy lịch `.ics` và album Google Photos chỉ chấp nhận tên miền chính chủ (`iCloud`, `Google Calendar`, `Outlook`, `Yahoo`, `Proton`, `Zoho`, `Fastmail`, `photos.app.goo.gl`, `photos.google.com`), chặn địa chỉ IP nội bộ/IPv6/hex/octal/localhost và **kiểm tra lại URL trên từng hop redirect (`redirect: "manual"`)**.
   - Giới hạn nghiêm ngặt kích thước payload (`20 KB UTF-8`) và luồng tải lịch `.ics` (`2 MB`), loại bỏ các khóa nguy hiểm (`__proto__`, `constructor`, `prototype`), và bổ sung `Content-Security-Policy` cùng các header bảo mật chuẩn.
   - Trên Android (`v2.1.0`): tắt `allowBackup`, bắt buộc `HTTPS`, tắt truy cập file cục bộ trong WebView, và trên Android `< 7.1` chỉ bỏ qua `SSL_UNTRUSTED` (không bỏ qua sai lệch tên miền) cho đúng tên miền Google chính chủ.
   - Trên Web/PWA (`index.html`, `remote.html`, `frame.html`): áp dụng **CSP**, dùng `textContent` / tạo DOM an toàn chống XSS và lọc chặt URL ảnh `lh3.googleusercontent.com/pw/`.
4. **Kiểm tra toàn vẹn APK (SHA-256):**
   - Luôn tải APK từ [GitHub Releases](https://github.com/cuongneo/FrameNeo/releases/latest) hoặc [frameneo.cuongthethoi.com](https://frameneo.cuongthethoi.com) và đối chiếu mã SHA-256 công bố.

---

## 🇬🇧 Security & Privacy Policy (English)

1. **Zero Google Account or Photo Collection:** Users sign in directly to Google on their own device. FrameNeo never reads passwords, never forwards cookies, and never stores photos on external servers.
2. **Hardened 4G Remote Control (`frameneo-api.cuongthethoi.com`):** Random 8-character Frame ID + 6-digit PIN transmitted via HTTPS POST (URL `?pin=` rejected), stored as salted SHA-256 hashes, verified via UTF-8 timing-safe comparison, protected by two-tier brute-force lockouts, new-frame creation rate limits, and 90-day inactivity TTL.
3. **SSRF, Prototype Pollution & XSS Defense:** Strict provider allowlists with **manual hop-by-hop redirect validation**, streaming byte caps (`20 KB UTF-8` body / `2 MB` `.ics`), dangerous key stripping (`__proto__`, `constructor`, `prototype`), API & PWA Content-Security-Policy headers, safe DOM rendering, and hardened Android WebView (`allowBackup=false`, HTTPS-only, `setAllowFileAccess(false)`).
4. **APK Integrity (SHA-256):** Download exclusively from [GitHub Releases](https://github.com/cuongneo/FrameNeo/releases/latest) or [frameneo.cuongthethoi.com](https://frameneo.cuongthethoi.com) and verify the published SHA-256 checksum.

---

## 📬 Báo cáo lỗ hổng bảo mật / Reporting a Vulnerability

- **GitHub Issues:** [github.com/cuongneo/FrameNeo/issues](https://github.com/cuongneo/FrameNeo/issues)
- **Website / Author:** NeoC ([cuongthethoi.com](https://www.cuongthethoi.com))
