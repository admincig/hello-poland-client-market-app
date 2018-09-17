import _uniq from 'lodash/uniq';
import getSinglePoolDefinitions from '@hello-poland/commons/utils/ticket-pool-parser/getSinglePoolDefinitions';
import constants from '@hello-poland/commons/utils/ticket-pool-parser/constants';
import format from '@hello-poland/commons/utils/ticket-pool-parser/format';

/**
 * Returns non-cyclic pools as list of available days
 *
 * @method
 * @param poolDefinitions
 * @param options
 * @return {string[]}
 */
export default function getSinglePoolDefinitionsAsDaysWithTimeZone(poolDefinitions, options = {}) {
  const result = getSinglePoolDefinitions(poolDefinitions, options)
    .map(poolDefinition => format(poolDefinition.startDate, constants.DATE_FORMAT))
    .sort();

  return _uniq(result);
}
