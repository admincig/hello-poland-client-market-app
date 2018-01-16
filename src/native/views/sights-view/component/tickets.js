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
      return null;
    }

    return (
      <FlatCard>
        <FlatCardItem header>
          <Text style={flatStyles.header}>{i18n.tickets}</Text>
        </FlatCardItem>
        {tickets.map((ticket) => {
            const { id, name, price} = ticket;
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
        }
      </FlatCard>
    );
  };
}

SightTickets.propTypes = {
  tickets: PropTypes.array,
};

SightTickets.defaultProps = {
  tickets: [],
};

export default SightTickets;
