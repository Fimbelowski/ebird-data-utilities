import type { Feature } from 'write-excel-file/browser';

import { buildSpeciesCommonNameToRelationshipId } from './buildSpeciesCommonNameToRelationshipId';
import type { EbirdTaxonomy } from '../../YearlyRoadmapNew/EbirdTaxonomy/EbirdTaxonomy';
import { sheetRelationshipsTransformer } from './sheetRelationshipsTransformer';
import { sheetXmlTransformer } from './sheetXmlTransformer';
import type { YearlyRoadmap } from '../../YearlyRoadmapNew/components/YearlyRoadmap/types';

export function buildSheetLinkFeature(
  ebirdTaxonomy: EbirdTaxonomy,
  speciesCommonNameToCellAddresses: Map<string, Set<string>>,
  locationCode: string,
  includeLocationCodeInLinks: boolean,
  acceptableSpeciesCommonNames: YearlyRoadmap['acceptableSpeciesCommonNames'],
) {
  const speciesCommonNameToRelationshipId =
    buildSpeciesCommonNameToRelationshipId(acceptableSpeciesCommonNames);

  const feature: Feature<any> = {
    files: {
      transform: {
        'xl/worksheets/_rels/sheet{id}.xml.rels': {
          transform: (content) =>
            sheetRelationshipsTransformer(content, {
              ebirdTaxonomy,
              includeLocationCodeInLinks,
              locationCode,
              speciesCommonNameToCellAddresses,
              speciesCommonNameToRelationshipId,
            }),
        },
        'xl/worksheets/sheet{id}.xml': {
          transform: (content) =>
            sheetXmlTransformer(content, {
              speciesCommonNameToCellAddresses,
              speciesCommonNameToRelationshipId,
            }),
        },
      },
    },
  };

  return feature;
}
