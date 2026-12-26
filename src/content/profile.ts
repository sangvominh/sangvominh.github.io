import type { Text } from '../i18n';

export const profile = {
  name: 'Võ Minh Sang',
  role: { vi: 'Lập trình viên web fullstack', en: 'Full-stack web developer' } as Text,
  /** Vài câu tự giới thiệu, hiện ngay dưới tên. */
  about: {
    vi: 'Mình là một Full-stack Web Developer, hiện đang là sinh viên năm cuối ngành Công nghệ thông tin tại Đại học Sài\u00a0Gòn. Mình yêu thích việc xây dựng những ứng dụng web có giao diện trực quan, hiệu năng tốt và khả năng mở rộng.',
    en: 'I’m a full-stack web developer and a final-year Information Technology student at Saigon University. I enjoy building intuitive web applications that perform well and scale as they grow.',
  } as Text,

  portrait: './ao-polo_avatar-vuong.webp',
  contacts: {
    Email: 'mailto:sang@minhsangdev.cv',
    GitHub: 'https://github.com/sangvominh',
    LinkedIn: 'https://www.linkedin.com/in/sang-vo-minh/',
    Facebook: 'https://www.facebook.com/msminhsang',
  },
  /** Nút Zalo mở thẻ QR. link là địa chỉ nằm trong mã, qr là ảnh trong public/. */
  zalo: { link: 'https://zaloapp.com/qr/p/1pwb8ezfybui4', qr: './zalo-qr.webp' },
};

const one = (files: Record<string, string>): string | undefined => Object.values(files)[0];

const cvEn = one(import.meta.glob<string>('./cv.pdf', { eager: true, query: '?url&no-inline', import: 'default' }));
const cvVi = one(import.meta.glob<string>('./cv-vi.pdf', { eager: true, query: '?url&no-inline', import: 'default' }));
// CV theo ngôn ngữ của trang. Thiếu một bản thì dùng bản còn lại, thiếu cả hai thì nút CV mở email yêu cầu CV.
export const cvUrls = { vi: cvVi ?? cvEn, en: cvEn ?? cvVi };

export const mail = profile.contacts.Email;
