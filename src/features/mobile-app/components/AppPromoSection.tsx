import { BellRing, CheckCircle2, GraduationCap, LineChart, ShieldCheck } from 'lucide-react';
import { APP_RELEASE } from '../appRelease';
import { AppDownloadBadge } from './AppDownloadBadge';

const FEATURES = [
  { icon: LineChart, text: 'Live predicted score and performance trends' },
  { icon: BellRing, text: 'Instant alerts for assignments, tests and attendance' },
  { icon: GraduationCap, text: 'Student and faculty dashboards in one app' },
];

/** A CSS-drawn phone showing a mini version of the student dashboard. */
const PhoneMockup = () => (
  <div className="relative mx-auto w-[15.5rem] animate-float">
    <div className="absolute -inset-10 rounded-full bg-lime-brand/25 blur-3xl" aria-hidden="true" />
    <div className="relative rounded-[2.6rem] bg-slate-950 p-2.5 shadow-2xl ring-1 ring-white/10">
      <div className="absolute left-1/2 top-3.5 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
      <div className="overflow-hidden rounded-[2.1rem] bg-[#f6f5fd] dark:bg-[#0f1330]">
        <div className="bg-[#1a1f71] px-4 pb-6 pt-10 text-white">
          <p className="text-[10px] text-white/60">Good morning,</p>
          <p className="font-display text-base font-semibold">Rahul Sen</p>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-[9px] uppercase tracking-widest text-white/60">Predicted score</p>
              <p className="font-display text-3xl font-bold">
                66.6<span className="text-sm text-white/60">/100</span>
              </p>
            </div>
            <span className="rounded-full bg-lime-brand px-2 py-0.5 text-[9px] font-bold text-black">● Average</span>
          </div>
        </div>
        <div className="-mt-3 space-y-2.5 px-3 pb-6">
          {[
            ['Attendance', 90],
            ['Assignments', 80],
            ['Mock tests', 86],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white p-3 shadow-sm">
              <div className="flex justify-between text-[10px] font-semibold text-slate-600">
                <span>{label}</span>
                <span className="text-slate-900">{value}%</span>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-[#1a1f71] dark:bg-[#8f8af0]" style={{ width: `${value}%` }} />
              </div>
            </div>
          ))}
          <div className="flex items-center gap-2 rounded-2xl bg-white p-3 shadow-sm">
            <BellRing className="h-4 w-4 text-amber-500" />
            <span className="text-[10px] font-semibold text-slate-700">Django mock test due Friday</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const AppPromoSection = () => (
  <section id="mobile-app" className="navy-panel relative overflow-hidden py-20 text-white">
    <div className="container-page grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
      <div data-reveal="left">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-lime-brand ring-1 ring-white/15">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime-brand" /> Now on Android
        </span>
        <h2 className="mt-5 font-display text-3xl font-semibold leading-tight sm:text-[2.75rem]">
          Your Dashboard, <span className="text-lime-brand">in Your Pocket</span>
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
          EDU-PREDICT has an app version too. Download and install it right here, sign in with your
          student or faculty account, and check your progress and predictions anytime.
        </p>
        <ul className="reveal-stagger mt-6 space-y-3">
          {FEATURES.map(({ icon: Icon, text }) => (
            <li key={text} data-reveal="left" className="flex items-center gap-3 text-sm text-white/90">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10">
                <Icon className="h-4 w-4 text-lime-brand" />
              </span>
              {text}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <AppDownloadBadge />
          <span className="flex items-center gap-1.5 text-xs text-white/60">
            <CheckCircle2 className="h-4 w-4 text-lime-brand" />
            v{APP_RELEASE.version} · {APP_RELEASE.sizeLabel} · {APP_RELEASE.minAndroid}
          </span>
        </div>
        <p className="mt-6 flex max-w-xl gap-2 rounded-2xl bg-white/5 p-4 text-xs leading-relaxed text-white/70 ring-1 ring-white/10">
          <ShieldCheck className="h-4 w-4 shrink-0 text-lime-brand" />
          Phones have built-in security that checks apps installed from outside an app store, so you may
          see a warning before installing. That is normal. This is the official EDU-PREDICT app and is safe
          to download and install for your student or faculty dashboard.
        </p>
      </div>
      <div data-reveal="right">
        <PhoneMockup />
      </div>
    </div>
  </section>
);
