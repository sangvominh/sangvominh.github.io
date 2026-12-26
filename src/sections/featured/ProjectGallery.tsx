import { useEffect, useRef, useState } from 'react';
import type { Shot } from '../../content/projects';
import { useLang } from '../../i18n';
import { useZoom, type Picture } from '../../components/Zoom';

/**
 * Khung ảnh của một dự án, xem bằng cách cuộn ngang.
 * Lăn chuột trên ảnh: mỗi nấc sang một hình, hết hình thì trang cuộn tiếp. Bàn di chuột và điện thoại: vuốt ngang.
 * Bấm vào ảnh thì mở ảnh lớn.
 */
export default function ProjectGallery({ shots, name }: { shots: Shot[]; name: string }) {
  const { t, tx } = useLang();
  const zoom = useZoom();
  const reel = useRef<HTMLDivElement>(null);
  const step = useRef((_: number) => {});
  const [at, setAt] = useState(0);
  const [seen, setSeen] = useState(false);
  const count = shots.length;

  useEffect(() => {
    const film = reel.current!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const width = () => film.getBoundingClientRect().width;
    let now = 0, going = false;
    let armed = false, x = -1, y = -1;
    let last = 0, lock = 0, sum = 0, before = 0;
    const go = (i: number) => {
      const next = Math.max(0, Math.min(count - 1, i));
      if (next === now) return;
      now = next;
      going = true;
      setSeen(true);
      setAt(now);
      film.scrollTo({ left: now * width(), behavior: calm.matches ? 'instant' : 'smooth' });
    };
    step.current = (d) => go(now + d);

    const off = new AbortController();
    const on = { signal: off.signal, passive: true };
    // Chỉ nhận lăn chuột khi người xem thật sự rê vào ảnh. Trang trôi qua dưới con trỏ thì cứ để trang cuộn.
    addEventListener('scroll', () => { armed = false; }, on);
    film.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse' && (e.clientX !== x || e.clientY !== y)) { armed = true; setSeen(true); }
      x = e.clientX;
      y = e.clientY;
    }, on);
    film.addEventListener('pointerdown', () => { going = false; setSeen(true); }, on);
    film.addEventListener('wheel', (e) => {
      // Vuốt ngang bằng bàn di chuột: để trình duyệt tự cuộn.
      if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) { going = false; return; }
      if (!armed || !e.deltaY) return;
      const move = e.deltaY * (e.deltaMode ? 33 : 1), size = Math.abs(move), dir = Math.sign(move);
      const fresh = e.timeStamp - last > 180;
      const next = now + dir;
      last = e.timeStamp;
      if ((next < 0 || next >= count) && fresh) return;
      e.preventDefault();
      sum = fresh || Math.sign(sum) !== dir ? move : sum + move;
      // Đà trượt của bàn di chuột nhỏ dần, bỏ qua để một lần vuốt chỉ sang một hình.
      const fading = !fresh && size < before;
      before = size;
      if (e.timeStamp < lock || fading || Math.abs(sum) < 30) return;
      lock = e.timeStamp + 260;
      sum = 0;
      go(next);
    }, { signal: off.signal, passive: false });
    film.addEventListener('scroll', () => {
      if (going) return;
      now = Math.round(film.scrollLeft / width());
      setAt(now);
    }, on);
    film.addEventListener('scrollend', () => { going = false; }, on);
    const ro = new ResizeObserver(() => film.scrollTo({ left: now * width(), behavior: 'instant' }));
    ro.observe(film);
    return () => { off.abort(); ro.disconnect(); };
  }, [count]);

  // Danh sách ảnh cho khung xem lớn, mỗi ảnh điện thoại là một mục riêng.
  const pics: (Picture & { slide: number })[] = shots.flatMap((s, slide) => {
    const base = { slide, name: `${name}: ${tx(s.text)}` };
    return [...(s.web ? [{ ...base, src: s.web }] : []), ...(s.phones ?? []).map((src) => ({ ...base, src, phone: true }))];
  });
  const enlarge = (src: string) => zoom(pics, pics.findIndex((p) => p.src === src));

  return (
    <>
      <div className={`peek${shots.some((s) => s.view) ? ' drawn' : ''}`}>
        <div className="reel" ref={reel}>
          {shots.map((s, i) => (
            <div key={i} className="slide" inert={i !== at}>
              {s.view ? <s.view /> : [s.web, ...(s.phones ?? [])].map((src, k) => src && (
                <button key={src} className={s.web && !k ? 'web' : 'phone'} onClick={() => enlarge(src)} aria-label={t(`Xem ảnh lớn: ${tx(s.text)}`, `View larger: ${tx(s.text)}`)}>
                  <img src={`./shots/${src}`} alt="" loading={i && !seen ? 'lazy' : 'eager'} {...(s.web && !k ? { width: 1920, height: 1200 } : { width: 824, height: 1720 })} />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="steps">
        <p aria-live="polite"><b>{at + 1}/{count}</b> {tx(shots[at].text)}</p>
        <button disabled={!at} onClick={() => step.current(-1)} aria-label={t('Hình trước', 'Previous image')}>←</button>
        <button disabled={at === count - 1} onClick={() => step.current(1)} aria-label={t('Hình sau', 'Next image')}>→</button>
      </div>
    </>
  );
}
