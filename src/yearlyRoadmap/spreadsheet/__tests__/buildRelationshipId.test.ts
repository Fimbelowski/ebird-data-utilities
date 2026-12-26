import { describe, expect, it } from 'vitest';

import buildRelationshipId from '../buildRelationshipId';

describe('buildRelationshipId', () => {
  it('returns the correct relationship ID when passed an index', () => {
    expect(buildRelationshipId(0)).toBe('rId-speciesLinks-1');
    expect(buildRelationshipId(1)).toBe('rId-speciesLinks-2');
    expect(buildRelationshipId(2)).toBe('rId-speciesLinks-3');
    expect(buildRelationshipId(99)).toBe('rId-speciesLinks-100');
    expect(buildRelationshipId(999)).toBe('rId-speciesLinks-1000');
  });
});
