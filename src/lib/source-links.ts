import { hasText } from './content';

const services = [
  {
    hosts: ['github.com'],
    title: 'GitHub',
    icon: '/assets/github.svg',
  },
  {
    hosts: ['figma.com'],
    title: 'Figma',
    icon: 'https://static.figma.com/app/icon/1/icon-192.png',
  },
  {
    hosts: ['notion.so', 'notion.site', 'notion.com'],
    title: 'Notion',
    icon: 'https://www.notion.so/images/favicon.ico',
  },
] as const;

export function sourceLink(value?: string | null) {
  if (!hasText(value)) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    const hostname = url.hostname.toLowerCase().replace(/\.$/, '');
    const service = services.find((entry) =>
      entry.hosts.some((host) => hostname === host || hostname.endsWith(`.${host}`)),
    );
    return { href: url.href, title: service?.title ?? '링크 보기', icon: service?.icon };
  } catch {
    return null;
  }
}
