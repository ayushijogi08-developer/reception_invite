import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Globe } from 'lucide-react';
import {
  INVITE_CONTENT,
  type InviteContent,
  type Language,
} from '../data/invite';

interface LanguageContextValue {
  language: Language;
  isMarathi: boolean;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  content: InviteContent;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'en' ? 'mr' : 'en'));
  }, []);

  const content = INVITE_CONTENT[language];
  const isMarathi = language === 'mr';

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.meta.pageTitle;
  }, [language, content.meta.pageTitle]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      isMarathi,
      setLanguage,
      toggleLanguage,
      content,
    }),
    [language, isMarathi, toggleLanguage, content],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
      <LanguageToggleButton />
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

function LanguageToggleButton() {
  const { content, isMarathi, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={content.ui.switchToLanguage}
      className={[
        'fixed z-40 safe-top-right',
        'inline-flex items-center justify-center gap-2',
        'min-h-[48px] min-w-[48px] px-3.5',
        'rounded-deco bg-navy/85 text-gold-light',
        'border border-gold/80 outline outline-1 outline-gold/45 outline-offset-[-4px]',
        'transition-transform duration-300 ease-soiree active:scale-95',
        'hover:border-gold-light focus-visible:outline-2 focus-visible:outline-gold-light',
      ].join(' ')}
    >
      <Globe className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
      <span
        className={
          isMarathi
            ? 'font-display text-xs uppercase tracking-[0.18em]'
            : 'lang-mr text-sm leading-none'
        }
      >
        {content.ui.languageLabel}
      </span>
    </button>
  );
}
