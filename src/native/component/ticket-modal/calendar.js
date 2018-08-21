import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import moment from 'moment';
import i18n from './i18n/pl';

const variables = {
  padding: 24,
  primaryColor: '#f92c4f',
  primaryFont: 'OpenSans',
  borderRadius: 8,
  secondaryColor: '#3e3e3e',
  secondaryFont: 'PalanquinDark_semibold',
};

const styles = StyleSheet.create({
  calendar: {
    margin: variables.padding,
  },
});

const theme = {
  arrowColor: variables.secondaryColor,
  calendarBackground: '#fcfcfc',
  selectedDayTextColor: '#fff',
  selectedDayBackgroundColor: variables.primaryColor,
  'stylesheet.calendar.header': {
    dayHeader: {
      color: variables.secondaryColor,
      fontFamily: variables.primaryFont,
      fontSize: 14,
      fontWeight: '500',
    },
    monthText: {
      color: variables.secondaryColor,
      fontFamily: variables.primaryFont,
      fontSize: 22,
      fontWeight: '500',
    },
  },
  'stylesheet.day.basic': {
    text: {
      backgroundColor: 'rgba(255, 255, 255, 0)',
      color: '#757575',
      fontFamily: variables.primaryFont,
      fontSize: 15,
      marginTop: 6,
    },
    todayText: {
      color: variables.primaryColor,
    },
  },
};

export default class TicketSelectDate extends Component {
  state = {
    markedDates: {}
  };

  componentDidMount() {
    const { markedDate } = this.props;
    const day = this.parseMarkedDateToDay(markedDate);
    const markedDates = this.parseDayToMarkedDates(day);

    this.setMarkedDates(markedDates);
    this.handleDaySelect(day);
  }

  handleDayPress = (day) => {
    const markedDates = this.parseDayToMarkedDates(day);

    this.setMarkedDates(markedDates);
    this.handleDaySelect(day);
  };

  handleDaySelect = (day) => {
    const { onDaySelect } = this.props;

    if (onDaySelect) {
      const date = moment(day.timestamp).format('YYYY-MM-DDTHH:mmZ');
      onDaySelect(date);
    }
  };

  parseDayToMarkedDates = (day) => ({
    [day.dateString]: {
      selected: true,
    },
  });

  parseMarkedDateToDay = (markedDates) => ({
    dateString: moment(markedDates).format('YYYY-MM-DD'),
    timestamp: moment(markedDates).toDate().getTime() || 0,
  });

  setMarkedDates = (markedDates) => this.setState({ markedDates });

  render() {
    const { markedDates } = this.state;
    const minDate = moment().format('YYYY-MM-DD');

    return (
      <Calendar
        onDayPress={(day) => this.handleDayPress(day)}
        markedDates={markedDates}
        minDate={minDate}
        style={styles.calendar}
        theme={theme}
      />
    );
  };
}

TicketSelectDate.propTypes = {
  markedDate: PropTypes.string,
  onDaySelect: PropTypes.func,
};

TicketSelectDate.defaultProps = {
  markedDate: (new Date()).toISOString(),
  onDaySelect: () => {},
};

LocaleConfig.locales['pl'] = i18n.calendar;

LocaleConfig.defaultLocale = 'pl';
