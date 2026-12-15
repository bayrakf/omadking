/**
 * Mobile-native HTML shell (`npx expo export --platform web`).
 *
 * - Safe-area support (`viewport-fit=cover`, `interactive-widget=resizes-content`)
 *   without disabling accessibility pinch-zoom.
 * - Dual-scheme `theme-color` & `color-scheme` matching SBB Fahrplan-Taktik:
 *   Daylight Bahnsteig (#F6F5F0) and Night Express (#0E1115).
 */
import { ScrollViewStyleReset } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

const PRELOAD_STYLE = `
:root { color-scheme: light dark; }
@media (prefers-color-scheme: dark) {
  html, body { background-color: #0E1115; color: #F4F3EE; }
}
@media (prefers-color-scheme: light) {
  html, body { background-color: #F6F5F0; color: #141619; }
}
html, body {
  margin: 0;
  padding: 0;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
#root { min-height: 100%; min-height: 100dvh; display: flex; flex-direction: column; }
`;

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content"
        />
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#F6F5F0" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0E1115" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <title>OMADCoach</title>
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: PRELOAD_STYLE }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
