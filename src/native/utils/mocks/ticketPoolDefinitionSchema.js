import _isPlainObject from 'lodash/isPlainObject';
import _isString from 'lodash/isString';

const schema = {
  id: 1,
  name: 'Example ticket pool',
  availableTicketsNumber: 100,
  frequencyData: null,
  startDate: '2018-08-30T08:25:55.070Z',
  endDate: '2018-08-30T08:25:55.070Z',
  entryStartDate: '2018-08-30T08:25:55.070Z',
  entryEndDate: '2018-08-30T08:25:55.070Z',
  sightEventId: 1,
};

export function getTicketPoolDefinitionSchema(date) {
  let variant;

  if (_isString(date)) {
    variant = {
      startDate: date,
      endDate: date,
      entryStartDate: date,
      entryEndDate: date,
    };
  } else if (_isPlainObject(date)) {
    variant = { ...date };
  }

  return {
    ...schema,
    ...variant,
  }
}

export default schema;
