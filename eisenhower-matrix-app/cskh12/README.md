# Hướng dẫn Cài đặt & Đẩy lên GitHub

Dự án đã được tạo tại: `C:\Users\Kim Ngan\.gemini\antigravity\scratch\eisenhower-matrix-app`

Do máy tính của bạn chưa có **Node.js** và **Git**, bạn cần làm theo các bước sau để chạy ứng dụng và đẩy nó lên GitHub.

## Bước 1: Cài đặt công cụ
1. Tải và cài đặt **Node.js** (chọn bản LTS): [https://nodejs.org/](https://nodejs.org/)
2. Tải và cài đặt **Git**: [https://git-scm.com/downloads](https://git-scm.com/downloads)
3. **Quan trọng**: Sau khi cài xong, hãy khởi động lại máy tính (hoặc tắt bật lại Terminal) để hệ thống nhận diện công cụ.

## Bước 2: Cài đặt thư viện và Chạy thử
Mở Terminal (PowerShell hoặc Command Prompt) và chạy lần lượt các lệnh sau:

```powershell
cd "C:\Users\Kim Ngan\.gemini\antigravity\scratch\eisenhower-matrix-app"
npm install
npm run dev
```
Sau đó truy cập `http://localhost:5173` để xem ứng dụng.

## Bước 3: Đẩy lên GitHub
Để đẩy code lên kho chứa `https://github.com/nguyentkimngan1996-svg/cskh1.git`, hãy chạy các lệnh sau trong Terminal (vẫn tại thư mục dự án):

```powershell
git init
git add .
git commit -m "Initial commit: Eisenhower Matrix App"
git branch -M main
git remote add origin https://github.com/nguyentkimngan1996-svg/cskh1.git
git push -u origin main
```

Lưu ý: Nếu GitHub yêu cầu đăng nhập, hãy làm theo hướng dẫn trên màn hình.
