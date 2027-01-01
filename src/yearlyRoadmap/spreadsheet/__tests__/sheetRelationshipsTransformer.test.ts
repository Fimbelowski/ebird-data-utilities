import { describe, expect, it } from 'vitest';

import { ebirdTaxonomy } from '../../../testData/ebirdTaxonomy';
import { exampleLocationCode } from '../../../testData/yearlyRoadmapOptions';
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
