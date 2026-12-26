// Các hình của dự án taxi. Số liệu lấy nguyên từ thư mục outputs/ và code trong scripts/ của nyc-taxi-spark-analysis.
import { useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import type { Shot } from '../content/projects';
import { useLang, type Text } from '../i18n';

const size = (v: number) => ({ '--v': v }) as CSSProperties;

function Pipeline() {
  const { t } = useLang();
  const steps = [
    [t('Tải dữ liệu', 'Download'), t('12 tháng, 606 MB', '12 months, 606 MB'), t('38,3 triệu dòng', '38.3M rows')],
    [t('Đồng bộ cột', 'Align columns'), t('Kiểu dữ liệu đổi giữa năm', 'Types changed mid-year'), t('21 cột chung', '21 shared columns')],
    [t('Làm sạch', 'Clean'), t('6 quy tắc lọc', '6 filter rules'), t('Bỏ 3,07%', 'Drops 3.07%')],
    [t('Lưu theo tháng', 'Store by month'), t('Parquet, 845 MB', 'Parquet, 845 MB'), t('37,1 triệu dòng', '37.1M rows')],
  ];
  const ends = [
    ['Spark SQL', t('Giờ cao điểm, khu đông khách, tuyến phổ biến', 'Peak hours, busy zones, common routes'), t('7 bảng chỉ số', '7 result tables')],
    ['K\u2011means', t('Gom khu vực có kiểu chuyến giống nhau', 'Groups zones with similar trips'), t('243 khu, 3 nhóm', '243 zones, 3 groups')],
    [t('Đo hiệu năng', 'Benchmark'), t('Spark và Pandas, từ 1 đến 12 tháng', 'Spark and Pandas, 1 to 12 months'), t('Thời gian và RAM', 'Time and memory')],
  ];
  return (
    <div className="draw">
      <h4>{t('Từ dữ liệu thô đến kết quả', 'From raw data to results')}</h4>
      <ol className="flow">{steps.map(([a, b, c], i) => <li key={i}><em>{i + 1}</em><b>{a}</b><span>{b}</span><strong>{c}</strong></li>)}</ol>
      <p className="split">{t('Dữ liệu sạch chia cho 3 phần phân tích', 'Clean data feeds three analyses')}</p>
      <ul className="ends">{ends.map(([a, b, c]) => <li key={a}><b>{a}</b><span>{b}</span><strong>{c}</strong></li>)}</ul>
      <p className="note">{t('Chạy bằng một lệnh, trên cụm Spark dựng bằng Docker: 1 master, 1 worker 4 nhân, 4 GB RAM.', 'Runs with one command on a Docker Spark cluster: 1 master, 1 worker with 4 cores and 4 GB RAM.')}</p>
    </div>
  );
}

function Clean() {
  const { t } = useLang();
  const rules = [
    t('Trả khách sau lúc đón, chuyến dài tối đa 6 giờ', 'Drop-off after pickup, 6 hours at most'),
    t('Đúng năm 2023 và đúng tháng của file', 'In 2023 and in the month of its file'),
    t('Quãng đường trên 0, tối đa 100 dặm', 'Distance above 0, 100 miles at most'),
    t('Tốc độ trung bình tối đa 80 dặm/giờ', 'Average speed of 80 mph at most'),
    t('Cước và tổng tiền phải lớn hơn 0', 'Fare and total must be above 0'),
    t('Có đủ mã khu đón và khu trả', 'Pickup and drop-off zones both known'),
  ];
  return (
    <div className="draw">
      <h4>{t('Làm sạch: giữ lại 37,1 trong 38,3 triệu dòng', 'Cleaning keeps 37.1 of 38.3 million rows')}</h4>
      <div className="kept"><i /><i /></div>
      <p className="ends-label"><span>{t('Giữ lại 96,93%', 'Kept 96.93%')}</span><span>{t('Bỏ 3,07%', 'Dropped 3.07%')}</span></p>
      <ol className="rules">{rules.map((r) => <li key={r}>{r}</li>)}</ol>
      <p className="note">{t('Chuyến chỉ sai số khách thì vẫn giữ và để trống ô đó, để không mất doanh thu.', 'Trips with only a wrong passenger count stay, with that field left blank, so no revenue is lost.')}</p>
    </div>
  );
}

function Speed() {
  const { t } = useLang();
  const list = [
    [t('Chỉ đọc phần cần', 'Read only what is needed'), t('Dữ liệu chia sẵn theo tháng, mỗi truy vấn chỉ mở đúng tháng và đúng cột.', 'Data is split by month, so each query opens only its months and columns.'), 'Partition, column pruning'],
    [t('Gửi bảng nhỏ đi', 'Send the small table'), t('Bảng khu vực 12 KB được gửi tới worker, 37 triệu dòng không phải di chuyển.', 'The 12 KB zone table goes to the worker, so 37 million rows stay put.'), 'Broadcast join'],
    [t('Giữ sẵn trong RAM', 'Keep it in memory'), t('Nạp một lần khoảng 1,5 GB rồi dùng lại cho cả 7 bảng chỉ số.', 'About 1.5 GB is loaded once, then reused for all 7 tables.'), 'Cache'],
    [t('Chia việc vừa đủ', 'Split work sensibly'), t('12 phần cho 4 nhân, thay vì 200 phần nhỏ theo mặc định.', '12 partitions for 4 cores, not the default 200 tiny ones.'), 'Shuffle partitions'],
  ];
  return (
    <div className="draw">
      <h4>{t('4 cách giúp Spark chạy nhanh hơn', 'Four things that make Spark faster')}</h4>
      <ul className="tricks">{list.map(([a, b, c]) => <li key={c}><b>{a}</b><span>{b}</span><strong>{c}</strong></li>)}</ul>
    </div>
  );
}

const HOURS = [1042135, 696662, 458330, 300371, 199761, 212171, 509269, 1009504, 1404155, 1590930, 1729909, 1876032, 2033952, 2096919, 2246917, 2303816, 2305089, 2507013, 2626649, 2348829, 2093920, 2090264, 1930146, 1522924];
const PEAK = HOURS.indexOf(Math.max(...HOURS));

function Hours() {
  const { t, lang } = useLang();
  const [at, setAt] = useState(PEAK);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    setAt(Math.max(0, Math.min(23, Math.floor(((e.clientX - b.left) / b.width) * 24))));
  };
  const key = (e: KeyboardEvent) => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) { e.preventDefault(); setAt((at + d + 24) % 24); }
  };
  const n = (HOURS[at] / 1e6).toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const read = t(`${n} triệu chuyến`, `${n} million trips`);
  return (
    <div className="draw">
      <h4>{t(`${read} đón khách lúc ${at} giờ`, `${read} picked up at ${at}:00`)}</h4>
      <div className="hours" role="slider" tabIndex={0} aria-label={t('Giờ đón khách', 'Pickup hour')} aria-valuemin={0} aria-valuemax={23} aria-valuenow={at} aria-valuetext={`${at}:00, ${read}`} onPointerMove={move} onPointerDown={move} onPointerLeave={(e) => e.pointerType === 'mouse' && setAt(PEAK)} onKeyDown={key}>
        {HOURS.map((v, i) => <i key={i} className={i === at ? 'on' : ''} style={size(v / HOURS[PEAK])} />)}
      </div>
      <p className="axis"><span>0</span><span>6</span><span>12</span><span>18</span><span>{t('23 giờ', '23h')}</span></p>
    </div>
  );
}

