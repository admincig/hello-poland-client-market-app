import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet } from 'react-native';
import { ActionSheet, Card, CardItem, Text } from 'native-base';
import { getFormattedDate } from '../../../shared/utils/date';
import MoreIcon from '../../../shared/assets/images/more-vertical.png';
import IconButton from '../icon-button';
import TicketCardDate from './ticket-card-date';
import TicketCardEntries from './ticket-card-entries';

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  header: {
    flexShrink: 1,
    fontWeight: '500',
  },
  image: {
    alignSelf: 'flex-start',
    height: 22,
    overflow: 'visible',
    paddingHorizontal: 11,
    paddingVertical: 4,
    resizeMode: 'contain',
    width: 5,
  },
  item: {
    justifyContent: 'space-between',
  },
});

class TicketCard extends Component {
  handleMenuPress = (actions, callback) => ActionSheet.show(
    {
      options: actions,
      cancelButtonIndex: actions.length - 1,
    },
    buttonIndex => callback(actions[buttonIndex]),
  );

  render() {
    const {
      actions,
      onActionPress,
      ticket: {
        city, entries, name, ticketPoolDefinitions,
      },
    } = this.props;

    const { date, ticketPoolDefinitionId } = entries[0];
    const ticketPoolDefinition = ticketPoolDefinitions
      .find(tPD => tPD.id === ticketPoolDefinitionId) || {};
    const { wholeDay } = ticketPoolDefinition;
    let dateFormat = 'DD MMMM YYYY, HH:mm';

    if (wholeDay) {
      dateFormat = 'DD MMMM YYYY';
    }

    return (
      <Card style={styles.card} >
        <CardItem header style={styles.item}>
          <Text style={styles.header}>{`${name}${city ? ', ' + city : ''}`}</Text>
          {actions.length ?
            <IconButton
              iconComponent={Image}
              onPress={() => this.handleMenuPress(actions, onActionPress)}
              source={MoreIcon}
              style={styles.image}
            />
            :
            null
          }
        </CardItem>
        <TicketCardDate date={getFormattedDate(date, { format: dateFormat })} />
        <TicketCardEntries entries={entries} />
      </Card>
    );
  }
}

TicketCard.propTypes = {
  actions: PropTypes.arrayOf(PropTypes.shape({
    text: PropTypes.string,
    type: PropTypes.string,
  })),
  onActionPress: PropTypes.func,
  ticket: PropTypes.shape({
    city: PropTypes.string,
    entries: PropTypes.arrayOf(PropTypes.shape({})),
    id: PropTypes.number,
    name: PropTypes.string,
  }).isRequired,
};

TicketCard.defaultProps = {
  actions: [],
  onActionPress: () => {},
};

export default TicketCard;
