# Prompt Library

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

Prompt Library là ứng dụng local để tìm kiếm, xem trước và sử dụng các prompt
thiết kế slide cho NotebookLM, SlideSpeak và Canva AI. Ứng dụng chạy trực tiếp
trên máy, không cần npm, bundler hoặc cơ sở dữ liệu.

## Tính năng

- Duyệt catalogue prompt theo chủ đề
- Tìm kiếm nhanh theo tên và nội dung
- Xem ảnh tham khảo hoặc giao diện fallback khi ảnh ngoài không tải được
- Sao chép prompt vào clipboard
- Sao chép prompt và mở NotebookLM trong một thao tác
- Canva Pro workflow với brief, định dạng, Brand Kit và biến thể đầu ra
- Tạo prompt Canva riêng bằng AI local
- Đọc PDF làm nguồn nội dung tùy chọn khi tạo prompt
- Giao diện responsive cho desktop, tablet và mobile
- Font và logo được phục vụ local

## Công nghệ

- HTML5, CSS3 và JavaScript thuần
- Python `http.server` cho static server và API local
- Markdown và JSON làm nguồn dữ liệu prompt
- API tương thích OpenAI Responses chạy local cho tính năng AI tùy chọn

## Yêu cầu

- Python 3.10 trở lên
- Trình duyệt web hiện đại
- Linux có `xdg-open` nếu dùng `launch.sh`

Các chức năng đọc, tìm kiếm và sao chép prompt không cần API key. Ảnh preview
được tải từ nguồn ngoài nên cần Internet; nếu không có mạng, ứng dụng tự hiển thị
khung mô phỏng.

## Cài đặt và chạy

```bash
git clone https://github.com/DevOpsLogistics/Prompt-library.git
cd Prompt-library
python3 server.py
```

Mở địa chỉ:

```text
http://127.0.0.1:4173/app/
```

Nếu cổng `4173` đang được sử dụng:

```bash
PROMPT_LIBRARY_PORT=4180 python3 server.py
```

Trên Linux, launcher có thể tự khởi động server và mở trình duyệt:

```bash
chmod +x launch.sh
./launch.sh
```

## Cấu trúc dự án

```text
Prompt-library/
├── app/
│   ├── index.html                    Giao diện ứng dụng
│   ├── styles.css                    Thiết kế responsive
│   ├── app.js                        Trạng thái và logic giao diện
│   ├── parser.js                     Parser catalogue Markdown
│   ├── custom-prompts.js             Metadata và preview tùy chỉnh
│   ├── slidespeak-prompts.json       Catalogue SlideSpeak đã chuẩn hóa
│   └── assets/fonts/                 Font local
├── PROMPTS.md                        Catalogue NotebookLM gốc
├── server.py                         Static server và API tạo prompt
├── launch.sh                         Launcher dành cho Linux
├── THIRD_PARTY_NOTICES.md            Attribution nguồn mở
└── LICENSE                           Giấy phép MIT
```

## Quản lý catalogue

Ứng dụng ghép dữ liệu từ ba nguồn:

1. `PROMPTS.md` chứa các heading, ảnh, code block và source link.
2. `app/parser.js` chuyển Markdown thành danh sách prompt.
3. `app/custom-prompts.js` bổ sung metadata/preview; file JSON bổ sung catalogue
   SlideSpeak.

Khi thêm prompt mới vào `PROMPTS.md`, nên giữ cấu trúc:

````markdown
## Tên prompt

![Ảnh tham khảo](https://example.com/preview.png)

```text
Nội dung prompt...
```

source: https://example.com/original
````

## AI local tùy chọn

Endpoint `POST /api/generate-prompt` tạo prompt Canva từ brief của người dùng.
Server tìm cấu hình theo thứ tự:

1. `COCKPIT_API_KEY` và `COCKPIT_BASE_URL` trong biến môi trường.
2. `~/.antigravity_cockpit/codex_local_access.json`.

Ví dụ:

```bash
export COCKPIT_BASE_URL=http://127.0.0.1:PORT/v1
export COCKPIT_API_KEY=YOUR_LOCAL_API_KEY
export COCKPIT_MODEL=gpt-5.6-sol
python3 server.py
```

Vì lý do an toàn, backend chỉ chấp nhận API base URL dùng loopback
(`localhost`, `127.0.0.1` hoặc `::1`) và server chỉ lắng nghe tại
`127.0.0.1:4173`.

## API

| Phương thức | Endpoint | Mục đích |
| --- | --- | --- |
| `GET` | `/app/` | Tải giao diện Prompt Library |
| `POST` | `/api/generate-prompt` | Tạo prompt Canva bằng AI local |

PDF được gửi trực tiếp đến API local theo yêu cầu của người dùng, không được
ghi xuống ổ đĩa bởi server này. Giới hạn backend là 45 MB; giao diện hiện giới
hạn file chọn ở mức 20 MB.

## Kiểm tra source

```bash
python3 -m py_compile server.py
python3 -m json.tool app/slidespeak-prompts.json >/dev/null
node --check app/parser.js
node --check app/custom-prompts.js
node --check app/app.js
```

Node.js chỉ cần cho kiểm tra cú pháp JavaScript, không bắt buộc để chạy ứng
dụng.

## Bảo mật và riêng tư

- Không commit API key, token hoặc tài liệu PDF riêng tư.
- Không bind server ra mạng công cộng nếu chưa bổ sung xác thực.
- File PDF tùy chọn chỉ được gửi khi người dùng chủ động bấm tạo bằng AI.
- Kiểm tra quyền sử dụng đối với ảnh và nội dung được liên kết từ nguồn ngoài.

## Attribution và giấy phép

Phần mềm được phát hành theo [MIT License](LICENSE). Catalogue được xây dựng từ
[Awesome NotebookLM Templates](https://github.com/serenakeyitan/awesome-notebookLM-prompts)
và [SlideSpeak Presentation Design Prompts](https://github.com/SlideSpeak/presentation-design-prompts).
Thông tin chi tiết nằm trong [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Ảnh, bài đăng, nhãn hiệu và nội dung bên thứ ba được liên kết trong catalogue
vẫn thuộc quyền của chủ sở hữu tương ứng; MIT License không tự động cấp lại
quyền đối với các tài sản đó.