function Groups() {
  const { t } = useLang();
  const list = [
    [t('Trung tâm Manhattan', 'Central Manhattan'), 95, t('33,2 triệu', '33.2M'), t('3,6 dặm', '3.6 mi'), '$20.58', t('12 dặm/giờ', '12 mph')],
    [t('Sân bay và cửa ngõ', 'Airports and gateways'), 38, t('3,4 triệu', '3.4M'), t('10,2 dặm', '10.2 mi'), '$49.57', t('23 dặm/giờ', '23 mph')],
    [t('Khu dân cư vòng ngoài', 'Outer residential areas'), 110, t('0,16 triệu', '0.16M'), t('7,3 dặm', '7.3 mi'), '$33.49', t('13 dặm/giờ', '13 mph')],
  ];
  const rows = [t('Số khu', 'Zones'), t('Số chuyến', 'Trips'), t('Quãng đường', 'Distance'), t('Tiền cước', 'Fare'), t('Tốc độ', 'Speed')];
  return (
    <div className="draw">
      <h4>{t('K\u2011means tìm ra 3 kiểu khu vực', 'K\u2011means finds three kinds of zones')}</h4>
      <table>
        <thead><tr><td />{list.map((g) => <th key={g[0]} scope="col">{g[0]}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={r}><th scope="row">{r}</th>{list.map((g) => <td key={g[0]}>{g[i + 1]}</td>)}</tr>)}</tbody>
      </table>
      <p className="note">{t('Quãng đường, cước và tốc độ là trung bình của các khu trong nhóm. Đã thử từ 2 đến 6 nhóm, chia 3 cho điểm Silhouette cao nhất: 0,56.', 'Distance, fare and speed are averages over the zones in a group. We tried 2 to 6 groups; 3 gave the best silhouette score, 0.56.')}</p>
    </div>
  );
}

