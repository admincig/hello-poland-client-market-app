import _isNumber from "lodash/isNumber";

export const parseStyles = (style) => {
  if (!style || _isNumber(style) || !Array.isArray(style)) {
    return [style];
  }

  return style;
};
