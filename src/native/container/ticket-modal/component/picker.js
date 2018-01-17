import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Card, CardItem, Left, Right, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import { priceToString } from '../../../../shared/utils/price';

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
    marginRight: 8,
    marginLeft: 8,
    paddingBottom: 10,
  },
  buttons: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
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
});

class Picker extends Component {
  renderTicket = (ticket, index) => (
    <Card
      key={index}
      style={styles.card}>
      <CardItem cardBody>
        <View style={[
          styles.col,
          { paddingLeft: 8 },
        ]}>
          <Text style={styles.name}>{ticket.name}</Text>
          <Text style={styles.price}>{`${priceToString(ticket.price)} zł`}</Text>
        </View>
        <View style={styles.buttons}>
          <Icon
            color='#c1c1c1'
            name='minus-circle'
            size={28}
            style={styles.icon}
          />
          <Text style={styles.amount}>{ticket.amount || 2}</Text>
          <Icon
            color={variables.primaryColor}
            name='plus-circle'
            size={28}
            style={styles.icon}
          />
        </View>
      </CardItem>
    </Card>
  );

  render() {
    const { tickets } = this.props;

    return tickets.length
      ? tickets.map((ticket, index) => this.renderTicket(ticket, index))
      : null
    ;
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
