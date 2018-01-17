import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import moment from 'moment';
import i18n from '../i18n/pl';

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
    const { markedDates } = this.props;
    const day = this.parseMarkedDatesToDay(markedDates);

    this.setMarkedDates(markedDates);
    this.daySelect(day);
  }

  setMarkedDates = (markedDates) => {
    this.setState({
      markedDates,
    });
  };

  daySelect = (day) => {
    const { onDaySelect } = this.props;

    if (onDaySelect) {
      const date = moment(day.timestamp).format();
      onDaySelect(date);
    }
  };

  onDayPressHandler = (day) => {
    const markedDates = this.parseDayToMarkedDates(day);

    this.setMarkedDates(markedDates);
    this.daySelect(day);
  };

  parseDayToMarkedDates = (day) => ({
    [day.dateString]: {
      selected: true,
    },
  });

  parseMarkedDatesToDay = (markedDates) => {
    const date = Object.keys(markedDates)[0];

    return {
      timestamp: moment(date).toDate().getTime() || 0,
    };
  };

  render() {
    const { markedDates } = this.state;

    return (
      <Calendar
        onDayPress={(day) => this.onDayPressHandler(day)}
        markedDates={markedDates}
        style={styles.calendar}
        theme={theme}
      />
    );
  };
}

TicketSelectDate.propTypes = {
  markedDates: PropTypes.shape({}),
  onDaySelect: PropTypes.func,
};

TicketSelectDate.defaultProps = {
  markedDates: {
    [moment().format('YYYY-MM-DD')]: {
      selected: true,
    },
  },
};

LocaleConfig.locales['pl'] = i18n.calendar;

LocaleConfig.defaultLocale = 'pl';
