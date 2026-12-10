/**
 * CẤU HÌNH HỆ THỐNG THU BÀI HỌC SINH
 * ---------------------------------------------------------
 * Thầy/Cô chỉ cần dán đường link Web App (/exec) lấy từ
 * Google Apps Script vào giữa hai dấu nháy kép ở dòng dưới đây.
 */
window.SYSTEM_CONFIG = {
  // Ví dụ: "https://script.google.com/macros/s/AKfycbx.../exec"
  WEB_APP_URL: "https://script.google.com/macros/s/AKfycbx5E5JqXNAQR0bTJtFkEOxjLR-T5bZwAXQaQLO5i2clHl-sXGTUAA9kB0nHvl8wGORT/exec",

  // Tên hiển thị mặc định khi chưa tải được từ Google Sheets
  SYSTEM_NAME: "Hệ Thống Thu Bài Làm Học Sinh",

  // Dung lượng tối đa cho phép sau khi tự động nén (MB mỗi ảnh)
  MAX_IMAGE_SIZE_MB: 4,

  // Chiều rộng/cao tối đa mặc định khi nén ảnh trên điện thoại (px)
  // 1800px giúp chữ viết tay cực nét mà dung lượng chỉ ~200-350KB
  IMAGE_MAX_DIMENSION: 1800,
  IMAGE_JPEG_QUALITY: 0.84,

  // Số ảnh tối đa mỗi lần nộp
  MAX_FILES_PER_SUBMIT: 12
};
