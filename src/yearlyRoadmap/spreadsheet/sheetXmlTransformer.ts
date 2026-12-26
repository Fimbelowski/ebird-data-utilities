import {
  getOrderOfSiblings,
  insertElementMarkupAccordingToOrderOfSiblings,
} from 'write-excel-file/utility';

interface Options {
  speciesCommonNameToCellAddresses: Map<string, Set<string>>;
  speciesCommonNameToRelationshipId: Map<string, string>;
}

export default function sheetXmlTransformer(
  content: string,
  {
    speciesCommonNameToCellAddresses,
    speciesCommonNameToRelationshipId,
  }: Options,
) {
  const childHyperlinks = Array.from(
    speciesCommonNameToCellAddresses.entries(),
  ).reduce((outerAccumulator, [speciesCommonName, cellAddresses], index) => {
    const relationshipId =
      speciesCommonNameToRelationshipId.get(speciesCommonName);

    if (relationshipId === undefined) {
      throw new Error(
        `Could not find relationship ID for species: ${speciesCommonName}`,
      );
    }

    const hyperlinks = Array.from(cellAddresses.values()).reduce(
      (innerAccumulator, currentCellAddress) => {
        const hyperlink = `<hyperlink ref="${currentCellAddress}" r:id="${relationshipId}" />`;

        return `${innerAccumulator}${hyperlink}`;
      },
      '',
    );

    return `${outerAccumulator}${hyperlinks}`;
  }, '');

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
}
