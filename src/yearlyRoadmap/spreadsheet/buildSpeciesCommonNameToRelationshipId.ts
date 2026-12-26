import type { YearlyRoadmap } from '../../components/YearlyRoadmap/types';

const RELATIONSHIP_ID_PREFIX = 'rId-speciesLinks';

export default function buildSpeciesCommonNameToRelationshipId(
  acceptableSpeciesCommonNames: YearlyRoadmap['acceptableSpeciesCommonNames'],
) {
  const speciesCommonNameToRelationshipId = new Map<string, string>();

  Array.from(acceptableSpeciesCommonNames).forEach(
    (speciesCommonName, index) => {
      speciesCommonNameToRelationshipId.set(
        speciesCommonName,
        `${RELATIONSHIP_ID_PREFIX}-${index + 1}`,
      );
    },
  );

  return speciesCommonNameToRelationshipId;
}
