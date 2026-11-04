import type { Metadata } from 'next';
import { site } from '../config/site';

export const siteDescription = '11년생 자퇴생 하준의 포트폴리오.';
const image = {
  url: '/assets/og-portfolio.png',
  width: 1200,
  height: 630,
  alt: '정하준 · Full-stack Developer 포트폴리오',
};

export function pageMetadata(
  title: string,
  pathname: string,
  description = siteDescription,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      type: 'website',
      locale: 'ko_KR',
      siteName: site.title,
      title: title === site.title ? title : `${title} · ${site.name}`,
      description,
      url: pathname,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: title === site.title ? title : `${title} · ${site.name}`,
      description,
      images: [image],
    },
  };
}
