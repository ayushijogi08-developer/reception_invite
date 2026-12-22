import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface BaseProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

type ButtonVariantProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorVariantProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type DecoButtonProps = ButtonVariantProps | AnchorVariantProps;

export function DecoButton(props: DecoButtonProps) {
  const { isMarathi } = useLanguage();
  const {
    children,
    variant = 'primary',
    className = '',
    ...rest
  } = props;

  const baseClasses = [
    'fx-button relative inline-flex w-full items-center justify-center gap-2.5',
    'min-h-[48px] px-6 py-3 rounded-deco',
    'border border-gold outline outline-1 outline-gold/55 outline-offset-[-4px]',
    'transition-[transform,opacity,background-color,border-color] duration-300 ease-soiree',
    'active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-gold-light',
    isMarathi
      ? 'lang-mr text-base font-normal'
      : 'font-display text-xs uppercase tracking-[0.18em]',
    variant === 'primary'
      ? 'bg-emerald/90 text-gold-light hover:bg-emerald'
      : 'bg-navy/85 text-ivory hover:bg-navy',
    className,
  ].join(' ');

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={baseClasses} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type ?? 'button'} className={baseClasses} {...buttonProps}>
      {children}
    </button>
  );
}
