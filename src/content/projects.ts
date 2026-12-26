import type { ComponentType } from 'react';
import type { Text } from '../i18n';

interface Base {
  id: string;
  name: Text;
  /** Tên repo trên GitHub. Repo private thì bỏ trống. */
  repo?: string;
  live?: string;
  hidden?: boolean;
}
export interface MainProject extends Base {
  /** Đây là gì: một câu. */
  what: Text;
  /** Năm điểm nổi bật về kỹ thuật và nghiệp vụ. */
  points: Text[];
  stack: string[];
  /** Quy mô, thời gian, công nghệ... Thêm bớt dòng tùy ý. */
  facts: { label: Text; value: Text }[];
  /** Các màn hình xem nhanh trên trang, hình đầu tiên là hình đại diện. */
  shots?: Shot[];
}
/** Một màn hình: ảnh web khổ 16:10, ảnh điện thoại (tối đa 3 ảnh, hoặc 1 ảnh đặt cạnh ảnh web), hoặc hình tự vẽ bằng code. */
export interface Shot { text: Text; web?: string; phones?: string[]; view?: ComponentType }
export interface MoreProject extends Base {
  /** Một câu: dự án làm gì. */
  what: Text;
  /** Công nghệ hoặc kiến thức chính. */
  tags?: Text[];
  /** Ảnh khổ 16:10, cần cho nhóm kiểu gallery. */
  shot?: string;
}

/**
 * Một nhóm ở phần bên dưới. Thêm nhóm là thêm một mục vào MORE.
 * look: list (danh sách gọn), gallery (ảnh lớn).
 */
export interface Group { name: Text; note?: Text; look: 'list' | 'gallery'; items: MoreProject[] }

export { MAIN } from './featured';
export { MORE } from './catalog';

export const shown = <T extends Base>(list: T[]): T[] => list.filter((p) => !p.hidden);

const drawn = import.meta.glob<Shot[]>('../projects/*.tsx', { eager: true, import: 'default' });
/** Mọi hình của một dự án nổi bật: hình tự vẽ trong src/projects/<id>.tsx, rồi tới ảnh chụp. */
export const shotsOf = (p: MainProject): Shot[] => [...(drawn[`../projects/${p.id}.tsx`] ?? []), ...(p.shots ?? [])];
export const drawnIds = Object.keys(drawn).map((f) => f.slice('../projects/'.length, -'.tsx'.length));
