import { describe, expect, it } from 'vitest';
import { profile } from '../data/profile';
import { capabilityGroups } from '../data/expertise';
import { milestones } from '../data/journey';

describe('profile and content integrity', () => {
  it('records the verified identity facts', () => {
    expect(profile.name).toBe('Anwar Abbas');
    expect(profile.email).toBe('sixoratechnologies@gmail.com');
    expect(profile.matriculation).toContain('94%');
    expect(profile.location).toContain('Balochistan');
  });

  it('organises expertise into the three declared groups', () => {
    expect(capabilityGroups.map((g) => g.id)).toEqual(['development', 'ai', 'creative']);
  });

  it('labels every capability with an evidence level and never a percentage', () => {
    const allowed = new Set(['Demonstrated', 'Familiar', 'Learning', 'Exploring']);
    for (const group of capabilityGroups) {
      for (const capability of group.capabilities) {
        expect(allowed.has(capability.evidence)).toBe(true);
        expect(capability.note).not.toMatch(/\d+\s*%/);
      }
    }
  });

  it('contains the eight verified journey milestones in order', () => {
    expect(milestones).toHaveLength(8);
    expect(milestones.map((m) => m.marker)).toEqual(['01', '02', '03', '04', '05', '06', '07', '08']);
    expect(milestones[1].description).toContain('94%');
  });
});
