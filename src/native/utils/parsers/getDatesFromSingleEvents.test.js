import _cloneDeep from 'lodash/cloneDeep';
import format from 'date-fns/format';
import getDatesFromSingleEvents from './getDatesFromSingleEvents';
import { getTicketPoolDefinitionSchema } from '../mocks/ticketPoolDefinitionSchema';
import frequencyDataSchema from '../mocks/frequencyDataSchema';
import constants from "../constants";

function generateData({ itemsCount = 4, hasFrequency = true } = {}) {
  const data = [];

  for(let i = 0; i < itemsCount; i++) {
    const id = i + 1;
    const item = {
      ..._cloneDeep(getTicketPoolDefinitionSchema()),
      id,
      sightEventId: id,
    };

    if (hasFrequency) {
      item.frequencyData = _cloneDeep(frequencyDataSchema);
    }

    data.push(item);
  }

  return data;
}


describe('getDatesFromSingleEvents', () => {
  it('should return empty array if no data was provided', () => {
    const expectedValue = [];

    expect(getDatesFromSingleEvents()).toEqual(expectedValue);
    expect(getDatesFromSingleEvents({})).toEqual(expectedValue);
    expect(getDatesFromSingleEvents([])).toEqual(expectedValue);
  });

  it('should return empty array if none of the pools have empty frequency information', () => {
    const data = generateData();
    const expectedValue = [];

    expect(getDatesFromSingleEvents(data)).toEqual(expectedValue);
  });

  it('should return event dates for pools with no frequency', () => {
    const expectedValue = [
      format(new Date('2017-02-10T00:00Z'), constants.DATE_FORMAT),
      format(new Date('2018-11-02T00:00Z'), constants.DATE_FORMAT),
    ];
    const data = [
      getTicketPoolDefinitionSchema(expectedValue[0]),
      { ...getTicketPoolDefinitionSchema(), frequencyData: frequencyDataSchema },
      getTicketPoolDefinitionSchema(expectedValue[1]),
    ];

    expect(getDatesFromSingleEvents(data)).toEqual(expectedValue);
  });

  it('should return array of dates within specified interval', () => {
    const expectedValue = [
      format(new Date('2018-02-10T00:00Z'), constants.DATE_FORMAT),
      format(new Date('2018-02-11T00:00Z'), constants.DATE_FORMAT),
      format(new Date('2018-02-12T00:00Z'), constants.DATE_FORMAT),
      format(new Date('2018-02-13T00:00Z'), constants.DATE_FORMAT),
    ];
    const data = [
      getTicketPoolDefinitionSchema({
        startDate: expectedValue[0],
        endDate:  expectedValue[expectedValue.length - 1]
      }),
    ];

    expect(getDatesFromSingleEvents(data)).toEqual(expectedValue);
  })
});
