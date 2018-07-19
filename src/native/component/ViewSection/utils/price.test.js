import {
  getLowestEventPrice,
  getLowestTicketPrice,
} from './price';

describe('Price utils', () => {
  describe('getLowestTicketPrice', () => {
    it('should return null if tickets list was not provided', () => {
      expect(getLowestTicketPrice()).toBeNull();
      expect(getLowestTicketPrice(null)).toBeNull();
      expect(getLowestTicketPrice([])).toBeNull();
    });

    it('should return null if picked ticket model was incorrect', () => {
      expect(getLowestTicketPrice([null])).toBeNull();
      expect(getLowestTicketPrice([[]])).toBeNull();
      expect(getLowestTicketPrice([{}])).toBeNull();
    });

    it('should return lowest price from given tickets list', () => {
      const data = [
        { price: 7 }, { price: 2 }, { price: 10 }, {}
      ];
      let expectedValue = 2;

      expect(getLowestTicketPrice(data)).toEqual(expectedValue);

      data.push({ price: 0 });
      expectedValue = 0;

      expect(getLowestTicketPrice(data)).toEqual(expectedValue);
    });

    it('should ignore prices lower than 0', () => {
      const data = [
        { price: 7 }, { price: -5 }, { price: 10 }
      ];
      const expectedValue = 7;

      expect(getLowestTicketPrice(data)).toEqual(expectedValue);
    });
  });
});
