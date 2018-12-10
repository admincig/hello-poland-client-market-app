import moment from 'moment/moment';
import 'moment/locale/pl';

moment.locale('pl');

export const getISODateFromEntries = (entries) => {
  if (entries && entries[0].date) {
    return entries[0].date;
  }

  return null;
};

export const getDateFromEntries = (entries, options) => {
  const date = getISODateFromEntries(entries);

  return getFormattedDate(date, options);
};


export const getFormattedDate = (date, { format = 'DD MMMM YYYY, HH:mm' } = {}) => {
  return date && moment(date).format(format) || null;
};
