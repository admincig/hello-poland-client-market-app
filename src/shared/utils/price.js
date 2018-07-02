import _isNumber from "lodash/isNumber";

export const priceToString = (price, { delimiter = ',', decimal = 2 } = {}) => {
  if (!_isNumber(price)) {
    return Number.NaN;
  }

  let result = parseInt(price, 10) / 100;

  return _isNumber(result) ? `${result.toFixed(decimal)}`.replace(/\./, delimiter) : null;
};
