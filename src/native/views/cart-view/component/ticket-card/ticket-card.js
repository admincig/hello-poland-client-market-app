import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, CardItem, Text } from 'native-base';
import TicketCardDate from './ticket-card-date';
import TicketCardEntries from './ticket-card-entries';
import MoreIcon from '../../../../../shared/assets/images/more-vertical.png';
import { getDateFromEntries } from '../../../../../shared/utils/date';

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  header: {
    fontWeight: '500',
  },
  image: {
    height: 30,
    overflow: 'visible',
    resizeMode: 'contain',
    width: 5,
  },
  item: {
    justifyContent: 'space-between',
  },
});

class TicketCard extends Component {

  render() {
    const { ticket: { city, entries, name } } = this.props;

    return (
      <Card style={styles.card} >
        <CardItem
          header
          style={styles.item}
        >
          <Text style={styles.header}>{`${name}, ${city}`}</Text>
          <TouchableOpacity onPress={() => console.log('menu')}>
            <Image
              source={MoreIcon}
              style={styles.image}
            />
          </TouchableOpacity>
        </CardItem>
        <TicketCardDate date={getDateFromEntries(entries)} />
        <TicketCardEntries entries={entries} />
      </Card>
    );
  }
}

TicketCard.propTypes = {
  ticket: PropTypes.shape({
    city: PropTypes.string,
    entries: PropTypes.arrayOf(PropTypes.shape({})),
    id: PropTypes.number,
    name: PropTypes.string,
  }).isRequired,
};

export default TicketCard;
