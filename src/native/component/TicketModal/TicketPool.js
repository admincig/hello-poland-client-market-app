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

function getTicketPoolDate(startDate, wholeDay) {
  if (wholeDay) {
    return i18n.wholeDayEvent;
  }

  return format(startDate, 'HH:mm');
}

const TicketPool = ({ onPress, selected, ticketPool }) => {
  const {
    availableTicketsNumber, endDate, id, name, startDate, ticketDefinitions,
  } = ticketPool;
  let availableTickets = i18n.unlimitedTickets;
        if (onPress && ticketPool.availableTicketsNumber !== 0) {

  const ticketLimitNumber = ticketDefinitions
    .reduce((acc, tD) => acc + tD.availableTicketsNumber, 0);

  if (availableTicketsNumber > -1) {
    availableTickets = availableTicketsNumber;
  } else if (ticketLimitNumber > -1) {
    availableTickets = ticketLimitNumber;
  }

  const hasExceededLimit = availableTicketsNumber === 0 || ticketLimitNumber === 0;

  return (
    <Card style={[classes.card, selected ? classes.selected : null]}>
      <CardItem
        button
        cardBody
        onPress={() => {
          if (onPress && !hasExceededLimit && ticketPool.availableTicketsNumber !== 0) {
            onPress(id)
          }
        }}
        style={hasExceededLimit ? classes.unavailable : null}
      >
        <View style={classes.details}>
          <Text style={[classes.name, selected ? classes.nameSelected : null]}>
            {name}
          </Text>
          <Text note>
            {`${i18n.eventTime} ${getTicketPoolDate(startDate, wholeDay)}`}
          </Text>
          <Text note>
            {`${i18n.availableTickets} ${availableTickets}`}
          </Text>
        </View>
      </CardItem>
    </Card>
  );
};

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
