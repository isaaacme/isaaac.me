'use client';

import { useEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowDownRight,
  ArrowRight,
  CalendarCheck,
  Check,
  Copy,
  CreditCard,
  Download,
  FileText,
  Globe,
  Mail,
  Pause,
  PenLine,
  Play,
  TriangleAlert,
  User,
} from 'lucide-react';
import { localePath, type Locale } from '@/lib/locale';
import { createPlan, publicPreviewOnly } from '../public/site-move-planner.mjs';
import { Spot, type SpotName } from './spots';
import { BrandMark, type BrandName } from './site-move-brand';
import { siteMoveCopy } from './site-move-copy';
import { SiteMoveHelp } from './site-move-help';

type Plan = NonNullable<ReturnType<typeof createPlan>>;

const featureOptions = ['mail', 'forms', 'bookings', 'accounts', 'payments', 'cms'];
const platformValues = ['unknown', 'static', 'wordpress', 'builder', 'commerce', 'custom'];
const dnsValues = ['unknown', 'cloudflare', 'other'];
const field = (data: FormData, name: string) => {
  const value = data.get(name);
  return typeof value === 'string' ? value : '';
};

const heroBrands: BrandName[] = ['cloudflare', 'vercel', 'nextjs', 'wordpress', 'shopify', 'javascript'];
const heroBrandNames: Record<BrandName, string> = {
  cloudflare: 'Cloudflare',
  vercel: 'Vercel',
  nextjs: 'Next.js',
  javascript: 'JavaScript',
  wordpress: 'WordPress',
  shopify: 'Shopify',
  wix: 'Wix',
  squarespace: 'Squarespace',
};
const orbitPositions = [
  { left: '10%', top: '13%', duration: 6.2, drift: 5 },
  { left: '90%', top: '13%', duration: 7.7, drift: -6 },
  { left: '10%', top: '71%', duration: 8.3, drift: -4 },
  { left: '90%', top: '71%', duration: 6.9, drift: 6 },
  { left: '36%', top: '3%', duration: 7.1, drift: -5 },
  { left: '64%', top: '3%', duration: 5.8, drift: 4 },
];
const dependencyIcons = [Mail, FileText, CalendarCheck, CreditCard, Globe];
const mapIcons = [Mail, FileText, CalendarCheck, User, CreditCard, PenLine];
const outputSpots: SpotName[] = ['proposal', 'notebook', 'launch'];

