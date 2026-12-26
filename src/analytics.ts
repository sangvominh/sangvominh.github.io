// Sự kiện gửi tới Google Analytics. Lượt xem trang, thời gian ở lại, cuộn trang, link ra ngoài và mở PDF do Google tự đo.
// Mỗi việc một tên riêng, để đọc được ngay trong báo cáo Sự kiện mà không cần khai báo thêm trong Google Analytics.
//   cv_open_vi, cv_open_en         mở CV
//   cv_read_...                    thời gian từ lúc mở CV tới lúc quay lại trang (chỉ đo được khi người xem quay lại)
//   project_view_<id>              dừng ở một dự án nổi bật từ 3 giây
//   contact_email, email_copy, zalo_open, language_vi, language_en
const TAG = 'G-ZQ8WN56657';
type Gtag = (command: 'event', name: string, params: Record<string, string>) => void;

/** Chạy trên máy thì gtag không có, nên không gửi gì. */
export function track(name: string) {
  (window as { gtag?: Gtag }).gtag?.('event', name, { send_to: TAG });
}

/** Gọi khi bấm mở CV: ghi lượt mở, rồi đo thời gian tab này bị che cho tới khi người xem quay lại. */
export function trackCv(lang: string) {
  track(`cv_open_${lang}`);
  let left = 0;
  const change = () => {
    if (document.hidden) { left = Date.now(); return; }
    if (!left) return;
    document.removeEventListener('visibilitychange', change);
    const seconds = (Date.now() - left) / 1000;
    track(seconds < 10 ? 'cv_read_under_10s' : seconds < 60 ? 'cv_read_10_to_60s' : 'cv_read_over_60s');
  };
  document.addEventListener('visibilitychange', change);
}

/** Ghi một lần khi dự án nằm giữa màn hình từ 3 giây. Trả về hàm dọn dẹp. */
export function trackProject(el: Element, id: string) {
  let timer = 0;
  const watch = new IntersectionObserver(([e]) => {
    clearTimeout(timer);
    if (e.isIntersecting) timer = window.setTimeout(() => { watch.disconnect(); track(`project_view_${id}`); }, 3000);
  }, { rootMargin: '-50% 0px -50% 0px' });
  watch.observe(el);
  return () => { clearTimeout(timer); watch.disconnect(); };
}
