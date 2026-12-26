import type { MainProject } from './projects';
import type { Text } from '../i18n';

// Ảnh:        để trong public/shots, ghi tên file ở đây.
// Màn hình của dự án nổi bật: mỗi dòng trong shots là một hình, text là chú thích. Đổi thứ tự dòng là đổi thứ tự xem.
// Hình tự vẽ: tạo src/projects/<id>.tsx xuất một danh sách Shot, hiện trước các ảnh trong shots.
//
// Sửa chữ của một dự án nổi bật: tìm id của nó trong MAIN rồi sửa giữa hai dấu nháy.
//   name   tên dự án
//   what   đây là gì
//   points điểm kỹ thuật          facts  quy mô, thời gian, số người, công nghệ
// vi là tiếng Việt, en là tiếng Anh. Trong chữ có dấu nháy đơn thì viết là \'
const SIZE: Text = { vi: 'Quy mô', en: 'Size' };
const TIME: Text = { vi: 'Thời gian', en: 'Timeline' };
const TEAM: Text = { vi: 'Thực hiện', en: 'Team' };

// Thời gian và số người lấy từ lịch sử commit trên GitHub (xem ngày 25/12/2026).
export const MAIN: MainProject[] = [
  {
    id: 'restaurant', repo: 'restaurant-management-system', live: 'https://restaurant-management-system-sable-one.vercel.app',
    // Ảnh chụp từ nhánh develop, dữ liệu mẫu trong thư mục data-test của repo.
    shots: [
      { text: { vi: 'Sơ đồ nhà hàng theo từng tầng, thấy ngay khu nào đang có khách', en: 'The restaurant floor by floor, showing which areas have guests' }, web: 'rest-floor.webp' },
      { text: { vi: 'Khách quét mã tại bàn, chọn món và theo dõi đơn trên điện thoại', en: 'Guests scan the table code, order and follow it on their phone' }, phones: ['rest-m-menu.webp', 'rest-m-dish.webp', 'rest-m-order.webp'] },
      { text: { vi: 'Nhân viên duyệt đơn khách gửi', en: 'Staff approve the orders guests send' }, web: 'rest-orders.webp' },
      { text: { vi: 'Sơ đồ bàn trong một khu', en: 'Table plan of one area' }, web: 'rest-area.webp' },
      { text: { vi: 'Gọi món và tính tiền cho một bàn', en: 'Ordering and billing for a table' }, web: 'rest-pos.webp' },
      { text: { vi: 'Mã QR riêng cho từng bàn', en: 'A QR code for every table' }, web: 'rest-qr.webp' },
      { text: { vi: 'Kho: tồn nguyên liệu, cảnh báo sắp hết hạn', en: 'Warehouse: ingredient stock with expiry warnings' }, web: 'rest-stock.webp' },
      { text: { vi: 'Bếp: các lệnh chế biến', en: 'Kitchen: cooking orders' }, web: 'rest-kitchen.webp' },
      { text: { vi: 'Phiếu chuyển món từ kho sang cửa hàng', en: 'Food transfers from warehouse to store' }, web: 'rest-out.webp' },
      { text: { vi: 'Khuyến mãi và voucher', en: 'Promotions and vouchers' }, web: 'rest-promo.webp' },
      { text: { vi: 'Báo cáo thu, chi và lợi nhuận', en: 'Income, cost and profit report' }, web: 'rest-report.webp' },
      { text: { vi: 'Quản trị: bảng lương nhân viên', en: 'Admin: staff payroll' }, web: 'rest-pay.webp' },
      { text: { vi: 'Quản trị: thống kê toàn hệ thống', en: 'Admin: system-wide statistics' }, web: 'rest-areport.webp' },
    ],
    name: { vi: "Quản lý nhà hàng", en: "Restaurant management" },
    what: { vi: "Hệ thống quản lý kho, bếp và bán hàng cho nhà hàng chế biến theo kế hoạch, kèm web và ứng dụng đặt món cho khách.", en: "Inventory, kitchen and sales management for batch cooking, with web and mobile ordering." },
    points: [
      { vi: "Tách hai luồng nhập kho để hàng mua sẵn không phải qua lệnh chế biến.", en: "Separate intake paths let purchased goods bypass production orders." },
      { vi: "Đối chiếu nguyên liệu thực dùng với định mức công thức, chỉ nhập kho số phần đạt nghiệm thu.", en: "Track actual ingredient use against recipe quantities and stock only accepted servings." },
      { vi: "Ưu tiên xuất lô còn hạn gần ngày hết hạn nhất theo nguyên tắc FEFO.", en: "Use FEFO to issue the earliest expiring eligible batch first." },
      { vi: "Ghi nhận bàn giao bằng hai thay đổi tồn kho đối ứng, không tính thành doanh thu.", en: "Record transfers as paired stock movements without counting them as revenue." },
      { vi: "Giữ món khi xác nhận, chỉ giữ thêm phần gọi mới và trừ tồn cửa hàng khi thanh toán.", en: "Reserve confirmed items, reserve only additions on repeat orders and deduct store stock at payment." },
    ],
    stack: ["NestJS","Next.js","Expo","Prisma","PostgreSQL"],
    facts: [
      { label: SIZE, value: { vi: "141 API · 55 bảng", en: "141 endpoints · 55 tables" } },
      { label: TIME, value: '09–12/2026' },
      { label: TEAM, value: { vi: 'Nhóm 5 người', en: 'Team of 5' } },
    ],
  },
  {
    // Repo app-CAND để private nên không gắn link.
    id: 'cand',
    shots: [
      { text: { vi: 'Web duyệt đơn cho cán bộ và app gửi đơn cho đoàn viên', en: 'Officers approve on the web, members apply in the app' }, web: 'cand-transfers.webp', phones: ['cand-form.webp'] },
      { text: { vi: 'Xem và duyệt một đơn chuyển đơn vị', en: 'Reviewing a transfer request' }, web: 'cand-approve.webp' },
      { text: { vi: 'Trên app: hồ sơ, mã QR định danh, thông báo', en: 'In the app: profile, QR identity code, notices' }, phones: ['cand-profile.webp', 'cand-qr.webp', 'cand-mail.webp'] },
      { text: { vi: 'Sơ đồ tổ chức các đơn vị', en: 'How the units are organised' }, web: 'cand-units.webp' },
      { text: { vi: 'Quản lý tài khoản và phân quyền', en: 'Accounts and access rights' }, web: 'cand-accounts.webp' },
      { text: { vi: 'Đăng nhập bằng mật khẩu và mã gửi qua email', en: 'Signing in with a password and an emailed code' }, web: 'cand-login.webp', phones: ['cand-otp.webp'] },
    ],
    name: { vi: "CAND — Hệ thống Quản lý Đoàn viên", en: "CAND — Youth Union Member Management" },
    what: { vi: "Ứng dụng di động và trang quản trị dùng chung API để quản lý hồ sơ, cơ cấu tổ chức và chuyển sinh hoạt Đoàn.", en: "A mobile app and admin portal share an API for member records, organisational units and transfers." },
    points: [
      { vi: "Dùng chung API Spring Boot cho React và Flutter để tập trung xử lý quy tắc nghiệp vụ.", en: "Centralise business rules in one Spring Boot API shared by React and Flutter." },
      { vi: "Phân quyền theo ba vai trò và kiểm tra đơn vị phụ trách khi duyệt hồ sơ.", en: "Combine three access roles with unit checks for transfer approvals." },
      { vi: "Chỉ cấp JWT sau khi xác minh cả mật khẩu và mã OTP gửi qua email.", en: "Issue a JWT only after password and email OTP verification." },
      { vi: "Ràng buộc thứ tự duyệt hai cấp để nơi nhận không thể duyệt trước nơi chuyển đi.", en: "Enforce approval order so the receiving unit cannot approve before the sending unit." },
      { vi: "Cập nhật đơn vị và ghi lịch sử trong cùng giao dịch để tránh lệch hồ sơ khi có lỗi.", en: "Update membership and transfer history in one transaction to prevent partial writes." },
    ],
    stack: ["Spring Boot","React","Flutter","PostgreSQL"],
    facts: [
      { label: SIZE, value: { vi: "23 API", en: "23 endpoints" } },
      { label: TIME, value: '03–11/2026' },
      { label: TEAM, value: { vi: 'Nhóm 7 người', en: 'Team of 7' } },
    ],
  },
  {
    // Hình pipeline và biểu đồ của dự án này nằm ở src/projects/tlc.tsx.
    id: 'tlc', repo: 'nyc-taxi-spark-analysis',
    shots: [{ text: { vi: 'Spark UI: các bước của một truy vấn thật', en: 'Spark UI: the steps of a real query' }, web: 'tlc-spark.webp' }],
    name: { vi: "Phân tích & Khai phá Dữ liệu NYC Yellow Taxi 2023", en: "NYC Yellow Taxi 2023 Data Analysis & Mining" },
    what: { vi: "Phân tích 37,1 triệu chuyến taxi qua 7 nhóm chỉ số về giờ đón khách, khu vực và tuyến đường.", en: "Analysis of 37.1 million trips across seven metrics covering pickup times, zones and routes." },
    points: [
      { vi: "Lọc theo thời điểm đón thực tế để loại chuyến lệch tháng trước khi tính chỉ số theo ngày.", en: "Filter by actual pickup time to exclude out-of-month trips from daily metrics." },
      { vi: "Phân vùng Parquet theo tháng và chỉ đọc các cột cần cho từng truy vấn.", en: "Partition Parquet by month and read only the columns each query needs." },
      { vi: "Lưu dữ liệu đã làm sạch trong RAM để 7 truy vấn dùng lại cùng một tập dữ liệu.", en: "Cache the cleaned dataset in memory for reuse across seven queries." },
      { vi: "Dùng K-means phân 243 khu vực thành 3 nhóm theo đặc điểm chuyến đi.", en: "Cluster 243 zones into three groups by trip characteristics using K-means." },
      { vi: "Với dữ liệu cả năm, Spark mất 15,78 giây khi chưa dùng cache, Pandas mất 33,22 giây. Phép đo loại trừ thời gian khởi động Spark.", en: "On the full year, uncached Spark took 15.78 seconds versus 33.22 for Pandas, excluding Spark startup." },
    ],
    stack: ["Apache Spark","Python","Docker"],
    facts: [
      { label: TIME, value: '11–12/2026' },
      { label: TEAM, value: { vi: 'Đồ án nhóm', en: 'Group coursework' } },
    ],
  },
];
