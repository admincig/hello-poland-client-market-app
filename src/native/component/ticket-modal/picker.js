import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Card, CardItem, Left, Right, Text } from 'native-base';
import _isNumber from 'lodash/isNumber';
import IconButton from '../../component/icon-button';
import ValidationMessage from '../validation-message';
import { priceToString } from '../../../shared/utils/price';
import i18n from './i18n/pl';

const variables = {
  backgroundColor: '#fff',
  padding: 12,
  primaryColor: '#f92c4f',
  secondaryColor: '#3e3e3e',
  secondaryFont: 'PalanquinDark_semibold',
};

const styles = StyleSheet.create({
  border: {
    borderColor: '#d6d6d6',
    borderStyle: 'dashed',
    borderWidth: 1,
    height: '100%',
  },
  buttons: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingLeft: 8,
  },
  card: {
    marginTop: variables.padding + 6,
    marginRight: variables.padding,
    marginLeft: variables.padding,
  },
  col: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  icon: {
    marginRight: 8,
    marginLeft: 8,
  },
  name: {
    color: variables.secondaryColor,
    fontWeight: '500',
  },
  price: {
    color: '#686868',
    fontSize: 15,
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  total: {
    color: variables.secondaryColor,
    fontFamily: variables.secondaryFont,
    fontSize: 32,
  },
  quantity: {
    color: variables.secondaryColor,
    fontFamily: variables.secondaryFont,
    fontSize: 32,
    paddingBottom: 10,
    textAlign: 'center',
    width: 42,
  },
});

class Picker extends Component {
  calculateTotalPrice = (entries) => entries.reduce((next, entry) => {
    let result = next;

    if (_isNumber(entry.quantity)) {
      result += entry.quantity * entry.price;
    }

    return result;
  }, 0);

  handleQuantityDecrease = (id, quantity) => {
    if (_isNumber(quantity) && quantity > 0) {
      this.handleEntryChange(id, quantity - 1);
    }
  };

  handleQuantityIncrease = (id, quantity) => {
    const value = _isNumber(quantity) ? quantity + 1 : 1;

    if (value < 100) {
      this.handleEntryChange(id, value);
    }
  };

  handleEntryChange = (id, quantity) => {
    const { onEntryChange } = this.props;

    if (onEntryChange) {
      onEntryChange({
        quantity,
        id,
      });
    }
  };

  hasSelectedEntries = (entries) => {
    return entries.some(({ quantity }) => quantity && quantity > 0);
  };

  renderEntry = (entry) => (
    <Card
      key={entry.id}
      style={styles.card}>
      <CardItem cardBody>
        <View style={[
          styles.col,
          { paddingLeft: 8 },
        ]}
        >
          <Text style={styles.name} >{entry.name}</Text>
          <Text style={styles.price} >{`${priceToString(entry.price)} zł`}</Text>
        </View>
        <View style={styles.border} />
        <View style={styles.buttons} >
          <IconButton
            color={variables.primaryColor}
            name='minus-circle'
            onPress={() => this.handleQuantityDecrease(entry.id, entry.quantity)}
            size={28}
            style={styles.icon}
          />
          <Text style={styles.quantity} >{entry.quantity || 0}</Text>
          <IconButton
            color={variables.primaryColor}
            name='plus-circle'
            onPress={() => this.handleQuantityIncrease(entry.id, entry.quantity)}
            size={28}
            style={styles.icon}
          />
        </View>
      </CardItem>
    </Card>
  );

  render() {
    const { entries } = this.props;
    // debugger;
    const totalPrice = this.calculateTotalPrice(entries);
    const hasSelectedEntries = this.hasSelectedEntries(entries);

    return (
      <View>
        {entries.length
          ? entries.map((entry) => this.renderEntry(entry))
          : null
        }
        {!hasSelectedEntries ?
          <ValidationMessage
            error
            text={i18n.selectTicket}
            style={{ paddingHorizontal: variables.padding }}
          />
          :
          null
        }
        <View
          style={[
            styles.card,
            styles.summary,
          ]}
        >
          <Text style={styles.total}>{i18n.totalPrice}</Text>
          <Text style={styles.total}>{`${priceToString(totalPrice)} zł`}</Text>
        </View>
      </View>
    );
  }
}

Picker.propTypes = {
  onEntryChange: PropTypes.func,
  entries: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

Picker.defaultProps = {
  onEntryChange: () => {},
};

export default Picker;
