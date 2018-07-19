import React from 'react';
import PropTypes from 'prop-types';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import { Text } from 'native-base';
import theme from '../../services/native-base-theme/variables/platform';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../flat-card/flat-card';
import { getLowestTicketPrice } from './utils/price';

const styles = StyleSheet.create({
  row: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  ticketName: {
    flexShrink: 2,
  },
  ticketPrice: {
    fontWeight: '600',
  },
});

class ViewSectionTickets extends React.Component {
  getFormattedPrice = price => (price / 100).toFixed(2);

  render() {
    const { tickets } = this.props;

    console.log(tickets);
    return (
      <FlatCard>
        <FlatCardItem header>
          <Text style={flatStyles.header}>Bilety</Text>
        </FlatCardItem>
        <FlatCardItem>
          {tickets && tickets.length ?
            tickets.map(({id: ticketId, name, price}) => (
              <View
                key={ticketId}
                style={styles.row}
              >
                <Text style={styles.ticketName}>{name}</Text>
                <Text style={styles.ticketPrice}>{this.getFormattedPrice(price)} zł</Text>
              </View>
            ))
            :
            <Text>Brak dostępnych biletów</Text>
          }
        </FlatCardItem>
      </FlatCard>
    );
  }
}

ViewSectionTickets.propTypes = {
  tickets: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
    price: PropTypes.number,
  })),
};

ViewSectionTickets.defaultProps = {
  tickets: [],
};

export default ViewSectionTickets;
