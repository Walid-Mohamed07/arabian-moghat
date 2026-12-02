'use client';

import { useEffect } from 'react';
import {
  useAppStore,
  CMS_FONT_STACK_MAP,
  CmsFontFamily,
} from '@/store/useAppStore';

export function ThemeSync() {
  const { theme, lang, appearanceSettings, setAuthenticatedUser } = useAppStore();

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    root.lang = lang;
    root.style.colorScheme = theme;

    if (appearanceSettings) {
      const primary = appearanceSettings.primaryColor || '#C8A464';
      const secondary = appearanceSettings.secondaryColor || '#E6C786';
      const curtain = appearanceSettings.heroCurtainColor || '#D9822B';
      const darkBg = appearanceSettings.darkBgColor || '#0A0806';
      const darkCard = appearanceSettings.darkCardColor || '#14100C';
      const lightBg = appearanceSettings.lightBgColor || '#FAF6F0';
      const lightCard = appearanceSettings.lightCardColor || '#FFFFFF';

      root.style.setProperty('--gold-primary', primary);
      root.style.setProperty('--gold-light', secondary);
      root.style.setProperty('--hero-curtain', curtain);
      root.style.setProperty('--custom-dark-bg', darkBg);
      root.style.setProperty('--custom-dark-card', darkCard);
      root.style.setProperty('--custom-light-bg', lightBg);
      root.style.setProperty('--custom-light-card', lightCard);

      const headerFontKey = (appearanceSettings.headerFont ||
        appearanceSettings.headingFont ||
        'instrument-serif') as CmsFontFamily;
      const bodyFontKey = (appearanceSettings.bodyFont ||
        appearanceSettings.arabicFont ||
        'cairo') as CmsFontFamily;

      const headerFontStack =
        CMS_FONT_STACK_MAP[headerFontKey] ||
        CMS_FONT_STACK_MAP['instrument-serif'];
      const bodyFontStack =
        CMS_FONT_STACK_MAP[bodyFontKey] || CMS_FONT_STACK_MAP['cairo'];

      root.style.setProperty('--cms-header-font', headerFontStack);
      root.style.setProperty('--cms-body-font', bodyFontStack);

      root.setAttribute('data-header-font', headerFontKey);
      root.setAttribute('data-body-font', bodyFontKey);
      root.setAttribute(
        'data-heading-style',
        appearanceSettings.headingStyle || 'normal'
      );
      root.setAttribute(
        'data-radius-scale',
        appearanceSettings.borderRadius || 'plush'
      );
      root.style.fontSize = `${appearanceSettings.fontScalePercent || 100}%`;

      const activeBg = theme === 'light' ? lightBg : darkBg;
      root.style.backgroundColor = activeBg;
      if (document.body) {
        document.body.style.backgroundColor = activeBg;
        document.body.style.fontFamily = bodyFontStack;
      }

      // Inject / update high-priority <style id="cms-live-engine"> in <head>
      // using clean, deterministic CSS cascade rules so all headers (h1-h6) and
      // all body tags (p, span, a, button, li, input, label, div) update immediately.
      let styleEl = document.getElementById(
        'cms-live-engine'
      ) as HTMLStyleElement | null;
      if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = 'cms-live-engine';
        document.head.appendChild(styleEl);
      }

      const headingStyleCss =
        appearanceSettings.headingStyle === 'italic-serif'
          ? 'font-style: italic !important;'
          : appearanceSettings.headingStyle === 'uppercase-tracked'
          ? 'text-transform: uppercase !important; letter-spacing: 0.04em !important;'
          : 'font-style: normal !important;';

      styleEl.textContent = `
        :root, html, body {
          --cms-header-font: ${headerFontStack} !important;
          --cms-body-font: ${bodyFontStack} !important;
          --gold-primary: ${primary} !important;
          --gold-light: ${secondary} !important;
          --hero-curtain: ${curtain} !important;
          --custom-dark-bg: ${darkBg} !important;
          --custom-dark-card: ${darkCard} !important;
          --custom-light-bg: ${lightBg} !important;
          --custom-light-card: ${lightCard} !important;
        }

        /* 1. Set 2: All Body, Paragraphs, Spans, Links, Buttons, Inputs, Lists across the whole web app */
        html body,
        html body p,
        html body span,
        html body a,
        html body button,
        html body input,
        html body textarea,
        html body select,
        html body label,
        html body li,
        html body td,
        html body th,
        html body small,
        html body div {
          font-family: ${bodyFontStack} !important;
        }

        /* 2. Set 1: All Headers (h1-h6) & Display Titles (plus nested spans/children) across the whole web app */
        html[lang] body h1,
        html[lang] body h2,
        html[lang] body h3,
        html[lang] body h4,
        html[lang] body h5,
        html[lang] body h6,
        html[lang] body .font-serif,
        html[lang] body .font-serif-display,
        html[lang] body h1 *,
        html[lang] body h2 *,
        html[lang] body h3 *,
        html[lang] body h4 *,
        html[lang] body h5 *,
        html[lang] body h6 *,
        html[lang] body .font-serif *,
        html[lang] body .font-serif-display * {
          font-family: ${headerFontStack} !important;
        }

        html[lang] body h1,
        html[lang] body h2,
        html[lang] body h1 *,
        html[lang] body h2 * {
          ${headingStyleCss}
        }

        /* 3. Font Preview Cards inside /admin/cms always render their own individual typeface preview */
        html[lang] body [data-cms-font-preview],
        html[lang] body [data-cms-font-preview] * {
          font-family: var(--preview-font-stack) !important;
          font-style: normal !important;
          text-transform: none !important;
        }
      `;
    }
  }, [theme, lang, appearanceSettings]);

  // Verify HTTP-Only session cookie with PostgreSQL on initial load
  useEffect(() => {
    fetch('/api/auth', { method: 'GET' })
      .then((res) => res.json())
      .then((data) => {
        if (data && data.authenticated && data.user) {
          setAuthenticatedUser(data.user);
        } else {
          setAuthenticatedUser(null);
        }
      })
      .catch(() => {});
  }, [setAuthenticatedUser]);

  return null;
}
