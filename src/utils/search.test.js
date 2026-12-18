import fs from 'fs';
import path from 'path';
import { filterServicesByQuery } from './search';

describe('filterServicesByQuery', () => {
  const dbPath = path.resolve(process.cwd(), 'db.json');
  const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  const allServices = db.services;

  it('returns only AC Repair when searching "AC Repair" across all 25 services', () => {
    const matches = filterServicesByQuery(allServices, 'AC Repair');
    expect(matches.map((s) => s.title)).toEqual(['AC Repair']);
  });

  it('returns all repair-related services when searching "repair"', () => {
    const matches = filterServicesByQuery(allServices, 'repair');
    expect(matches.length).toBeGreaterThan(4);
    expect(matches.some((s) => s.title === 'Electrician')).toBe(true);
    expect(matches.some((s) => s.title === 'AC Repair')).toBe(true);
  });

  it('returns partial prefix matches like "elec"', () => {
    const matches = filterServicesByQuery(allServices, 'elec');
    expect(matches.map((s) => s.title)).toEqual(['Electrician']);
  });
});
