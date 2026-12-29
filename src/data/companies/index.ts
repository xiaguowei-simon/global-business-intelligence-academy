import { CompanyDossier, SectorId } from '../../types/domain';
import { TECH_COMPANIES } from './tech';
import { CONSUMER_COMPANIES } from './consumer';
import { LUXURY_COMPANIES } from './luxury';
import { AUTO_COMPANIES } from './auto';
import { CHINA_INTERNET_COMPANIES } from './chinaInternet';
import { GAMING_MEDIA_COMPANIES } from './gamingMedia';

export const ALL_COMPANIES: CompanyDossier[] = [
  ...TECH_COMPANIES,
  ...CONSUMER_COMPANIES,
  ...LUXURY_COMPANIES,
  ...AUTO_COMPANIES,
  ...CHINA_INTERNET_COMPANIES,
  ...GAMING_MEDIA_COMPANIES,
];

export const COMPANY_MAP: Record<string, CompanyDossier> = Object.fromEntries(
  ALL_COMPANIES.map((c) => [c.id, c])
);

export function getCompanyById(id: string): CompanyDossier | undefined {
  return COMPANY_MAP[id];
}

export function getCompaniesBySector(sector: SectorId, includeSecondary = true): CompanyDossier[] {
  return ALL_COMPANIES.filter(
    (c) =>
      c.sector === sector ||
      (includeSecondary && Array.isArray(c.secondarySectors) && c.secondarySectors.includes(sector))
  );
}

export function getFeaturedCompanies(): CompanyDossier[] {
  return ALL_COMPANIES.filter((c) => c.featured);
}
