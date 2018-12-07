import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import startOfMonth from 'date-fns/start_of_month';
import endOfMonth from 'date-fns/end_of_month';
import isEqual from 'date-fns/is_equal';
import isPast from 'date-fns/is_past';
import getHours from 'date-fns/get_hours';
import getMinutes from 'date-fns/get_minutes';
import setHours from 'date-fns/set_hours';
import setMinutes from 'date-fns/set_minutes';
import eachDayOfInterval from '@hello-poland/commons/utils/ticket-pool-parser/eachDayOfInterval';
import format from '@hello-poland/commons/utils/ticket-pool-parser/format';
import constants from '@hello-poland/commons/utils/ticket-pool-parser/constants';
import getClosestEventDate from '@hello-poland/commons/utils/ticket-pool-parser/getClosestEventDate';
import getPoolDefinitionsAsDates from '@hello-poland/commons/utils/ticket-pool-parser/getPoolDefinitionsAsDates';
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

class CalendarView extends Component {
  constructor(props) {
    super(props);

    const { date, poolDefinitions } = props;

    this.state = {
      current: date,
      markedDates: this.getMarkedDates(date, date, poolDefinitions),
      minDate: getClosestEventDate(poolDefinitions),
    };

  }

  componentDidUpdate(prevProps) {
    const { date: prevDate } = prevProps;
    const { date } = this.props;

    if (!isEqual(prevDate, date)) {
      this.handleMonthChange(date);
    }
  }

  getMarkedDates = (selectedMonth, selectedDate, poolDefinitions) => {
    const interval = {
      start: startOfMonth(selectedMonth),
      end: endOfMonth(selectedMonth),
    };
    const selected = format(selectedDate, constants.DAY_FORMAT);
    const daysOfMonth = eachDayOfInterval(interval);
    // TODO: check getPoolDefinitionsAsDates sometimes returns dates from the past
    const poolDefinitionsDates = getPoolDefinitionsAsDates(poolDefinitions, interval);

    return daysOfMonth
      .map(dayOfMonth => format(dayOfMonth, constants.DAY_FORMAT))
      .reduce((acc, dayOfMonth) => {
        const isDisabled =
          !poolDefinitionsDates.some(poolDate => poolDate === dayOfMonth)
          || isPast(dayOfMonth);

        return {
          ...acc,
          [dayOfMonth]: {
            disabled: isDisabled,
            disableTouchEvent: isDisabled,
            selected: isEqual(dayOfMonth, selected),
          },
        };
      }, {});
  };

  handleDayPress = (event) => {
    const { date, onDayPress } = this.props;
    const hours = getHours(date);
    const minutes = getMinutes(date);

    const formattedDate = setMinutes(setHours(event.dateString, hours), minutes);

    if (onDayPress) {
      onDayPress(formattedDate);
    }
  };

  handleMonthChange = (selectedMonth) => {
    const { date, poolDefinitions } = this.props;
    const markedDates = this.getMarkedDates(selectedMonth, date, poolDefinitions);

    this.setState({ current: selectedMonth, markedDates });
  };

  render() {
    const { date, poolDefinitions, onDayPress, ...props } = this.props;
    const { current, markedDates, minDate } = this.state;

    return (
      <Calendar
        current={current}
        firstDay={1}
        markedDates={markedDates}
        minDate={minDate}
        onMonthChange={(event) => this.handleMonthChange(event.dateString)}
        style={classes.calendar}
        theme={calendarTheme}
        {...props}
        onDayPress={this.handleDayPress}
      />
    );
  }
}

CalendarView.propTypes = {
  date: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.shape({}),
  ]).isRequired,
  onDayPress: PropTypes.func.isRequired,
  poolDefinitions: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

export default CalendarView;
