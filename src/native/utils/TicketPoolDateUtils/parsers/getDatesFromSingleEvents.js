import eachDayOfInterval from 'date-fns/eachDayOfInterval';
import format from 'date-fns/format';
import isEqual from 'date-fns/isEqual';
import constants from '../constants';

const hasFrequency = pool => !!pool.frequencyData;

export default function getDatesFromSingleEvents(data, { dateFormat = constants.DATE_FORMAT } = {}) {
  if (!Array.isArray(data)) {
    return [];
  }

  return data.filter(pool => !hasFrequency(pool))
    .map((pool) => {
      const { startDate, endDate } = pool;

      const formattedStartDate = format(startDate, constants.DAY_FORMAT);
      const formattedEndDate = format(endDate, constants.DAY_FORMAT);

      if (!isEqual(formattedStartDate, formattedEndDate)) {
        return eachDayOfInterval({
          start: startDate,
          end: endDate,
        });
      }

      return startDate;
    })
    .reduce((acc, item) => {
      if (acc.indexOf(item) === -1) {
        let nextValue;

        if (Array.isArray(item)) {
          nextValue = item.map(date => format(date, dateFormat));
        } else {
          nextValue = [format(item, dateFormat)];
        }

        return [...acc, ...nextValue];
      }

      return acc;
    }, [])
    .sort();
}
