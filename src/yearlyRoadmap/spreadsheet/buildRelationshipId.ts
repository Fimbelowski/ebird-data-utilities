const RELATIONSHIP_ID_PREFIX = 'rId-speciesLinks-';

export default function buildRelationshipId(index: number) {
  return `${RELATIONSHIP_ID_PREFIX}${index + 1}`;
}
