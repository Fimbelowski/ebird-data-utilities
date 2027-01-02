import { describe, expect, it } from 'vitest';

import { ebirdTaxonomy } from '../../../YearlyRoadmapNew/__testData__/ebirdTaxonomy';
import { exampleLocationCode } from '../../../YearlyRoadmapNew/__testData__/yearlyRoadmapOptions';
import { exampleSpeciesCommonNameToCellAddresses } from './testData/exampleSpeciesCommonNameToCellAddresses';
import { exampleSpeciesCommonNameToRelationshipId } from './testData/exampleSpeciesCommonNameToRelationshipId';
import { relationshipsXml } from './testData/xml';
import { sheetRelationshipsTransformer } from '../sheetRelationshipsTransformer';

describe('sheetRelationshipsTransformer', () => {
  it('matches snapshots', () => {
    expect(
      sheetRelationshipsTransformer(relationshipsXml, {
        ebirdTaxonomy,
        includeLocationCodeInLinks: true,
        locationCode: exampleLocationCode,
        speciesCommonNameToCellAddresses:
          exampleSpeciesCommonNameToCellAddresses,
        speciesCommonNameToRelationshipId:
          exampleSpeciesCommonNameToRelationshipId,
      }),
    ).toMatchSnapshot();

    expect(
      sheetRelationshipsTransformer(relationshipsXml, {
        ebirdTaxonomy,
        includeLocationCodeInLinks: false,
        locationCode: exampleLocationCode,
        speciesCommonNameToCellAddresses:
          exampleSpeciesCommonNameToCellAddresses,
        speciesCommonNameToRelationshipId:
          exampleSpeciesCommonNameToRelationshipId,
      }),
    ).toMatchSnapshot();
  });
});