function OrbitConsole({ domain, label }: { domain: string; label: string }) {
  function replay(node: HTMLElement) {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const sequence = node.getAnimations({ subtree: true }).filter(animation =>
      animation instanceof CSSAnimation && animation.animationName.startsWith('site-move-console-')
    );
    if (sequence.every(animation => animation.playState === 'finished')) {
      sequence.forEach(animation => animation.play());
    }
  }

  return (
    <div aria-hidden="true" className="site-move__orbit-node site-move__orbit-node--center" onPointerEnter={e => replay(e.currentTarget)}>
      <div className="site-move__console" data-reveal>
        <svg width="124" height="76" viewBox="-62 -38 124 76" fill="none" stroke="currentColor" strokeWidth="1.5">
          <g transform="rotate(16)">
            <circle r="31" />
            <path d="M-31 0H31 M-27 -15Q0 -9 27 -15 M-27 15Q0 21 27 15" />
            {[0, 45, 90, 135].map(angle => (
              <circle key={angle} r="31" className="site-move__meridian" style={{ '--angle': `${angle}deg` } as CSSProperties} />
            ))}
          </g>
          <g transform="rotate(-22)" stroke="var(--accent-bright)">
            <ellipse rx="54" ry="14" strokeWidth="2" />
            <g transform="scale(1 .25926)">
              <g className="site-move__satellite">
                <ellipse cx="54" rx="5" ry="19.3" fill="var(--accent)" stroke="none" />
              </g>
            </g>
          </g>
        </svg>
        <b>{domain}</b>
        <span>{label}</span>
        <div className="site-move__orbit-icons">
          {dependencyIcons.map((Icon, index) => (
            <span key={index} style={{ animationDelay: `${400 + index * 80}ms` }}><Icon size={16} /></span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SiteMove({ locale }: { locale: Locale }) {
  const t = siteMoveCopy(locale);
  const [unlocked, setUnlocked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [plan, setPlan] = useState<Plan | null>(null);
  const [feedback, setFeedback] = useState('');
  const [features, setFeatures] = useState<string[]>([]);
  const [platform, setPlatform] = useState('unknown');
  const scopeNotice = (
    <span className="site-move__scope">
      <TriangleAlert size={22} aria-hidden="true" />
      <span><strong>{t.scopeTitle}</strong>{t.scopeBody}</span>
    </span>
  );
  function toggleFeature(key: string) {
    setFeatures(current => current.includes(key) ? current.filter(value => value !== key) : [...current, key]);
  }
  const plannerRef = useRef<HTMLElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const orbit = orbitRef.current;
    if (!orbit) return;
    let inView = false;
    const update = () => {
      orbit.dataset.running = String(inView && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(orbit);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  async function unlock(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSubmitting(true);
    setError('');
    try {
      const response = await fetch('/api/site-move-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: field(data, 'email'), websiteTrap: field(data, 'websiteTrap'), locale }),
      });
      if (!response.ok) throw new Error(response.status === 429 ? t.tooMany : response.status === 422 ? t.invalidEmail : t.sendFailed);
      setUnlocked(true);
      setTimeout(() => plannerRef.current?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }), 50);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t.generalError);
    } finally {
      setSubmitting(false);
    }
  }

  function generate(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const result = createPlan({
      website: field(data, 'website'),
      authorized: data.has('authorized'),
      platform: field(data, 'platform'),
      dns: field(data, 'dns'),
      registrar: field(data, 'registrar'),
      extraNeeds: field(data, 'extraNeeds'),
      features: data.getAll('features').filter((value): value is string => typeof value === 'string'),
      locale,
    });
    if (!result) {
      setError(t.invalidSite);
      return;
    }
    setError('');
    setPlan(result);
    setFeedback('');
    setTimeout(() => {
      const heading = document.getElementById('site-move-result');
      heading?.focus({ preventScroll: true });
      heading?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }, 50);
  }

  function download() {
    if (!plan) return;
    const url = URL.createObjectURL(new Blob([plan.plan, '\n\n', plan.prompt, '\n'], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = plan.fileName;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    setFeedback(t.downloaded);
  }

  async function copy() {
    if (!plan) return;
    try {
      await navigator.clipboard.writeText(plan.prompt);
      setFeedback(t.copied);
    } catch {
      setFeedback(t.copyBlocked);
    }
  }

  const gatePerson = (
    <div className="site-move__gate-person">
      <Image className="site-move__gate-portrait" src="/images/isaac/portrait.webp" alt="" width={240} height={240} />
      <div className="site-move__gate-badge">
        <strong>{t.gateBadge}</strong>
        <span>{t.gateBadgeNote}</span>
      </div>
    </div>
  );

  return (
    <div className="site-move" dir={locale === 'he' ? 'rtl' : 'ltr'}>
      <section className="site-move__hero" aria-labelledby="site-move-title">
        <div className="site-move__hero-inner">
          <div className="site-move__hero-copy">
            <h1 id="site-move-title">{t.heroLine1}<br /><span>{t.heroLine2}</span></h1>
            <p className="site-move__lead">{t.heroLead}</p>
            <a className="btn btn--accent site-move__hero-link" href="#get-started">{t.heroCta}<ArrowDownRight aria-hidden="true" size={20} /></a>
            <div className="site-move__trust">
              <p className="site-move__trust-label">{t.trustLabel}</p>
              <ul>
                {heroBrands.map((brand) => (
                  <li key={brand} className={`site-move__brand site-move__brand--${brand}`}>
                    <BrandMark name={brand} />
                    <span>{heroBrandNames[brand]}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="site-move__hero-note">{t.orbitNote}</p>
          </div>
          <div className="site-move__orbit" ref={orbitRef} data-paused={paused}>
            <svg aria-hidden="true" className="site-move__orbit-lines" viewBox="0 0 1000 800" preserveAspectRatio="none">
              <path d="M500 416 C360 300 220 220 120 130" />
              <path d="M500 416 C640 300 780 200 850 120" />
              <path d="M500 416 C360 540 220 560 100 568" />
              <path d="M500 416 C640 540 780 560 900 568" />
              <path d="M500 416 C430 300 390 160 360 60" />
              <path d="M500 416 C570 300 610 160 640 60" />
              <path d="M500 416 C620 540 720 620 760 704" />
              <path d="M500 416 C380 540 280 620 220 704" />
            </svg>
            {t.orbitBrands.map((item, index) => {
              const position = orbitPositions[index];
              return (
                <div key={item.brand} aria-hidden="true" className={`site-move__orbit-node site-move__orbit-node--brand site-move__brand--${item.brand}`} style={{
                  left: position.left, top: position.top, '--drift': `${position.drift}px`,
                  '--period': `${position.duration}s`, '--phase': `${-index * 1.7}s`,
                } as CSSProperties}>
                  <BrandMark name={item.brand as BrandName} className="site-move__orbit-brand" />
                  <span>{heroBrandNames[item.brand as BrandName]}</span>
                  <small>{item.note}</small>
                </div>
              );
            })}
            <OrbitConsole domain={t.orbitCenter} label={t.orbitCurrent} />
            <div aria-hidden="true" className="site-move__orbit-node site-move__orbit-node--local" style={{ left: '76%', top: '88%' } as CSSProperties}>
              <span>{t.orbitLocal}</span>
              <small>{t.orbitLocalNote}</small>
            </div>
            <div aria-hidden="true" className="site-move__orbit-node site-move__orbit-node--brief" style={{ left: '22%', top: '88%' } as CSSProperties}>
              <span>{t.orbitBrief}</span>
              <small>{t.orbitBriefNote}</small>
            </div>
            <button type="button" className="site-move__orbit-toggle btn btn--ghost"
              aria-label={paused ? t.orbitPlay : t.orbitPause} onClick={() => setPaused(value => !value)}>
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          </div>
        </div>
      </section>

      <section className="site-move__intro" aria-labelledby="site-move-intro">
        <div className="site-move__intro-copy" data-reveal>
          <h2 id="site-move-intro">{t.introTitle} <em>{t.introAccent}</em></h2>
          <div>
            <p>{t.introBody}</p>
            <ul className="site-move__deliverables">
              {t.benefits.map((benefit) => <li key={benefit}><Check aria-hidden="true" size={19} />{benefit}</li>)}
            </ul>
          </div>
        </div>
        <div className="site-move__gate" id="get-started">{scopeNotice}</div>
        <div className="site-move__panel">
          {!unlocked ? (
            <form onSubmit={unlock} aria-busy={submitting}>
              <div className="site-move__gate-layout">
                {gatePerson}
                <div className="site-move__gate-fields">
                  <h3>{t.gateTitle}</h3>
                  <p>{t.gateBody}</p>
                  <ul className="site-move__gate-inside">
                    {t.gateInside.map((item) => <li key={item}><Check aria-hidden="true" size={16} />{item}</li>)}
                  </ul>
                  <label className="site-move__field" htmlFor="move-email">
                    <span>{t.emailLabel}</span>
                    <input id="move-email" name="email" type="email" autoComplete="email" placeholder={t.emailPlaceholder} maxLength={254} required dir="ltr" aria-describedby={error ? 'move-privacy move-email-error' : 'move-privacy'} aria-invalid={Boolean(error)} />
                  </label>
                  <div className="site-move__trap" aria-hidden="true"><label htmlFor="move-trap">{t.honeypot}</label><input id="move-trap" name="websiteTrap" tabIndex={-1} autoComplete="off" /></div>
                  <button className="btn btn--accent" type="submit" disabled={submitting}>{submitting ? t.sending : t.unlock}<ArrowRight aria-hidden="true" size={19} /></button>
                  {error && <p className="site-move__error" id="move-email-error" role="alert">{error}</p>}
                  <small id="move-privacy">{t.privacyBefore} <Link href={localePath(locale, '/privacy')}>{t.privacyLink}</Link>.</small>
                </div>
              </div>
            </form>
          ) : (
            <div className="site-move__unlocked">
              <div className="site-move__gate-layout site-move__gate-layout--unlocked">
                {gatePerson}
                <div className="site-move__gate-fields">
                  <h3>{t.unlockedTitle}</h3>
                  <p>{t.unlockedBody}</p>
                  <a className="btn btn--ghost" href="#site-move-planner">{t.unlockedCta}<ArrowRight size={18} aria-hidden="true" /></a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="site-move__map" aria-labelledby="site-move-map">
        <div className="site-move__section-head" data-reveal>
          <h2 id="site-move-map">{t.mapTitle}</h2>
          <p>{t.mapLead}</p>
          <p className="site-move__section-note">{t.mapNote}</p>
        </div>
        <ul className="site-move__map-grid" aria-labelledby="site-move-map">
          {t.features.map((feature, index) => {
            const Icon = mapIcons[index];
            return (
              <li key={feature}>
                <label>
                  <span className="site-move__map-icon"><Icon size={22} aria-hidden="true" /></span>
                  <span>
                    <strong>{feature}</strong>{' '}
                    <span>{t.featureDescriptions[index]}</span>
                  </span>
                  <input type="checkbox" checked={features.includes(featureOptions[index])} onChange={() => toggleFeature(featureOptions[index])} />
                </label>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="site-move__stack" aria-labelledby="site-move-stack">
        <div className="site-move__section-head" data-reveal>
          <h2 id="site-move-stack">{t.stackTitle}</h2>
          <p>{t.stackLead}</p>
          <p className="site-move__section-note">{t.stackNote}</p>
        </div>
        <ul className="site-move__stack-grid">
          {t.stackBrands.map((item) => {
            const brand = item.brand as BrandName;
            return (
              <li key={item.brand} className={`site-move__stack-item site-move__brand--${item.brand}`} data-reveal>
                <BrandMark name={brand} />
                <span>{heroBrandNames[brand]}</span>
                <small>{item.note}</small>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="site-move__output" aria-labelledby="site-move-output">
        <div className="site-move__section-head" data-reveal>
          <h2 id="site-move-output">{t.outputTitle}</h2>
          <p>{t.outputLead}</p>
        </div>
        <ul className="site-move__output-grid">
          {t.outputCards.map((card, index) => (
            <li key={card.title} data-reveal>
              <Spot name={outputSpots[index]} />
              <div>
                <strong>{card.title}</strong>
                <p>{card.desc}</p>
                <code>{card.tag}</code>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <SiteMoveHelp locale={locale} t={t} />

      <section className="site-move__workspace" id="site-move-planner" ref={plannerRef} aria-labelledby="planner-heading">
        <div className="site-move__workspace-head">
          <div><h2 id="planner-heading">{t.plannerTitle}</h2><p>{t.plannerLead}</p></div>
          <Spot name="results" />
        </div>
        <ol className="site-move__steps" aria-label={t.stepsAria}>
          {t.steps.map(([title, description], index) => <li key={title}><span className="site-move__step-number">0{index + 1}</span><div><strong>{title}</strong><p>{description}</p></div></li>)}
        </ol>
        {unlocked ? (
          <form className="site-move__planner" onSubmit={generate}>
            <label className="site-move__field" htmlFor="planner-website"><span>{t.websiteLabel}</span><input id="planner-website" name="website" type="text" inputMode="url" autoCapitalize="none" spellCheck={false} placeholder={t.websitePlaceholder} maxLength={300} dir="ltr" required aria-invalid={Boolean(error)} aria-describedby={error ? 'move-planner-error' : undefined} /></label>
            <label className="site-move__field" htmlFor="planner-platform"><span>{t.platformLabel}</span><select id="planner-platform" name="platform" value={platform} onChange={e => setPlatform(e.target.value)}>{platformValues.map((value, index) => <option key={value} value={value}>{t.platformOptions[index]}</option>)}</select></label>
            <fieldset><legend>{t.featuresLegend}</legend><div className="site-move__checks">{featureOptions.map((key, index) => <label key={key}><input name="features" type="checkbox" value={key} checked={features.includes(key)} onChange={() => toggleFeature(key)} /><span>{t.features[index]}</span></label>)}</div><small>{t.featuresHelp}</small></fieldset>
            <output className="site-move__scope-status">
              {publicPreviewOnly(platform, features) && scopeNotice}
            </output>
            <label className="site-move__field" htmlFor="planner-dns"><span>{t.dnsLabel}</span><select id="planner-dns" name="dns" defaultValue="unknown">{dnsValues.map((value, index) => <option key={value} value={value}>{t.dnsOptions[index]}</option>)}</select></label>
            <label className="site-move__field" htmlFor="planner-registrar"><span>{t.registrarLabel} <small>({t.optional})</small></span><input id="planner-registrar" name="registrar" maxLength={70} placeholder={t.registrarPlaceholder} /></label>
            <label className="site-move__field site-move__field--wide" htmlFor="planner-extra"><span>{t.extraLabel} <small>({t.optional})</small></span><textarea id="planner-extra" name="extraNeeds" maxLength={400} rows={3} placeholder={t.extraPlaceholder} /></label>
            <label className="site-move__permission"><input name="authorized" type="checkbox" required /><span>{t.authorized}</span></label>
            <button className="btn btn--accent" type="submit">{t.generate}<ArrowRight size={19} aria-hidden="true" /></button>
            {error && <p className="site-move__error" id="move-planner-error" role="alert">{error}</p>}
          </form>
        ) : (
          <div className="site-move__locked">
            <p>{t.locked}</p>
            <a className="btn btn--accent" href="#get-started">{t.heroCta}<ArrowRight size={18} aria-hidden="true" /></a>
          </div>
        )}
        {plan && unlocked && (
          <div className="site-move__result" aria-labelledby="site-move-result">
            <h3 id="site-move-result" tabIndex={-1}>{t.resultTitle} <bdi>{plan.site.host}</bdi></h3>
            <p className="site-move__fit">{plan.fit}</p><p>{plan.summary}</p>
            <div className="site-move__actions">
              <button className="btn btn--accent" type="button" onClick={download}><Download size={18} aria-hidden="true" />{t.download}</button>
              <button className="btn btn--ghost" type="button" onClick={copy}><Copy size={18} aria-hidden="true" />{t.copy}</button>
            </div>
            <output>{feedback}</output>
            <div className="site-move__result-sections">
              {plan.sections.slice(1).map((section, i) => { const [title, ...lines] = section.split('\n'); return <details key={i}><summary>{title}</summary><pre dir={locale === 'he' ? 'rtl' : 'ltr'}>{lines.join('\n')}</pre></details>; })}
              <details><summary>{t.promptTitle}</summary><pre dir={locale === 'he' ? 'rtl' : 'ltr'}>{plan.prompt}</pre></details>
            </div>
          </div>
        )}
      </section>
      <section className="site-move__fineprint" aria-labelledby="launch-checks">
        <div>
          <Spot name="signpost" />
          <h2 id="launch-checks">{t.fineprintTitle} <span>{t.fineprintAccent}</span></h2>
          <p>{t.fineprintBody}</p>
        </div>
        <dl>
          {t.launchChecks.map(([question, answer], index) => {
            const Icon = [CreditCard, Globe, Mail][index];
            return (
              <div key={question}>
                <dt><Icon size={24} aria-hidden="true" />{question}</dt>
                <dd>{answer}</dd>
              </div>
            );
          })}
        </dl>
      </section>
    </div>
  );
}
