import { useState } from 'react';
import { CheckCircle2, Download, Info, ShieldCheck, Smartphone } from 'lucide-react';
import { Button, Modal } from '@/components/ui';
import { cn } from '@/lib/utils/cn';
import { APP_RELEASE, detectPlatform } from '../appRelease';

const INSTALL_STEPS = [
  { title: 'Open the downloaded file', text: `Tap ${APP_RELEASE.fileName} in your notifications or the Downloads folder.` },
  { title: 'Allow the install', text: 'If Android asks, turn on “Allow from this source” for your browser, then go back.' },
  { title: 'Tap Install, then Open', text: 'Sign in with your EDU-PREDICT student or faculty account to see your dashboard.' },
];

/**
 * Step 1 asks the visitor's permission before anything downloads.
 * Step 2 starts the download and walks through Android's install prompt.
 */
export const AppDownloadModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const [step, setStep] = useState<'permission' | 'install'>('permission');
  const [allowed, setAllowed] = useState(false);
  const platform = detectPlatform();

  const close = () => {
    onClose();
    // Start from the permission step next time the dialog opens.
    setStep('permission');
    setAllowed(false);
  };

  const startDownload = () => {
    const link = document.createElement('a');
    link.href = APP_RELEASE.url;
    link.download = APP_RELEASE.fileName;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setStep('install');
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title={step === 'permission' ? 'Download the EDU-PREDICT app' : 'Your download has started'}
      description={step === 'permission' ? 'Your student or faculty dashboard, on your phone.' : 'Finish installing in three quick steps.'}
      footer={
        step === 'permission' ? (
          <>
            <Button variant="ghost" onClick={close}>
              Not now
            </Button>
            <Button disabled={!allowed} onClick={startDownload} icon={<Download className="h-4 w-4" />}>
              Allow &amp; Download
            </Button>
          </>
        ) : (
          <>
            <Button variant="ghost" onClick={startDownload}>
              Download again
            </Button>
            <Button onClick={close}>Done</Button>
          </>
        )
      }
    >
      {step === 'permission' ? (
        <div className="space-y-4">
          <div className="flex items-center gap-4 rounded-2xl bg-brand-50 p-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-700 text-white shadow-md shadow-brand-700/30">
              <Smartphone className="h-7 w-7" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-lg font-semibold text-slate-900">EDU-PREDICT</p>
              <p className="text-xs text-slate-500">
                Version {APP_RELEASE.version} · {APP_RELEASE.sizeLabel} · {APP_RELEASE.minAndroid}
              </p>
            </div>
          </div>

          <div className="flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <p className="text-sm leading-relaxed text-slate-700">
              <span className="font-semibold text-slate-900">Official app, safe to install. </span>
              Every phone has built-in security that checks apps downloaded outside an app store, so your
              phone may show a warning before it installs. That is normal for any direct download. This
              APK is published by the EDU-PREDICT team and only opens the same secure student and faculty
              dashboard you use on this website.
            </p>
          </div>

          {platform !== 'android' && (
            <div className="flex gap-3 rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">
              <Info className="mt-0.5 h-5 w-5 shrink-0" />
              <p>
                {platform === 'ios'
                  ? 'The app is for Android phones. On iPhone, keep using this website, which works the same way.'
                  : 'The app is for Android phones. Open this page on your Android phone to install it directly, or download it here and copy it to your phone.'}
              </p>
            </div>
          )}

          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-brand-300">
            <input
              type="checkbox"
              checked={allowed}
              onChange={(event) => setAllowed(event.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#1a1f71]"
            />
            <span className="text-sm text-slate-700">
              I allow EDU-PREDICT to download <span className="font-semibold">{APP_RELEASE.fileName}</span> ({APP_RELEASE.sizeLabel}) to this device.
            </span>
          </label>
        </div>
      ) : (
        <ol className="space-y-3">
          {INSTALL_STEPS.map((item, index) => (
            <li
              key={item.title}
              className={cn('flex gap-4 rounded-2xl p-4', index === 0 ? 'bg-brand-50' : 'bg-slate-50')}
              style={{ animation: `rise 0.5s ${index * 0.08}s both` }}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-white">
                {index + 1}
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-900">{item.title}</span>
                <span className="block text-sm text-slate-500">{item.text}</span>
              </span>
            </li>
          ))}
          <li className="flex items-center gap-2 px-1 pt-1 text-xs text-slate-500">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Nothing downloading? Tap “Download again”.
          </li>
        </ol>
      )}
    </Modal>
  );
};
