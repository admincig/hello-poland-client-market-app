import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Card, CardItem, Left, Right, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import _isNumber from 'lodash/isNumber';
import { priceToString } from '../../../../shared/utils/price';
import i18n from '../i18n/pl';

const variables = {
  backgroundColor: '#fff',
  padding: 12,
  primaryColor: '#f92c4f',
  secondaryColor: '#3e3e3e',
  secondaryFont: 'PalanquinDark_semibold',
};

const styles = StyleSheet.create({
  amount: {
    color: variables.secondaryColor,
    fontFamily: variables.secondaryFont,
    fontSize: 32,
    paddingBottom: 10,
    textAlign: 'center',
    width: 42,
  },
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
    alignSelf: 'flex-start',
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
});

class Picker extends Component {
  calculateTotalPrice = (tickets) => {
    return tickets.reduce((next, ticket) => {
      let result = next;

      if (_isNumber(ticket.amount)) {
        result += ticket.amount * ticket.price;
      }

      return result;
    }, 0);
  };

  handleAmountDecrease = (id, amount) => {
    if (_isNumber(amount) && amount > 0) {
      this.handleTicketChange(id, amount - 1);
    }
  };

  handleAmountIncrease = (id, amount) => {
    const value = _isNumber(amount) ? amount + 1 : 1;

    if (value < 100) {
      this.handleTicketChange(id, value);
    }
  };

  handleTicketChange = (id, amount) => {
    const { onTicketChange } = this.props;

    if (onTicketChange) {
      onTicketChange({
        amount,
        id,
      });
    }
  };

  renderTicket = (ticket, index) => (
    <Card
      key={index}
      style={styles.card}>
      <CardItem cardBody>
        <View style={[
          styles.col,
          { paddingLeft: 8 },
        ]}
        >
          <Text style={styles.name} >{ticket.name}</Text>
          <Text style={styles.price} >{`${priceToString(ticket.price)} zł`}</Text>
        </View>
        <View style={styles.border} />
        <View style={styles.buttons} >
          <Icon
            color='#c1c1c1'
            name='minus-circle'
            onPress={() => this.handleAmountDecrease(ticket.id, ticket.amount)}
            size={28}
            style={styles.icon}
          />
          <Text style={styles.amount} >{ticket.amount || 0}</Text>
          <Icon
            color={variables.primaryColor}
            name='plus-circle'
            onPress={() => this.handleAmountIncrease(ticket.id, ticket.amount)}
            size={28}
            style={styles.icon}
          />
        </View>
      </CardItem>
    </Card>
  );

  render() {
    const { tickets } = this.props;
    const totalPrice = this.calculateTotalPrice(tickets);

    return (
      <View>
        {tickets.length
          ? tickets.map((ticket, index) => this.renderTicket(ticket, index))
          : null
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
  onTicketChange: PropTypes.func,
  tickets: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

Picker.defaultProps = {
  onTicketChange: () => {},
};

export default Picker;
