import type { ReactNode, RefObject } from 'react';
import { useLang } from '../i18n';

/** Thẻ nhỏ mở giữa trang. Đóng bằng nút X, phím Esc hoặc bấm ra ngoài. */
export function Card({ box, id, title, note, children }: { box: RefObject<HTMLDialogElement | null>; id: string; title: string; note: string; children: ReactNode }) {
  const { t } = useLang();
  const close = () => box.current?.close();
  return (
    <dialog ref={box} className="card" aria-labelledby={id} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="card-body">
        <button type="button" className="card-close" aria-label={t('Đóng', 'Close')} onClick={close}>
          <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
        </button>
        <h2 id={id}>{title}</h2>
        <p className="card-note">{note}</p>
        {children}
      </div>
    </dialog>
  );
}
