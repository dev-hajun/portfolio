import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteLayout } from '../components/layout/SiteLayout';
import { Footer } from '../components/layout/Footer';
import { site } from '../config/site';
import { pageMetadata } from '../lib/metadata';
import '../styles/index.css';

export const metadata: Metadata = {
  ...pageMetadata(site.title, '/'),
  metadataBase: new URL('https://hajun.dev'),
  title: { default: site.title, template: `%s · ${site.name}` },
  authors: [{ name: site.name }],
  keywords: ['정하준', 'Hajun Jeong', '하준의 포트폴리오', '풀스택 개발자'],
  icons: { icon: [{ url: '/assets/favicon.svg', type: 'image/svg+xml', sizes: 'any' }] },
  verification: {
    other: { 'naver-site-verification': '8e5d3e03c389dea7accdce3b0e25fe4a9416a3d1' },
  },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <SiteLayout footer={<Footer />}>{children}</SiteLayout>
      </body>
    </html>
  );
}
