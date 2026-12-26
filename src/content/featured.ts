import type { MainProject } from './projects';
import type { Text } from '../i18n';

// Ảnh:        để trong public/shots, ghi tên file ở đây.
// Màn hình của dự án nổi bật: mỗi dòng trong shots là một hình, text là chú thích. Đổi thứ tự dòng là đổi thứ tự xem.
// Hình tự vẽ: tạo src/projects/<id>.tsx xuất một danh sách Shot, hiện trước các ảnh trong shots.
//
// Sửa chữ của một dự án nổi bật: tìm id của nó trong MAIN rồi sửa giữa hai dấu nháy.
//   name   tên dự án
//   what   đây là gì
//   points điểm kỹ thuật          facts  vai trò, quy mô, thời gian, số người
// vi là tiếng Việt, en là tiếng Anh. Trong chữ có dấu nháy đơn thì viết là \'
const SIZE: Text = { vi: 'Quy mô', en: 'Size' };
const TIME: Text = { vi: 'Thời gian', en: 'Timeline' };
const ROLE: Text = { vi: 'Vai trò', en: 'Role' };
const TEAM: Text = { vi: 'Thực hiện', en: 'Team' };

// Thời gian và số người của nhà hàng, TLC lấy từ lịch sử commit (xem ngày 25/12/2026). CAND theo CV.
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
    name: { vi: "Hệ thống quản lý nhà hàng", en: "Restaurant Management System" },
    what: { vi: "Nền tảng quản lý nhà hàng tích hợp quản lý kho, sản xuất, bán hàng POS và đặt món QR trên web và di động.", en: "An integrated restaurant management platform for inventory, production, POS and QR ordering across web and mobile." },
    points: [
      { vi: "Thiết kế kiến trúc Backend gồm 6 module nghiệp vụ, phục vụ nhiều ứng dụng Frontend.", en: "Designed a modular backend with 6 business modules serving multiple frontend applications." },
      { vi: "Kết hợp Advisory Locks và Optimistic Locking để ngăn bán vượt tồn và thanh toán trùng.", en: "Combined advisory locks and optimistic locking to prevent overselling and duplicate payments." },
      { vi: "Xây dựng cơ chế xác thực bằng scrypt và phân quyền theo vai trò RBAC.", en: "Implemented scrypt-based authentication and role-based access control (RBAC)." },
      { vi: "Tự động phân bổ tồn kho theo FEFO và kiểm soát tiêu hao nguyên liệu theo định mức BOM.", en: "Automated FEFO inventory allocation and tracked ingredient consumption against BOM standards." },
    ],
    stack: ["TypeScript", "NestJS", "Prisma", "PostgreSQL", "Docker", "Vitest"],
    facts: [
      { label: ROLE, value: { vi: 'Trưởng nhóm & Lập trình viên Full-stack', en: 'Team Lead & Full-stack Developer' } },
      { label: SIZE, value: { vi: "141 API · 55 bảng", en: "141 endpoints · 55 tables" } },
      { label: TIME, value: '09–12/2026' },
      { label: TEAM, value: { vi: 'Nhóm 5 người', en: 'Team of 5' } },
    ],
  },
  {
    // Mã nguồn không công khai: được nhắc tới và dùng hình, không gắn link GitHub.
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
    what: { vi: "Ứng dụng di động đa nền tảng cho Đoàn Thanh niên Công an nhân dân, kèm trang quản trị để duyệt hồ sơ và chuyển sinh hoạt Đoàn.", en: "A cross-platform mobile app for the Vietnam People's Public Security Youth Union, with an admin portal for member records and transfers." },
    points: [
      { vi: "Dẫn dắt nhóm Frontend trong dự án 14 thành viên để xây dựng ứng dụng di động đa nền tảng.", en: "Led the frontend development team in a 14-member project to build a cross-platform mobile application." },
      { vi: "Phân công công việc Frontend, review phần triển khai và giữ giao diện nhất quán trên toàn ứng dụng.", en: "Coordinated frontend task assignments, reviewed implementations and maintained a consistent user interface." },
      { vi: "Hệ thống phân quyền theo ba vai trò và kiểm tra đơn vị phụ trách khi duyệt hồ sơ.", en: "The system combines three access roles with unit checks for transfer approvals." },
      { vi: "Đăng nhập hai bước bằng mật khẩu và mã OTP gửi qua email.", en: "Two-step sign-in with a password and an emailed OTP." },
      { vi: "Đơn chuyển sinh hoạt được duyệt hai cấp: nơi chuyển đi trước, nơi nhận sau.", en: "Transfers need two approvals: the sending unit first, then the receiving unit." },
    ],
    stack: ["Flutter", "Dart", "React", "Spring Boot", "PostgreSQL"],
    facts: [
      { label: ROLE, value: { vi: 'Trưởng nhóm Frontend', en: 'Frontend Team Lead' } },
      { label: TIME, value: '04–06/2026' },
      { label: TEAM, value: { vi: 'Dự án 14 người', en: '14-member project' } },
    ],
  },
  {
    // Hình pipeline và biểu đồ của dự án này nằm ở src/projects/tlc.tsx.
    id: 'tlc', repo: 'nyc-taxi-spark-analysis',
    shots: [{ text: { vi: 'Spark UI: các bước của một truy vấn thật', en: 'Spark UI: the steps of a real query' }, web: 'tlc-spark.webp' }],
    name: { vi: "Phân tích dữ liệu NYC Yellow Taxi", en: "NYC Yellow Taxi Analytics Pipeline" },
    what: { vi: "Pipeline xử lý và phân tích hơn 38 triệu bản ghi taxi New York, kết hợp xử lý dữ liệu phân tán và Machine Learning.", en: "A distributed data pipeline processing and analyzing over 38 million NYC taxi records using distributed computing and machine learning." },
    points: [
      { vi: "Thiết kế Spark Cluster trên Docker và tự động hóa toàn bộ pipeline bằng một lệnh.", en: "Designed a Docker-based Spark cluster with single-command pipeline automation." },
      { vi: "Xử lý Schema Drift, loại bỏ 1,17 triệu bản ghi không hợp lệ và phân vùng dữ liệu Parquet theo tháng.", en: "Resolved schema drift, filtered out 1.17 million invalid records and partitioned Parquet data by month." },
      { vi: "Tối ưu Spark SQL bằng Broadcast Hash Join, Partition Pruning và In-Memory Caching.", en: "Optimized Spark SQL using broadcast hash joins, partition pruning and in-memory caching." },
      { vi: "Xây dựng 7 KPI nghiệp vụ và phân cụm 243 khu vực taxi bằng K-Means với PySpark MLlib.", en: "Developed 7 business KPIs and clustered 243 taxi zones using K-Means with PySpark MLlib." },
      { vi: "Benchmark Spark và Pandas trên 4 quy mô dữ liệu, kiểm chứng tính nhất quán của kết quả.", en: "Benchmarked Spark against Pandas across 4 dataset sizes and validated result consistency." },
      { vi: "Spark sử dụng cache đạt tốc độ xử lý nhanh gấp 2,84 lần Pandas, với thông lượng 3,17 triệu bản ghi/giây trên tập dữ liệu cả năm.", en: "Cached Spark achieved a 2.84× speedup over Pandas, processing 3.17 million records per second on the full-year dataset." },
    ],
    stack: ["Python", "Apache Spark", "PySpark", "Spark SQL", "MLlib", "Pandas", "Parquet", "Docker"],
    facts: [
      { label: ROLE, value: { vi: 'Phụ trách kỹ thuật & Kỹ sư dữ liệu', en: 'Lead Data Engineer' } },
      { label: TIME, value: '11–12/2026' },
      { label: TEAM, value: { vi: 'Đồ án nhóm', en: 'Group coursework' } },
    ],
  },
];
