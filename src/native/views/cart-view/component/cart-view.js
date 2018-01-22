import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Container, Content, DeckSwiper, Text } from 'native-base';
import TicketCard from './ticket-card/ticket-card';
import SightTile from '../../../container/sight-tile/sight-tile';
import HumongousButton from "../../../component/humongous-button";
import { priceToString } from '../../../../shared/utils/price';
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
    paddingBottom: 730,
  },
  price: {
    color: variables.primaryColor,
  },
  recommended: {
    color: variables.secondaryColor,
    fontFamily: variables.secondaryFont,
    fontSize: 32,
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 1.5 * variables.padding,
    paddingHorizontal: 2 * variables.padding,
    paddingBottom: 2 * variables.padding,
  },
  text: {
    color: variables.secondaryColor,
    fontFamily: variables.secondaryFont,
    fontSize: 18,
    paddingBottom: 2 * variables.padding,
  },
});

class CartView extends Component {
  componentWillMount() {
    const { fetchRecommended } = this.props;

    fetchRecommended();
    console.log('mark1');
    this.setHeaderTitle(i18n.title);
  }

  handleTicketCardActionPress = (action, ticket) => {
    const { type } = action;
    const { entries, id } = ticket;
    const methodName = `${type.toLowerCase()}SightEntries`;

    const storeHandlerMethod = this.props[methodName];

    // debugger;
    if (storeHandlerMethod) {
      storeHandlerMethod(id, entries);
    }
  };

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
    const { recommended, tickets } = this.props;
    const totalPrice = this.calculatePriceFromTickets(tickets);

    return (
      <Container style={styles.container} >
        <Content contentContainerStyle={styles.content} >
          {
            tickets.map((ticket, index) => (
              <TicketCard
                key={index}
                onActionPress={(action) => this.handleTicketCardActionPress(action, ticket)}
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
          <Text style={styles.recommended} >{i18n.recommended}</Text>
            {recommended.length ?
              <DeckSwiper
                style={{flex: 1}}
                dataSource={recommended}
                renderEmpty={() => <Text>Brak rekomendowanych atrakcji</Text>}
                renderItem={(sight) => {
                  return (<SightTile sight={sight} expanded />);
                }}
              />
              :
              null
            }
        </Content>
        <HumongousButton
          float
          text={i18n.button}
        />
      </Container>
    );
  }
}

CartView.propTypes = {
  deleteSightEntries: PropTypes.func.isRequired,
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
