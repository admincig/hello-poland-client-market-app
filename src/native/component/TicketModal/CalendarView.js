import React from 'react';
import { StyleSheet } from 'react-native';
import format from 'date-fns/format';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import theme from '../../services/native-base-theme/variables/platform';
import i18n from './i18n/pl';

const classes = StyleSheet.create({
  calendar: {
    margin: 24,
  },
});

const calendarTheme = {
  arrowColor: theme.secondaryColor,
  calendarBackground: '#fcfcfc',
  selectedDayTextColor: '#fff',
  selectedDayBackgroundColor: theme.brandPrimary,
  'stylesheet.calendar.header': {
    dayHeader: {
      color: theme.secondaryColor,
      fontFamily: theme.fontFamily,
      fontSize: 14,
      fontWeight: '500',
    },
    monthText: {
      color: theme.secondaryColor,
      fontFamily: theme.fontFamily,
      fontSize: 22,
      fontWeight: '500',
    },
  },
  'stylesheet.day.basic': {
    text: {
      backgroundColor: 'rgba(255, 255, 255, 0)',
      color: '#757575',
      fontFamily: theme.fontFamily,
      fontSize: 15,
      marginTop: 6,
    },
    todayText: {
      color: theme.brandPrimary,
    },
  },
};

LocaleConfig.locales['pl'] = i18n.calendar;

LocaleConfig.defaultLocale = 'pl';

const CalendarView = ({ ...props }) => {
  const minDate = format(new Date(), 'YYYY-MM-DD');

  return (
    <Calendar
      // minDate={minDate}
      style={classes.calendar}
      theme={calendarTheme}
      {...props}
    />
  );
};


export default CalendarView;
