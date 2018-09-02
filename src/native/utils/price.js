import _isNumber from 'lodash/isNumber';

const locale = {
  PLN: 'zł',
};

export const format = (price, { decimal = 2, delimiter = ',' } = {}) => {
  const { currency, value } = price;

  if (!_isNumber(value)) {
    return Number.NaN;
  }

  const result = `${(parseInt(value, 10) / 100).toFixed(decimal)}`.replace(/\./, delimiter);

  return `${result} ${locale[currency]}`;
};
