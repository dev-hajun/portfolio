import { createContext, useContext, type ReactNode } from 'react';
import type { HomeData } from '../types/portfolio';
import { portfolioData } from '../data/portfolio';
import { useResource } from '../hooks/useResource';

type HomeResource = {
  data: HomeData | null;
  error: Error | null;
  loading: boolean;
  retry: () => void;
};

const PortfolioContext = createContext<HomeResource | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const resource = useResource(portfolioData.home);
  return <PortfolioContext value={resource}>{children}</PortfolioContext>;
}

export function usePortfolio() {
  const resource = useContext(PortfolioContext);
  if (!resource) {
    throw new Error('PortfolioProvider가 필요합니다.');
  }
  return resource;
}
