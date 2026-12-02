import { vietnamese } from "@content/core/localization";
import { Appearance } from "react-native";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
const vi: Record<string, string> = {
  ...vietnamese,
  "Account Hub": "Account Hub",
  "Content Hub": "Content Hub",
  Accounts: "Tài khoản",
  Emails: "Email",
  Plans: "Gói đăng ký",
  Links: "Liên kết",
  Settings: "Cài đặt",
  Library: "Thư viện",
  Import: "Nhập",
  Queue: "Hàng chờ",
  Channels: "Kênh",
  Lock: "Khóa",
  "Unlock private vault": "Mở kho riêng tư",
  "Unlocking…": "Đang mở…",
  "Search accounts": "Tìm tài khoản",
  "Search library": "Tìm nội dung",
  Favorites: "Yêu thích",
  "All accounts": "Tất cả tài khoản",
  "Recently copied": "Đã sao chép gần đây",
  "All activity": "Tất cả hoạt động",
  All: "Tất cả",
  None: "Không có",
  "Account details": "Chi tiết tài khoản",
  "Display name": "Tên hiển thị",
  Platform: "Nền tảng",
  Username: "Tên người dùng",
  Email: "Email",
  Phone: "Điện thoại",
  "Profile URL": "URL hồ sơ",
  "Linked identity": "Danh tính liên kết",
  "Login method": "Phương thức đăng nhập",
  Status: "Trạng thái",
  Notes: "Ghi chú",
  "Tags, separated by commas": "Nhãn, phân cách bằng dấu phẩy",
  "Custom fields: Label: Value per line":
    "Trường tùy chỉnh: Nhãn: Giá trị trên mỗi dòng",
  Favorite: "Yêu thích",
  Unpinned: "Bỏ ghim",
  "Copy account name": "Sao chép tên tài khoản",
  "Open profile": "Mở hồ sơ",
  "Delete account": "Xóa tài khoản",
  "Save changes": "Lưu thay đổi",
  "Saving…": "Đang lưu…",
  Close: "Đóng",
  "Email identity": "Danh tính email",
  "Identity name": "Tên danh tính",
  "Recovery identity": "Danh tính khôi phục",
  Subscription: "Gói đăng ký",
  "Plan name": "Tên gói",
  Amount: "Số tiền",
  "Renewal date (YYYY-MM-DD)": "Ngày gia hạn (YYYY-MM-DD)",
  "Shared accounts": "Tài khoản dùng chung",
  "Connect accounts": "Liên kết tài khoản",
  "Remove link": "Xóa liên kết",
  Delete: "Xóa",
  "Add account": "Thêm tài khoản",
  "Add identity": "Thêm danh tính",
  "Add plan": "Thêm gói",
  "Your private directory": "Danh bạ riêng tư",
  "Encrypted backup": "Sao lưu mã hóa",
  "Restore backup": "Khôi phục bản sao",
  "Import accounts": "Nhập tài khoản",
  "Import CSV / JSON / Keep note": "Nhập CSV / JSON / ghi chú Keep",
  "Refresh renewal reminders": "Cập nhật nhắc gia hạn",
  "Backup passphrase": "Mật khẩu sao lưu",
  "Confirm passphrase": "Xác nhận mật khẩu",
  "Encrypt & share backup": "Mã hóa & chia sẻ bản sao",
  "Choose file & restore": "Chọn tệp & khôi phục",
  Appearance: "Giao diện",
  System: "Hệ thống",
  Light: "Sáng",
  Dark: "Tối",
  Language: "Ngôn ngữ",
  English: "English",
  "Tiếng Việt": "Tiếng Việt",
  "Your content, ready to publish.": "Nội dung của bạn, sẵn sàng đăng.",
  "Make room for your next idea": "Dành chỗ cho ý tưởng tiếp theo",
  "Import matching videos and captions to build your library.":
    "Nhập video và chú thích cùng tên để tạo thư viện.",
  "Import content": "Nhập nội dung",
  "Choose files": "Chọn tệp",
  "Choose folder": "Chọn thư mục",
  "Save selected content": "Lưu nội dung đã chọn",
  "Importing…": "Đang nhập…",
  Media: "Tệp phương tiện",
  Caption: "Chú thích",
  "No channel": "Chưa chọn kênh",
  "Copy caption": "Sao chép chú thích",
  "Open details": "Xem chi tiết",
  "Content details": "Chi tiết nội dung",
  Title: "Tiêu đề",
  "Copy caption & share video": "Sao chép chú thích & chia sẻ video",
  "Mark as published": "Đánh dấu đã đăng",
  "Edit / schedule": "Sửa / lên lịch",
  "Schedule (e.g. 2026-12-05T10:00)": "Lịch đăng (ví dụ 2026-12-05T10:00)",
  "Scheduling prepares your queue; posting stays manual.":
    "Lịch đăng giúp sắp xếp hàng chờ; bạn vẫn tự đăng bài.",
  "Use a caption template": "Dùng mẫu chú thích",
  "Relink media": "Liên kết lại tệp",
  "Delete content": "Xóa nội dung",
  "Channel details": "Chi tiết kênh",
  "Channel name": "Tên kênh",
  "Add channel": "Thêm kênh",
  "Edit channel": "Chỉnh sửa kênh",
  "Publication details": "Chi tiết bài đăng",
  "Published post URL (optional)": "URL bài đăng (tùy chọn)",
  "Confirm published": "Xác nhận đã đăng",
  "Your local workspace": "Không gian cục bộ",
  "Complete library backup": "Sao lưu toàn bộ thư viện",
  "Share complete backup": "Chia sẻ bản sao lưu toàn bộ",
  "Restore complete backup": "Khôi phục bản sao lưu toàn bộ",
  "Complete backup restored": "Đã khôi phục toàn bộ bản sao lưu",
  "Stream media, captions, channels and publishing history into one ZIP. Backups are not encrypted. Limits: 1 GB media, 250 MB per file, 499 files, 10 MB metadata.":
    "Đóng gói media, chú thích, kênh và lịch sử đăng thành ZIP mà không nạp toàn bộ media vào RAM. Bản sao không được mã hóa. Giới hạn: 1 GB media, 250 MB mỗi tệp, 499 tệp, 10 MB siêu dữ liệu.",
  "Restores verify every media file before saving. Reconnect source folders on this device after restoring.":
    "Kiểm tra từng tệp media trước khi lưu. Kết nối lại thư mục nguồn trên thiết bị này sau khi khôi phục.",
  "Export metadata backup": "Xuất bản sao siêu dữ liệu",
  "Restore metadata backup": "Khôi phục siêu dữ liệu",
  "Refresh publishing reminders": "Cập nhật nhắc đăng bài",
  "Clean unused media": "Dọn tệp không sử dụng",
  "Caption templates": "Mẫu chú thích",
  "Caption template": "Mẫu chú thích",
  "Add template": "Thêm mẫu",
  "Edit template": "Chỉnh sửa mẫu",
  "Template name": "Tên mẫu",
  "Template text": "Nội dung mẫu",
  ready: "sẵn sàng",
  draft: "bản nháp",
  archived: "lưu trữ",
  active: "hoạt động",
  inactive: "ngừng hoạt động",
  restricted: "hạn chế",
  pending: "chờ đăng",
  scheduled: "đã lên lịch",
  published: "đã đăng",
  monthly: "hàng tháng",
  yearly: "hàng năm",
};
export function useDevicePreferences(namespace: string) {
  const [theme, setThemeState] = useState("system"),
    [language, setLanguageState] = useState("en");
  useEffect(() => {
    let active = true;
    SecureStore.getItemAsync(namespace + ".preferences")
      .then((raw) => {
        if (!active || !raw) return;
        const v = JSON.parse(raw);
        if (["system", "light", "dark"].includes(v.theme)) {
          setThemeState(v.theme);
          Appearance.setColorScheme(
            v.theme === "system" ? "unspecified" : v.theme,
          );
        }
        if (["en", "vi"].includes(v.language)) setLanguageState(v.language);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [namespace]);
  function save(nextTheme: string, nextLanguage: string) {
    void SecureStore.setItemAsync(
      namespace + ".preferences",
      JSON.stringify({ theme: nextTheme, language: nextLanguage }),
    );
  }
  function setTheme(value: string) {
    if (!["system", "light", "dark"].includes(value)) return;
    setThemeState(value);
    Appearance.setColorScheme(
      value === "system" ? "unspecified" : (value as "light" | "dark"),
    );
    save(value, language);
  }
  function setLanguage(value: string) {
    if (!["en", "vi"].includes(value)) return;
    setLanguageState(value);
    save(theme, value);
  }
  return {
    theme,
    setTheme,
    language,
    setLanguage,
    t: (s: string) => (language === "vi" ? (vi[s] ?? s) : s),
  };
}
