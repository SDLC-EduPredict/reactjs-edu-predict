import { useState } from 'react';
import { Download, Smartphone } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { AppDownloadModal } from './AppDownloadModal';

interface AppDownloadBadgeProps {
  className?: string;
  /** `badge` is the black store-style button; `compact` fits sidebars and menus. */
  variant?: 'badge' | 'compact';
}

/** Store-style "get the app" button. Opens the permission dialog, which then downloads the APK. */
export const AppDownloadBadge = ({ className, variant = 'badge' }: AppDownloadBadgeProps) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      {variant === 'badge' ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn(
            'group inline-flex items-center gap-3 rounded-2xl bg-black py-2.5 pl-4 pr-5 text-left text-white shadow-lg shadow-black/20 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98]',
            className,
          )}
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-lime-brand to-emerald-500 text-black">
            <Smartphone className="h-5 w-5" />
            <Download className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-black p-0.5 text-lime-brand transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          <span className="leading-tight">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70">Download the app</span>
            <span className="block font-display text-lg font-semibold">EDU-PREDICT for Android</span>
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={cn(
            'flex w-full items-center gap-3 rounded-2xl bg-gradient-to-br from-brand-700 to-[#2d33a8] p-3 text-left text-white transition hover:brightness-110',
            className,
          )}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
            <Smartphone className="h-5 w-5" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block text-xs font-bold">Get the mobile app</span>
            <span className="block text-[11px] text-white/70">Your dashboard on Android</span>
          </span>
          <Download className="ml-auto h-4 w-4 shrink-0 text-lime-brand" />
        </button>
      )}
      <AppDownloadModal open={open} onClose={() => setOpen(false)} />
    </>
  );
};
