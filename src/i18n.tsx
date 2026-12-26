import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { profile } from './content/profile';

export type Lang = 'vi' | 'en';
/** Chữ hiện trên trang. Hai thứ tiếng giống nhau thì chỉ cần một chuỗi. */
export type Text = string | { vi: string; en: string };
type T = (vi: string, en: string) => string;
const pick = (x: Text, lang: Lang) => (typeof x === 'string' ? x : x[lang]);
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: T; tx: (x: Text) => string }>(null!);

function initial(): Lang {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'vi' || saved === 'en') return saved;
  } catch {
    // Trình duyệt chặn localStorage: dùng mặc định.
  }
  return 'vi';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initial);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${profile.name}, ${pick(profile.role, lang).toLowerCase()}`;
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // Không lưu được thì thôi.
    }
  }, [lang]);
  const value = { lang, setLang, t: (vi: string, en: string) => (lang === 'vi' ? vi : en), tx: (x: Text) => pick(x, lang) };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
