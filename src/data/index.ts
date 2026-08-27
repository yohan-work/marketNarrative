import { companies } from './companies';
import { narratives } from './narratives';

export { companies, narratives };
export { narrativeShifts } from './shifts';
export { getNarrativeSnapshot, getShiftDelta, narrativeHistory } from './timeline';

export const narrativeById = new Map(narratives.map((narrative) => [narrative.id, narrative]));
export const companyByTicker = new Map(companies.map((company) => [company.ticker, company]));
