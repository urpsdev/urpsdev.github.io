// Order here is the order on the Clients page.
export const sectors = {
  government: 'Government and public bodies',
  infrastructure: 'Infrastructure and construction',
  energy: 'Energy and water',
  realestate: 'Real estate and housing',
  healthcare: 'Healthcare',
  education: 'Education',
} as const;

export type Sector = keyof typeof sectors;
export const sectorIds = Object.keys(sectors) as [Sector, ...Sector[]];
