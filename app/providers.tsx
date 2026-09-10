'use client';

import posthog from 'posthog-js';
import { PostHogProvider } from 'posthog-js/react';
import { ReactNode, useEffect } from 'react';
import { LangProvider } from './context/LangContext';

/**
 * init runs inside an effect, not at module scope.
 *
 * At module scope this ran during hydration and the site sent nothing from
 * production for three months: the config request went out with the right key,
 * but no capture ever followed. Initialising from an effect is also what
 * PostHog documents for the App Router.
 *
 * capture_pageview is on. It was false, which handed pageviews to a manual
 * capture inside <Suspense> that depended on useSearchParams. Modern posthog-js
 * tracks SPA navigation on its own, so the manual path is one failure mode with
 * nothing to gain.
 */
function PostHogInit() {
  useEffect(() => {
    // .trim() is not defensive padding. The value stored in Vercel ended in a
    // newline, so init received a key with a trailing line break and PostHog
    // dropped every event without an error. The site reported nothing for
    // three months.
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim();
    if (!key) {
      // Loud on purpose: silence here is what hid the outage.
      console.warn('[posthog] NEXT_PUBLIC_POSTHOG_KEY missing, analytics disabled');
      return;
    }
    if (posthog.__loaded) return;

    posthog.init(key, {
      api_host: '/ingest',
      ui_host: 'https://us.posthog.com',
      capture_pageview: true,
      capture_pageleave: true,
      autocapture: true,
    });
    posthog.register({ app: 'portfolio' });
  }, []);

  return null;
}

export function CSPostHogProvider({ children }: { children: ReactNode }) {
  return (
    <LangProvider>
      <PostHogProvider client={posthog}>
        <PostHogInit />
        {children}
      </PostHogProvider>
    </LangProvider>
  );
}
