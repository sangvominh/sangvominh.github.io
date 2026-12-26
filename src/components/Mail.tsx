import { createContext, useContext, useEffect, useRef, useState, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { track } from '../analytics';
import { mail } from '../content/profile';
import { useLang } from '../i18n';
import { Card } from './Card';

const address = mail.replace('mailto:', '');
const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(address)}`;
// iPad tự nhận là máy Mac, chỉ khác ở màn hình cảm ứng.
const phone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
/** Sau chừng này mà trang vẫn đứng yên thì coi như ứng dụng email không mở được. */
const WAIT = 1800;

type LinkProps = Pick<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'target' | 'rel' | 'onClick'>;
const Ctx = createContext<LinkProps>(null!);
/**
 * Thuộc tính cho mọi link liên hệ: <a {...useMail()}>.
 * Điện thoại mở thẳng ứng dụng email, máy tính mở khung soạn thư Gmail ở tab mới.
 * Thẻ email là đường dự phòng, vì trình duyệt không báo khi mailto không mở được gì.
 */
export const useMail = () => useContext(Ctx);

/** Sao chép địa chỉ email. text là phần tử chứa địa chỉ, để bôi đen sẵn khi trình duyệt chặn sao chép. */
function useCopy<T extends HTMLElement>() {
  const text = useRef<T>(null);
  const [state, setState] = useState<'idle' | 'copied' | 'manual'>('idle');
  useEffect(() => {
    if (state === 'idle') return;
    const timer = setTimeout(() => setState('idle'), 2500);
    return () => clearTimeout(timer);
  }, [state]);
  const copy = async () => {
    track('email_copy');
    try {
      await navigator.clipboard.writeText(address);
      setState('copied');
    } catch {
      getSelection()?.selectAllChildren(text.current!);
      setState('manual');
    }
  };
  return { text, state, copy };
}

/** Địa chỉ email hiện sẵn trên trang: bấm vào để soạn thư, kèm nút sao chép. */
export function MailAddress() {
  const { t } = useLang();
  const link = useMail();
  const { text, state, copy } = useCopy<HTMLAnchorElement>();
  const label = state === 'copied' ? t('Đã sao chép', 'Copied') : state === 'manual' ? t('Đã chọn sẵn, hãy sao chép', 'Selected, copy it now') : t('Sao chép địa chỉ email', 'Copy email address');
  return (
    <div className="mail-line">
      <a ref={text} {...link}>{address}</a>
      <button type="button" onClick={copy} aria-label={label} title={label}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {state === 'copied' ? <path d="m4 12.5 5.5 5.5L20 7" /> : <><rect x="9" y="9" width="12" height="12" rx="2.5" /><path d="M5.5 15A2.5 2.5 0 0 1 3 12.5v-7A2.5 2.5 0 0 1 5.5 3h7A2.5 2.5 0 0 1 15 5.5" /></>}
        </svg>
      </button>
      <span className="mail-tip" role="status">{state !== 'idle' && label}</span>
    </div>
  );
}

export function MailProvider({ children }: { children: ReactNode }) {
  const { t } = useLang();
  const box = useRef<HTMLDialogElement>(null);
  const stop = useRef<() => void>(undefined);
  const { text, state, copy } = useCopy<HTMLParagraphElement>();

  useEffect(() => () => stop.current?.(), []);

  const show = () => { if (!box.current!.open) box.current!.showModal(); };
  /** Trang bị che hoặc mất tiêu điểm nghĩa là ứng dụng email đã mở. */
  const showIfNothingOpens = () => {
    stop.current?.();
    const ctrl = new AbortController();
    const timer = setTimeout(() => { ctrl.abort(); show(); }, WAIT);
    const cancel = () => { clearTimeout(timer); ctrl.abort(); };
    stop.current = cancel;
    document.addEventListener('visibilitychange', cancel, { signal: ctrl.signal });
    window.addEventListener('pagehide', cancel, { signal: ctrl.signal });
    window.addEventListener('blur', cancel, { signal: ctrl.signal });
  };

  const link: LinkProps = phone
    ? { href: mail, onClick: () => { track('contact_email'); showIfNothingOpens(); } }
    : { href: gmail, target: '_blank', rel: 'noopener noreferrer', onClick: () => { track('contact_email'); show(); } };

  return (
    <Ctx.Provider value={link}>
      {children}
      <Card box={box} id="mail-title" title={t('Liên hệ qua email', 'Contact by email')}
        note={phone ? t('Chưa mở được ứng dụng email? Hãy dùng địa chỉ này', 'Email app did not open? Use this address') : t('Gmail đã mở ở tab mới. Không dùng Gmail? Hãy gửi tới', 'Gmail opened in a new tab. Not on Gmail? Write to')}>
        <p className="mail-address" ref={text}>{address}</p>
        <button type="button" className="card-main" onClick={copy}>
          <span role="status">{state === 'copied' ? t('Đã sao chép', 'Copied') : state === 'manual' ? t('Đã chọn sẵn, hãy sao chép', 'Selected, copy it now') : t('Sao chép địa chỉ', 'Copy address')}</span>
        </button>
        {phone
          ? <a className="card-second" href={gmail} target="_blank" rel="noopener noreferrer">{t('Mở Gmail', 'Open Gmail')}</a>
          : <a className="card-second" href={mail}>{t('Mở ứng dụng email trên máy', 'Open desktop email app')}</a>}
      </Card>
    </Ctx.Provider>
  );
}
