import type { Feature } from 'write-excel-file/browser';
import {
  getOrderOfSiblings,
  insertElementMarkupAccordingToOrderOfSiblings,
} from 'write-excel-file/utility';

import buildSpeciesCommonNameToRelationshipId from './buildSpeciesCommonNameToRelationshipId';
import type EbirdTaxonomy from '../../ebirdTaxonomy/EbirdTaxonomy';
import sheetRelationshipsTransformer from './sheetRelationshipsTransformer';
import type { YearlyRoadmap } from '../../components/YearlyRoadmap/types';

function buildRelationshipId(index: number) {
  return `rId-speciesLinks-${index + 1}`;
}

export default function buildSheetLinkFeature(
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
          transform: (content) => {
            console.log(content);
            const childHyperlinks = Array.from(
              speciesCommonNameToCellAddresses.entries(),
            ).reduce(
              (outerAccumulator, [speciesCommonName, cellAddresses], index) => {
                const relationshipId =
                  speciesCommonNameToRelationshipId.getOrInsert(
                    speciesCommonName,
                    buildRelationshipId(index),
                  );

                const hyperlinks = Array.from(cellAddresses.values()).reduce(
                  (innerAccumulator, currentCellAddress) => {
                    const hyperlink = `<hyperlink ref="${currentCellAddress}" r:id="${relationshipId}" />`;

                    return `${innerAccumulator}${hyperlink}`;
                  },
                  '',
                );

                return `${outerAccumulator}${hyperlinks}`;
              },
              '',
            );

            const hyperlinks = `<hyperlinks>${childHyperlinks}</hyperlinks>`;

            const orderOfSiblings = getOrderOfSiblings(
              'xl/worksheets/sheet{id}.xml',
              'worksheet',
            );

            if (orderOfSiblings === undefined) {
              throw new Error('Order of siblings cannot be undefined.');
            }

            const contentWithAddedHyperlinks =
              insertElementMarkupAccordingToOrderOfSiblings(
                content,
                hyperlinks,
                orderOfSiblings,
                'worksheet',
              );

            return contentWithAddedHyperlinks;
          },
        },
      },
    },
  };

  return feature;
}
