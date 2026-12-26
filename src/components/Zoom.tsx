import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { useLang } from '../i18n';

export interface Picture { src: string; name: string; tall?: boolean; phone?: boolean; video?: string }
/** Mở ảnh lớn ngay trên trang. list là các ảnh lướt qua lại được. */
type Open = (list: Picture[], at: number) => void;
const Ctx = createContext<Open>(null!);
export const useZoom = () => useContext(Ctx);

export function ZoomProvider({ children }: { children: ReactNode }) {
  const { t } = useLang();
  const [state, setState] = useState<{ list: Picture[]; at: number } | null>(null);
  const box = useRef<HTMLDialogElement>(null);
  const close = () => setState(null);
  const go = (step: number) => setState((s) => s && { ...s, at: (s.at + step + s.list.length) % s.list.length });

  useEffect(() => {
    const d = box.current!;
    if (state && !d.open) { d.showModal(); d.querySelector<HTMLElement>('.zoom-bar button:last-child')!.focus(); }
    if (!state && d.open) d.close();
    document.documentElement.classList.toggle('locked', !!state);
  }, [state]);

  const pic = state?.list[state.at];
  return (
    <Ctx.Provider value={(list, at) => setState({ list, at })}>
      {children}
      <dialog
        ref={box} className="zoom" aria-label={pic?.name}
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        {pic && state && (
          <>
            <div className="zoom-bar">
              <b>{pic.name}</b>
              {state.list.length > 1 && <><button onClick={() => go(-1)}>{t('Trước', 'Previous')}</button><button onClick={() => go(1)}>{t('Sau', 'Next')}</button></>}
              <button onClick={close}>{t('Đóng', 'Close')}</button>
            </div>
            <div className={`zoom-pic${pic.tall ? ' tall' : ''}${pic.phone ? ' phone' : ''}`} key={pic.src} tabIndex={pic.tall ? 0 : undefined}>
              {pic.video
                ? <video src={`./shots/${pic.video}`} poster={`./shots/${pic.src}`} autoPlay muted loop playsInline controls />
                : <img src={`./shots/${pic.src}`} alt={pic.name} />}
            </div>
          </>
        )}
      </dialog>
    </Ctx.Provider>
  );
}
