import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Card, CardItem, Text } from 'native-base';
import format from 'date-fns/format';
import theme from '../../services/native-base-theme/variables/platform';
import i18n from './i18n/pl';
import isWholeDay from './utils/isWholeDay';

const classes = StyleSheet.create({
  card: {
    marginTop: 24 + 6,
    marginRight: 24,
    marginLeft: 24,
  },
  details: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    paddingBottom: 8,
    paddingLeft: 8,
  },
  name: {
    color: theme.secondaryColor,
    fontWeight: '500',
  },
  nameSelected: {
    color: theme.brandPrimary,
  },
  selected: {
    borderColor: theme.brandPrimary,
  },
  unavailable: {
    backgroundColor: theme.cardBorderColor,
  }
});

function getTicketsNumber(availableTicketsNumber) {
  if (availableTicketsNumber < 0) {
    return i18n.unlimitedTickets;
  }

  return availableTicketsNumber;
}

function getTicketPoolDate(startDate, endDate) {
  if (isWholeDay(startDate, endDate)) {
    return i18n.wholeDayEvent;
  }

  return format(startDate, 'HH:mm');
}

const TicketPool = ({ onPress, selected, ticketPool }) => (
  <Card
    style={[classes.card, selected ? classes.selected : null]}
  >
    <CardItem
      button
      cardBody
      onPress={() => {
        if (onPress && ticketPool.availableTicketsNumber !== 0) {
          onPress(ticketPool.id)
        }
      }}
      style={ticketPool.availableTicketsNumber === 0 ? classes.unavailable : null}
    >
      <View style={classes.details}>
        <Text style={[classes.name, selected ? classes.nameSelected : null]}>
          {ticketPool.name}
        </Text>
        <Text note>
          {`${i18n.eventTime} ${getTicketPoolDate(ticketPool.startDate, ticketPool.endDate)}`}
        </Text>
        <Text note>
          {`${i18n.availableTickets} ${getTicketsNumber(ticketPool.availableTicketsNumber)}`}
        </Text>
      </View>
    </CardItem>
  </Card>
);

TicketPool.propTypes = {
  onPress: PropTypes.func,
  selected: PropTypes.bool,
  ticketPool: PropTypes.shape({}).isRequired,
};

TicketPool.defaultProps = {
  onPress: null,
  selected: false,
};

export default TicketPool;
