import { describe, expect, it } from 'vitest';

import { exampleSpeciesCommonNameToCellAddresses } from './__testData__/exampleSpeciesCommonNameToCellAddresses';
import { exampleSpeciesCommonNameToRelationshipId } from './__testData__/exampleSpeciesCommonNameToRelationshipId';
import sheetXmlRaw from './__testData__/sheetXml.txt?raw';
import { sheetXmlTransformer } from './sheetXmlTransformer';

describe('sheetXmlTransformer', () => {
  it('matches snapshots', () => {
    expect(
      sheetXmlTransformer(sheetXmlRaw, {
        speciesCommonNameToCellAddresses:
          exampleSpeciesCommonNameToCellAddresses,
        speciesCommonNameToRelationshipId:
          exampleSpeciesCommonNameToRelationshipId,
      }),
    ).toMatchSnapshot();
  });
});
