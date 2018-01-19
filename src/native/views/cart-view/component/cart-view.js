import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Container, Content, Text } from 'native-base';
import { priceToString } from '../../../../shared/utils/price';
import TicketCard from './ticket-card/ticket-card';
import i18n from '../i18n/pl';

const variables = {
  backgroundColor: '#fcfcfc',
  padding: 12,
  primaryColor: '#f92c4f',
  secondaryColor: '#3e3e3e',
  secondaryFont: 'PalanquinDark_semibold',
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fcfcfc',
  },
  content: {
    paddingTop: 1.5 * variables.padding,
    paddingHorizontal: variables.padding,
  },
  price: {
    color: variables.primaryColor,
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 1.5 * variables.padding,
    paddingHorizontal: 2 * variables.padding,
    paddingBottom: 5 * variables.padding,
  },
  text: {
    color: variables.secondaryColor,
    fontFamily: variables.secondaryFont,
    fontSize: 18,
  },
});

class CartView extends Component {
  componentWillMount() {
    const { fetchRecommended } = this.props;

    fetchRecommended();
    this.setHeaderTitle(i18n.title);
  }

  componentWillUnmount() {
    this.setHeaderTitle('');
  }

  setHeaderTitle = (title) => {
    const { setTitle } = this.props;

    setTitle(title);
  };

  calculatePriceFromTickets = (tickets) => {
    return tickets.reduce((next, ticket) => {
      return next + ticket.entries.reduce((next, entry) => {
        return next + entry.price * entry.quantity;
      }, 0)
    }, 0)
  };

  render() {
    const { tickets } = this.props;
    const totalPrice = this.calculatePriceFromTickets(tickets);

    console.log('tickets',tickets, totalPrice);
    return (
      <Container style={styles.container} >
        <Content contentContainerStyle={styles.content} >
          {
            tickets.map((ticket, index) => (
              <TicketCard
                key={index}
                ticket={ticket}
              />
            ))
          }
          <View style={styles.summary} >
            <Text style={styles.text} >{i18n.totalCost}</Text>
            <Text
              style={[
                styles.text,
                styles.price,
              ]}
            >
              {`${priceToString(totalPrice)} zł`}
            </Text>
          </View>
        </Content>
      </Container>
    );
  }
}

CartView.propTypes = {
  fetchRecommended: PropTypes.func,
  setTitle: PropTypes.func.isRequired,
  recommended: PropTypes.arrayOf(PropTypes.shape({})),
  tickets: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

CartView.defaultProps = {
  fetchRecommended: () => {},
  recommended: [],
};

export default CartView;
