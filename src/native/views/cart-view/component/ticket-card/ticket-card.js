import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';
import { ActionSheet, Card, CardItem, Text } from 'native-base';
import IconButton from '../../../../component/icon-button';
import TicketCardDate from './ticket-card-date';
import TicketCardEntries from './ticket-card-entries';
import MoreIcon from '../../../../../shared/assets/images/more-vertical.png';
import { getDateFromEntries } from '../../../../../shared/utils/date';
import i18n from '../../i18n/pl';

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  header: {
    fontWeight: '500',
  },
  image: {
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

const ACTIONS = [
  {
    text: i18n.menuOptions.UPDATE,
    type: 'UPDATE',
  },
  {
    text: i18n.menuOptions.DELETE,
    type: 'DELETE',
  },
  {
    text: i18n.menuOptions.CANCEL,
    type: 'CANCEL',
  },
];

class TicketCard extends Component {
  handleMenuPress = () => ActionSheet.show(
    {
      options: ACTIONS,
      cancelButtonIndex: ACTIONS.length - 1,
    },
    buttonIndex => this.props.onActionPress(ACTIONS[buttonIndex]),
  );

  render() {
    const { ticket: { city, entries, name } } = this.props;

    return (
      <Card style={styles.card} >
        <CardItem
          header
          style={styles.item}
        >
          <Text style={styles.header}>{`${name}, ${city}`}</Text>
          <IconButton
            iconComponent={Image}
            onPress={() => this.handleMenuPress()}
            source={MoreIcon}
            style={styles.image}
          />
        </CardItem>
        <TicketCardDate date={getDateFromEntries(entries)} />
        <TicketCardEntries entries={entries} />
      </Card>
    );
  }
}

TicketCard.propTypes = {
  onActionPress: PropTypes.func,
  ticket: PropTypes.shape({
    city: PropTypes.string,
    entries: PropTypes.arrayOf(PropTypes.shape({})),
    id: PropTypes.number,
    name: PropTypes.string,
  }).isRequired,
};

TicketCard.defaultProps = {
  onActionPress: () => {},
};

export default TicketCard;
