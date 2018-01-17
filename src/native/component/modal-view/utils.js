import _isNumber from "lodash/isNumber";

export const parseStyles = (style) => {
  if (!style || _isNumber(style)) {
    return [style];
  }

  return style;
};
