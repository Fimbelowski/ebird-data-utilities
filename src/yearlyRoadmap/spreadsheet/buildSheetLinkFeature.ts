import type { Feature } from 'write-excel-file/browser';
import {
  appendMarkupInsideElement,
  findElement,
  getOrderOfSiblings,
  insertElementMarkupAccordingToOrderOfSiblings,
} from 'write-excel-file/utility';

import type EbirdTaxonomy from '../../ebirdTaxonomy/EbirdTaxonomy';

function buildRelationshipId(index: number) {
  return `rId-speciesLinks-${index + 1}`;
}

export default function buildSheetLinkFeature(
  ebirdTaxonomy: EbirdTaxonomy,
  speciesCommonNameToCellAddresses: Map<string, Set<string>>,
  locationCode: string,
  includeLocationCodeInLinks: boolean,
) {
  const speciesCommonNameToRelationshipId = new Map<string, string>();

  const feature: Feature<any> = {
    files: {
      transform: {
        'xl/worksheets/_rels/sheet{id}.xml.rels': {
          transform: (content) => {
            const relationshipsElement = findElement(content, 'Relationships');

            if (relationshipsElement === undefined) {
              throw new Error('Could not find relationships element.');
            }

            const relationshipElements = Array.from(
              speciesCommonNameToCellAddresses.keys(),
            ).reduce((accumulator, currentSpeciesCommonName, currentIndex) => {
              const id = speciesCommonNameToRelationshipId.getOrInsert(
                currentSpeciesCommonName,
                buildRelationshipId(currentIndex),
              );

              const type =
                'http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink';
              const target = ebirdTaxonomy.getSpeciesPageLink(
                currentSpeciesCommonName,
                locationCode,
                includeLocationCodeInLinks,
              );

              const relationshipTag = `<Relationship Id="${id}" Type="${type}" Target="${target}" TargetMode="External" />`;

              return `${accumulator}${relationshipTag}`;
            }, '');

            const contentWithAddedRelationships = appendMarkupInsideElement(
              content,
              relationshipsElement,
              relationshipElements,
            );

            return contentWithAddedRelationships;
          },
        },
        'xl/worksheets/sheet{id}.xml': {
          transform: (content) => {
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
