import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, Text, View } from 'react-native';
import theme from '../../services/native-base-theme/variables/platform';
import getFormattedPoolDate from './utils/ticketPoolParser';

const daysOfWeekTranslations = {
  1: 'PN',
  2: 'WT',
  3: 'ŚR',
  4: 'CZ',
  5: 'PT',
  6: 'SO',
  7: 'NI',
};

const monthsOfYearTranslations = {
  1: 'STY',
  2: 'LUT',
  3: 'MAR',
  4: 'KWI',
  5: 'MAJ',
  6: 'CZE',
  7: 'LIP',
  8: 'SIE',
  9: 'WRZ',
  10: 'PAź',
  11: 'LIS',
  12: 'GRU',
};

const i18n = {
  CUSTOM: 'Różnie',
  DAILY: 'Codziennie',
  daysOfWeek: daysOfWeekTranslations,
  MONTHLY: 'Co miesiąc',
  monthsOfYear: monthsOfYearTranslations,
  WEEKLY: 'Co tydzień',
  WEEKDAYS: 'Dni robocze',
  WEEKENDS: 'Weekend',
  YEARLY: 'Co roku',
};

const styles = StyleSheet.create({
  poolTime: {
    color: theme.brandPrimary,
    marginTop: 10,
  },
});

const ViewSectionTicketPool = ({ children, ticketPoolDefinition }) => {
  const { endDate, frequencyData, cyclicalPool, startDate } = ticketPoolDefinition;

  return (
    <View>
      <Text style={styles.poolTime}>
        {
          getFormattedPoolDate({ endDate, frequencyData, isCyclic: cyclicalPool, startDate }, i18n)
            .toUpperCase()
        }
      </Text>
      <View>
        {children}
      </View>
    </View>
  );
};

ViewSectionTicketPool.propTypes = {
  ticketPoolDefinition: PropTypes.shape({
    availableTicketsNumber: PropTypes.number,
    endDate: PropTypes.string,
    frequencyData: PropTypes.shape({
      daysOfWeek: PropTypes.arrayOf(PropTypes.number),
      frequency: PropTypes.number,
      frequencyType: PropTypes.string,
      monthsOfYear: PropTypes.arrayOf(PropTypes.number),
    }),
    id: PropTypes.number,
    isCyclic: PropTypes.bool,
    name: PropTypes.string,
    startDate: PropTypes.string.isRequired,
  }).isRequired,
};

export default ViewSectionTicketPool;
