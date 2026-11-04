import education from '../../content/education.json';
import projects from '../../content/project.json';
import awards from '../../content/award.json';
import certifications from '../../content/certification.json';
import activities from '../../content/activity.json';
import otherActivities from '../../content/other-activity.json';
import home from '../../content/home.json';
import type { PortfolioContent } from '../types/portfolio';
import { createPortfolioData } from './queries';

const content = {
  education,
  projects,
  awards,
  certifications,
  activities,
  otherActivities,
  home,
} satisfies PortfolioContent;

export const portfolioData = createPortfolioData(content);
