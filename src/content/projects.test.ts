import { describe, expect, it } from 'vitest';
import { drawnIds, MAIN, MORE, shotsOf, shown } from './projects';

const more = MORE.flatMap((g) => g.items);
const all = [...MAIN, ...more];
const files = Object.keys(import.meta.glob('../../public/shots/*')).map((f) => f.split('/').pop());
const file = (f: string) => files.includes(f);

describe('danh sách dự án', () => {
  it('không trùng id', () => expect(new Set(all.map((p) => p.id)).size).toBe(all.length));
  it('không trùng repo trong cùng một phần', () => [MAIN, more].forEach((l) => { const r = l.flatMap((p) => p.repo ?? []); expect(new Set(r).size).toBe(r.length); }));
  it('ẩn được dự án', () => expect(shown([{ id: 'a', name: 'A', hidden: true }, { id: 'b', name: 'B' }]).map((p) => p.id)).toEqual(['b']));
  it('dự án nổi bật nào cũng có hình và gạch đầu dòng', () => MAIN.forEach((p) => { expect(shotsOf(p).length, p.id).toBeGreaterThan(1); expect(p.points.length, p.id).toBeGreaterThan(1); }));
  it('ảnh nào cũng có file', () => {
    MAIN.flatMap(shotsOf).forEach((s) => { expect(!!(s.view || s.web || s.phones?.length)).toBe(true); [s.web, ...(s.phones ?? [])].forEach((f) => f && expect(file(f), f).toBe(true)); });
    MORE.filter((g) => g.look === 'gallery').flatMap((g) => g.items).forEach((p) => expect(file(p.shot!), p.id).toBe(true));
  });
  it('mọi dự án đang hiện đều có mô tả ở cả hai ngôn ngữ', () => {
    for (const p of [...shown(MAIN), ...shown(more)]) {
      const descriptions = typeof p.what === 'string' ? [p.what] : [p.what.vi, p.what.en];
      for (const text of descriptions) expect(text.trim(), p.id).toBeTruthy();
    }
  });
  it('hình riêng nào cũng có dự án', () => drawnIds.forEach((id) => expect(MAIN.some((p) => p.id === id), id).toBe(true)));
  it('repo private không bị gắn link', () => expect(JSON.stringify(all)).not.toContain('app-CAND'));
});
