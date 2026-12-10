import parseRawEbirdTaxonomy from './parseRawEbirdTaxonomy';
import rawEbirdTaxonomy from './rawEbirdTaxonomy.txt?raw';
import { ALL_TAXONOMY_CATEGORIES, type TaxonomyCategory } from './types';

const SPECIES_PAGE_LINK_BASE = 'https://ebird.org/species';

export default class EbirdTaxonomy {
  private taxonCommonNameToParsedTaxon =
    parseRawEbirdTaxonomy(rawEbirdTaxonomy);

  public getSpeciesPageLink(
    speciesCommonName: string,
    locationCode: string,
    includeLocationCode: boolean,
  ) {
    const ebirdSpecies = this.getTaxonOrThrow(speciesCommonName);

    let link = `${SPECIES_PAGE_LINK_BASE}/${ebirdSpecies.speciesCode}`;

    if (includeLocationCode) {
      link = `${link}/${locationCode}`;
    }

    return link;
  }

  public getTaxon(taxonCommonName: string) {
    return this.getTaxonOrThrow(taxonCommonName);
  }

  private getTaxonOrThrow(taxonCommonName: string) {
    const taxon = this.taxonCommonNameToParsedTaxon.get(taxonCommonName);

    if (taxon === undefined) {
      throw new Error(`Unrecognized taxon: ${taxonCommonName}`);
    }

    return taxon;
  }

  public static isValidTaxonomyCategory(
    maybeValidTaxonomyCategory: string,
  ): maybeValidTaxonomyCategory is TaxonomyCategory {
    // @ts-ignore
    return ALL_TAXONOMY_CATEGORIES.includes(maybeValidTaxonomyCategory);
  }

  public set rawEbirdTaxonomy(newRawEbirdTaxonomy: string) {
    this.taxonCommonNameToParsedTaxon =
      parseRawEbirdTaxonomy(newRawEbirdTaxonomy);
  }
}
