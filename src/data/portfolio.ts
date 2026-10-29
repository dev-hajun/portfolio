import content from '../../content/portfolio.json';
import type { PortfolioContent } from '../types/portfolio';
import { createPortfolioData } from './queries';

export const portfolioData = createPortfolioData(content as PortfolioContent);
