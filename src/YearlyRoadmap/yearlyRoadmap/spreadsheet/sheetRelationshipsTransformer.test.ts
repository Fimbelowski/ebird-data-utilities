import { describe, expect, it } from 'vitest';

import { ebirdTaxonomy } from '../../__testData__/ebirdTaxonomy';
import { exampleLocationCode } from '../../__testData__/yearlyRoadmapOptions';
import { exampleSpeciesCommonNameToCellAddresses } from './__testData__/exampleSpeciesCommonNameToCellAddresses';
import { exampleSpeciesCommonNameToRelationshipId } from './__testData__/exampleSpeciesCommonNameToRelationshipId';
import { relationshipsXml } from './__testData__/xml';
import { sheetRelationshipsTransformer } from './sheetRelationshipsTransformer';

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
