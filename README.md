# Portfolio của Võ Minh Sang

Trang portfolio song ngữ Việt - Anh, tất cả nằm trên một trang.

```bash
npm install
npm run dev      # chạy trên máy
npm test
npm run build    # ra thư mục dist/
```

## Sửa nội dung

Sửa cả `vi` và `en` nếu có. Giữ nguyên `id` khi đổi tên dự án.

| Muốn | Làm |
|---|---|
| Tên, nghề nghiệp, giới thiệu, liên hệ | `src/content/profile.ts` → `name`, `role`, `about`, `contacts`. GitHub cũng là địa chỉ gốc cho các repo. |
| Zalo | `zalo` trong `src/content/profile.ts`: `link` và ảnh mã QR trong `public/` |
| Ảnh chân dung | Đặt ảnh trong `public/`, sửa `portrait` trong `src/content/profile.ts` |
| Lời chào và nút Hero | `src/sections/hero/Hero.tsx` |
| Header: mạng xã hội, ngôn ngữ, sáng tối | `src/sections/hero/Navigation.tsx` |
| Tiêu đề hai phần dự án | `src/sections/featured/FeaturedProjects.tsx` và `src/sections/catalog/ProjectCatalog.tsx` |
| Tên tab, lời ghi chú và dự án trong tab | `src/content/catalog.ts` → `name`, `note`, `items`. Trong mỗi dự án, sửa `what`, `tags`, `shot`, `live` và `repo` (tên repo). |
| Dự án tiêu biểu | `src/content/featured.ts` |
| Danh mục và các tab | `src/content/catalog.ts` |
| Ẩn dự án | Thêm `hidden: true` vào dòng đó |
| Thêm nhóm ở phần dự án khác | Thêm một mục `{ look, name, items }` vào `MORE`. `look` là `list` (danh sách) hoặc `gallery` (ảnh lớn, ảnh khổ 16:10) |
| Đổi thứ tự | Đổi chỗ dòng |
| Đưa lên hoặc bỏ khỏi phần nổi bật | Chuyển dòng giữa `MAIN` và `MORE` |
| Sửa phần thuyết minh dự án nổi bật | Các dòng `what`, `points`, `stack`, `facts` trong `src/content/featured.ts` |
| Thêm, bớt, đổi thứ tự hình của dự án nổi bật | Chép ảnh vào `public/shots`, thêm hoặc xóa dòng trong `shots` của dự án: `web` là ảnh ngang 16:10, `phones` là ảnh điện thoại |
| Thay ảnh dự án | Chép ảnh vào `public/shots`, ghi tên file vào dòng của dự án |
| Vẽ hình bằng code (như pipeline taxi) | Sửa `src/projects/<id>.tsx`, xem `src/projects/README.md` |
| Cập nhật CV | Chép đè `src/content/cv.pdf` (tiếng Anh, địa chỉ `/cv.pdf`) và `src/content/cv-vi.pdf` (tiếng Việt, địa chỉ `/cv-vi.pdf`). Nút CV mở bản theo ngôn ngữ của trang. |
| Đổi mã đo lượt xem | Mã `GTM-...` trong `index.html`. Các việc được đo và tên sự kiện nằm ở `src/analytics.ts`. |
| Đổi màu, chữ | Đầu file `src/styles/base.css` |

Đẩy lên nhánh `main` thì GitHub Actions tự test, build và đưa lên GitHub Pages (Settings > Pages > Source: GitHub Actions).

Bản phụ ở https://minhsangdev.cv chạy trên Cloudflare Workers, cấu hình trong `wrangler.jsonc`. Thẻ `canonical` trong `index.html` trỏ về trang chính.

## Cấu trúc giao diện

- `src/App.tsx` sắp xếp các phần trên trang.
- `src/sections/` gồm `hero`, `featured` và `catalog`. CSS nằm cạnh component tương ứng.
- `src/components/` chứa liên kết, nhãn công nghệ và trình xem ảnh dùng chung.
- `src/content/projects.ts` định nghĩa kiểu dữ liệu và cách ghép ảnh. Đặt `hidden: true` để ẩn một dự án trong file dữ liệu tương ứng.
- `src/styles.css` quy định thứ tự nạp CSS. Màu sáng và tối nằm trong `src/styles/base.css`.
