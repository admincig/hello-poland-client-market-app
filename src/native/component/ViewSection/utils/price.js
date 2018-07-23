import _isArray from 'lodash/isArray';
import _isPlainObject from 'lodash/isPlainObject';
import _isNumber from 'lodash/isNumber';

export function getLowestTicketPrice(tickets) {
  if (!_isArray(tickets) || !tickets.length) {
    return null;
  }

  const ticket = tickets
    .filter(item => _isPlainObject(item) && _isNumber(item.price) && item.price >= 0)
    .sort((a, b) => {
      if (a.price < b.price) {
        return -1;
      }

      if (a.price > b.price) {
        return 1;
      }

      return 0;
    })[0];

  if (!_isPlainObject(ticket) || !_isNumber(ticket.price)) {
    return null;
  }

  return ticket.price;
}

export function getLowestEventPrice(sightEvents) {
  if (!_isArray(sightEvents) || !sightEvents.length) {
    return null;
  }

  const price = sightEvents
    .map(({ tickets }) => getLowestTicketPrice(tickets))
    .filter(price => price !== null)
    .sort()[0];

  if (!_isNumber(price)) {
    return null;
  }

  return price;
}