const MONTHS = [1, 3, 6, 12];
const TIME = { pandas: [2.323, 5.24, 12.691, 33.22], spark: [3.063, 4.46, 5.97, 11.713] };
const RAM = { pandas: [1.4508, 3.9355, 7.3645, 14.1167], spark: [1.1112, 1.9906, 2.4746, 3.0404] };

function Bench() {
  const { t, lang } = useLang();
  const num = (v: number) => v.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const chart = (title: string, d: typeof TIME) => (
    <div>
      <b>{title}</b>
      <div className="pairs">
        {MONTHS.map((m, i) => (
          <div key={m}>
            <p><i style={size(d.pandas[i] / d.pandas[3])}><span>{num(d.pandas[i])}</span></i><i className="on" style={size(d.spark[i] / d.pandas[3])}><span>{num(d.spark[i])}</span></i></p>
            <small>{t(`${m} tháng`, m === 1 ? '1 month' : `${m} months`)}</small>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div className="draw">
      <h4>{t('Dữ liệu càng lớn, Spark càng có lợi', 'The more data, the more Spark helps')}</h4>
      <p className="key"><span>Pandas</span><span className="on">Spark</span></p>
      <div className="bench">{chart(t('Thời gian chạy (giây)', 'Run time (seconds)'), TIME)}{chart(t('RAM ghi nhận (GB)', 'Recorded memory (GB)'), RAM)}</div>
      <p className="note">{t('Thời gian Spark dùng dữ liệu đã lưu trong RAM và không tính khởi động. Biểu đồ RAM so sánh mức đỉnh của Pandas với bộ nhớ của riêng Spark worker.', 'Spark timings use cached data and exclude startup. Memory figures compare peak Pandas usage with the Spark worker alone.')}</p>
    </div>
  );
}

const slide = (vi: string, en: string, view: Shot['view']): Shot => ({ text: { vi, en } satisfies Text, view });
const shots: Shot[] = [
  slide('Toàn bộ pipeline', 'The whole pipeline', Pipeline),
  slide('Bước làm sạch dữ liệu', 'The cleaning step', Clean),
  slide('Tối ưu Spark', 'Tuning Spark', Speed),
  slide('Kết quả: nhu cầu theo giờ', 'Result: demand by hour', Hours),
  slide('Kết quả: 3 nhóm khu vực', 'Result: three zone groups', Groups),
  slide('Kết quả: Spark và Pandas', 'Result: Spark and Pandas', Bench),
];
export default shots;
