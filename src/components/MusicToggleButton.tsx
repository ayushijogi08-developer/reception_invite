import { Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface MusicToggleButtonProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicToggleButton({
  isPlaying,
  onToggle,
}: MusicToggleButtonProps) {
  const { content } = useLanguage();

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? content.ui.muteAudio : content.ui.unmuteAudio}
      aria-pressed={isPlaying}
      className={[
        'fixed z-40 safe-bottom-right',
        'inline-flex h-12 w-12 min-h-[48px] min-w-[48px] items-center justify-center',
        'rounded-deco bg-navy/85 text-gold-light',
        'border border-gold/80 outline outline-1 outline-gold/45 outline-offset-[-4px]',
        'transition-transform duration-300 ease-soiree active:scale-95',
        'hover:border-gold-light focus-visible:outline-2 focus-visible:outline-gold-light',
      ].join(' ')}
    >
      {isPlaying ? (
        <Volume2 className="h-5 w-5 text-gold-light" aria-hidden="true" />
      ) : (
        <VolumeX className="h-5 w-5 text-gold/75" aria-hidden="true" />
      )}
    </button>
  );
}
