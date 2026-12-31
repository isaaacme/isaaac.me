'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ANALYTICS_CONSENT_EVENT,
  flushPendingEvents,
  GA_MEASUREMENT_ID,
  getAnalyticsConsent,
  trackEvent,
  type AnalyticsConsent,
} from '@/lib/analytics';

const GOOGLE_SCRIPT_ID = 'isaaac-google-analytics';
const DOWNLOAD_EXTENSION = /\.([a-z0-9]{2,8})$/i;

function pagePath() {
  return window.location.pathname;
}

function compactText(value: string | null | undefined) {
  return value?.replace(/\s+/g, ' ').trim().slice(0, 100) || undefined;
}

function elementLabel(element: Element | null) {
  return compactText(
    element?.getAttribute('aria-label') ||
      element?.getAttribute('data-analytics-label') ||
      element?.textContent,
  );
}

function formDetails(form: HTMLFormElement) {
  return {
    form_id: compactText(form.id),
    form_name: compactText(form.getAttribute('name')),
    form_destination: form.getAttribute('action')
      ? new URL(form.action, window.location.origin).pathname
      : pagePath(),
  };
}

function linkEvent(anchor: HTMLAnchorElement) {
  const rawHref = anchor.getAttribute('href') || '';
  const base = {
    link_text: elementLabel(anchor),
    link_id: compactText(anchor.id),
    page_path: pagePath(),
  };
  if (rawHref.startsWith('mailto:'))
    return { name: 'contact_click', parameters: { ...base, contact_method: 'email' } };
  if (rawHref.startsWith('tel:'))
    return { name: 'contact_click', parameters: { ...base, contact_method: 'phone' } };
  if (rawHref.startsWith('#'))
    return { name: 'anchor_click', parameters: { ...base, anchor_target: rawHref.slice(1) || 'top' } };

  try {
    const url = new URL(anchor.href, window.location.origin);
    const download = url.pathname.match(DOWNLOAD_EXTENSION);
    if (download)
      return {
        name: 'file_download',
        parameters: {
          ...base,
          file_extension: download[1].toLowerCase(),
          file_name: url.pathname.split('/').pop(),
          link_url: url.pathname,
        },
      };
    if (url.origin !== window.location.origin)
      return {
        name: 'outbound_click',
        parameters: { ...base, link_domain: url.hostname, link_url: url.origin + url.pathname },
      };
    return { name: 'link_click', parameters: { ...base, link_url: url.pathname } };
  } catch {
    return { name: 'link_click', parameters: base };
  }
}

function injectGoogleScript() {
  if (document.getElementById(GOOGLE_SCRIPT_ID)) return;
  const script = document.createElement('script');
  script.id = GOOGLE_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.append(script);
}

let gaInitialized = false;

function loadGoogleAnalytics() {
  if (gaInitialized || document.getElementById(GOOGLE_SCRIPT_ID)) return;
  if (!window.location.hostname.endsWith('isaaac.me')) return;
  gaInitialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params -- gtag.js only processes arguments objects; arrays are ignored
    window.dataLayer?.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: false,
    allow_ad_personalization_signals: false,
    allow_google_signals: false,
  });
  flushPendingEvents();

  // Defer the 160KB gtag.js payload until after load + idle; the dataLayer
  // stub above queues any events pushed in the meantime.
  const injectWhenIdle = () => {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(injectGoogleScript, { timeout: 3000 });
    } else {
      window.setTimeout(injectGoogleScript, 1500);
    }
  };
  if (document.readyState === 'complete') injectWhenIdle();
  else window.addEventListener('load', injectWhenIdle, { once: true });
}

export function AnalyticsTracker() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<AnalyticsConsent | null>(() => getAnalyticsConsent());
  const enabled = consent !== 'denied';

  useEffect(() => {
    const handleConsent = (event: Event) =>
      setConsent((event as CustomEvent<AnalyticsConsent>).detail);
    window.addEventListener(ANALYTICS_CONSENT_EVENT, handleConsent);
    return () => window.removeEventListener(ANALYTICS_CONSENT_EVENT, handleConsent);
  }, []);

  useEffect(() => {
    if (enabled) loadGoogleAnalytics();
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    trackEvent('page_view', {
      page_location: window.location.href,
      page_path: pathname,
      page_title: document.title,
    });
  }, [enabled, pathname]);

  useEffect(() => {
    if (!enabled) return;

    const startedForms = new WeakSet<HTMLFormElement>();
    const click = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest("a, button, [role='button']");
      if (!interactive) return;

      if (interactive instanceof HTMLAnchorElement) {
        const eventDetails = linkEvent(interactive);
        trackEvent(eventDetails.name, eventDetails.parameters);
        return;
      }

      trackEvent('button_click', {
        button_label: elementLabel(interactive),
        button_id: compactText(interactive.id),
        button_type: interactive.getAttribute('type') || 'button',
        page_path: pagePath(),
      });
    };
    const focus = (event: FocusEvent) => {
      const field = event.target instanceof Element ? event.target.closest('input, textarea, select') : null;
      const form = field?.closest('form');
      if (!form || startedForms.has(form)) return;
      startedForms.add(form);
      trackEvent('form_start', { ...formDetails(form), page_path: pagePath() });
    };
    const submit = (event: Event) => {
      const form = event.target instanceof HTMLFormElement ? event.target : null;
      if (!form) return;
      const submitter = (event as SubmitEvent).submitter;
      trackEvent('form_submit', {
        ...formDetails(form),
        form_submit_text: submitter instanceof Element ? elementLabel(submitter) : undefined,
        page_path: pagePath(),
      });
    };
    const toggle = (event: Event) => {
      const details = event.target instanceof HTMLDetailsElement ? event.target : null;
      if (!details?.open) return;
      trackEvent('details_open', {
        details_label: elementLabel(details.querySelector('summary')),
        page_path: pagePath(),
      });
    };
    const mediaPlay = (event: Event) => {
      const media = event.target instanceof HTMLMediaElement ? event.target : null;
      if (!media) return;
      trackEvent('media_play', {
        media_type: media.tagName.toLowerCase(),
        page_path: pagePath(),
      });
    };

    const milestones = [25, 50, 75, 90];
    const trackedMilestones = new Set<number>();
    let animationFrame: number | null = null;
    const measureScroll = () => {
      animationFrame = null;
      const maximum = document.documentElement.scrollHeight - window.innerHeight;
      if (maximum <= 0) return;
      const percent = Math.round((window.scrollY / maximum) * 100);
      milestones
        .filter((milestone) => percent >= milestone && !trackedMilestones.has(milestone))
        .forEach((milestone) => {
          trackedMilestones.add(milestone);
          trackEvent('scroll_depth', { percent_scrolled: milestone, page_path: pagePath() });
        });
    };
    const scroll = () => {
      if (animationFrame === null) animationFrame = window.requestAnimationFrame(measureScroll);
    };

    document.addEventListener('click', click, true);
    document.addEventListener('focusin', focus, true);
    document.addEventListener('submit', submit, true);
    document.addEventListener('toggle', toggle, true);
    document.addEventListener('play', mediaPlay, true);
    window.addEventListener('scroll', scroll, { passive: true });
    measureScroll();

    return () => {
      document.removeEventListener('click', click, true);
      document.removeEventListener('focusin', focus, true);
      document.removeEventListener('submit', submit, true);
      document.removeEventListener('toggle', toggle, true);
      document.removeEventListener('play', mediaPlay, true);
      window.removeEventListener('scroll', scroll);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, [enabled, pathname]);

  return null;
}
