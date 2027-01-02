import {
  appendMarkupInsideElement,
  findElement,
} from 'write-excel-file/utility';
import type { EbirdTaxonomy } from '../../YearlyRoadmapNew/EbirdTaxonomy/EbirdTaxonomy';

interface Options {
  ebirdTaxonomy: EbirdTaxonomy;
  includeLocationCodeInLinks: boolean;
  locationCode: string;
  speciesCommonNameToCellAddresses: Map<string, Set<string>>;
  speciesCommonNameToRelationshipId: Map<string, string>;
}

export function sheetRelationshipsTransformer(
  content: string,
  {
    ebirdTaxonomy,
    includeLocationCodeInLinks,
    locationCode,
    speciesCommonNameToCellAddresses,
    speciesCommonNameToRelationshipId,
  }: Options,
) {
  const relationshipsElement = findElement(content, 'Relationships');

  if (relationshipsElement === undefined) {
    throw new Error('Could not find relationships element.');
  }

  const relationshipElements = Array.from(
    speciesCommonNameToCellAddresses.keys(),
  ).reduce((accumulator, currentSpeciesCommonName) => {
    const relationshipId = speciesCommonNameToRelationshipId.get(
      currentSpeciesCommonName,
    );

    if (relationshipId === undefined) {
      throw new Error(
        `Could not find relationship ID for species: ${currentSpeciesCommonName}`,
      );
    }

    const type =
      'http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink';
    const target = ebirdTaxonomy.getSpeciesPageLink(
      currentSpeciesCommonName,
      locationCode,
      includeLocationCodeInLinks,
    );

    const relationshipTag = `<Relationship Id="${relationshipId}" Type="${type}" Target="${target}" TargetMode="External" />`;

    return `${accumulator}${relationshipTag}`;
  }, '');

  const contentWithAddedRelationships = appendMarkupInsideElement(
    content,
    relationshipsElement,
    relationshipElements,
  );

  return contentWithAddedRelationships;
}
