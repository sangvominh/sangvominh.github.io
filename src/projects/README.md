Hình tự vẽ cho dự án nổi bật, dùng khi ảnh chụp không đủ (ví dụ sơ đồ, biểu đồ). Tạo `<id>.tsx` (id lấy trong `src/content/featured.ts`):

```tsx
import type { Shot } from '../content/projects';
const View = () => <div className="draw">...</div>;
export default [{ text: { vi: 'Chú thích', en: 'Caption' }, view: View }] satisfies Shot[];
```

Các hình này hiện trước ảnh trong `shots`.
