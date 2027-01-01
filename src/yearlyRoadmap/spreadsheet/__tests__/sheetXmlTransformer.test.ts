import { describe, expect, it } from 'vitest';

import { exampleSpeciesCommonNameToCellAddresses } from './testData/exampleSpeciesCommonNameToCellAddresses';
import { exampleSpeciesCommonNameToRelationshipId } from './testData/exampleSpeciesCommonNameToRelationshipId';
import sheetXmlRaw from './testData/sheetXml.txt?raw';
import { sheetXmlTransformer } from '../sheetXmlTransformer';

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
