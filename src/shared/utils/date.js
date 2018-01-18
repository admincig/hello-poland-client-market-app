import moment from "moment/moment";

export const getISODateFromEntries = (entries) => {
  if (entries && entries[0].date) {
    return entries[0].date;
  }

  return null;
};

export const getDateFromEntries = (entries, { format = 'DD MMMM YYYY' } = {}) => {
  const date = getISODateFromEntries(entries);

  return date && moment(date).format(format) || null;
};
