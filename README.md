# Notes App

Một ứng dụng ghi chú đơn giản được xây dựng bằng **React + Vite**.  
Ứng dụng cho phép bạn tạo, chỉnh sửa, xóa và lưu trữ ghi chú trực tiếp trong **LocalStorage**, hỗ trợ hoạt động **offline**.

## Tính năng

- Tạo note mới với nội dung tùy ý
- Chỉnh sửa note đã có
- Xóa note khi không cần nữa
- Tự động lưu vào LocalStorage -> dữ liệu không mất khi reload trang
- Toolbar cơ bản: Bold, Italic, Underline, List
- Hiển thị preview: chỉ lấy dòng đầu tiên của note làm tiêu đề trong danh sách

## Công nghệ

- React + Vite
- CSS
- localStorage

## Cấu trúc thư mục

notes-app/
│── src/
│ ├── App.jsx
│ ├── NoteEditor.jsx
│ ├── NoteList.jsx
│ ├── index.css
│ └── main.jsx
│── index.html
│── package.json
│── README.md

## Cài đặt & chạy

```bash
git clone https://github.com/lamthu256/notes-app.git
cd notes-app
npm install
npm run dev

```

## Hướng dẫn sử dụng

- Gõ ghi chú vào khung soạn thảo
- Dùng toolbar để định dạng (B, I, U, List)
- Nhấn Add Note để lưu
- Danh sách bên dưới hiển thị ghi chú:
  - Click vào để chỉnh sửa
  - Nhấn Delete để xóa

## Tác giả

- Tên: Trần Thị Lâm Thư
- Mã sinh viên: 22IT295
- Lớp: 22SE1
