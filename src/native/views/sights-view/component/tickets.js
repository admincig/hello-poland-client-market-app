import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Text } from 'native-base';
import _isNumber from 'lodash/isNumber';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../../../component/flat-card/flat-card';
import { priceToString } from "../../../../shared/utils/price";
import i18n from '../i18n/pl';

const styles = StyleSheet.create({
  list: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

class SightTickets extends Component {
  getDisplayedPrice = (price) => {
    let result = priceToString(price);

    return result !== null ? `${result} zł` : result;
  };

  render() {
    const { tickets } = this.props;

    if (!tickets || !tickets.length) {
      return (
        <FlatCardItem style={[styles.list]}>
          <Text style={flatStyles.cardBody}>Brak biletów</Text>
        </FlatCardItem>
      );
    }

    return tickets.map(({ id, name, price}) => {
      const displayedPrice = this.getDisplayedPrice(price);

      if (displayedPrice === null) {
        return null;
      }

      return (
        <FlatCardItem
          key={id}
          style={[styles.list]}
        >
          <Text style={flatStyles.cardBody}>{name}</Text>
          <Text style={flatStyles.cardBody}>{displayedPrice}</Text>
        </FlatCardItem>
      )
    })
  };
}

SightTickets.propTypes = {
  tickets: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  })),
};

SightTickets.defaultProps = {
  tickets: [],
};

export default SightTickets;
