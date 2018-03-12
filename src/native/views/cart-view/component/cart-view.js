import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Container, Content, Text } from 'native-base';
import TicketCard from '../../../component/ticket-card/ticket-card';
import SightTile from '../../../container/sight-tile/sight-tile';
import CardSwipe from '../../../component/card-swipe';
import TicketModal from '../../../component/ticket-modal/ticket-modal';
import OrderModal from '../../../container/order-modal/order-modal';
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
    paddingBottom: 80,
  },
  emptyCart: {
    paddingVertical: 20,
    textAlign: 'center',
  },
  price: {
    color: variables.primaryColor,
  },
  recommended: {
    color: variables.secondaryColor,
    fontFamily: variables.secondaryFont,
    fontSize: 32,
    lineHeight: 38,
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

const modalType = {
  ORDER: 'ORDER',
  TICKET: 'TICKET'
};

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

class CartView extends Component {
  state = {
    orderModalVisible: false,
    sight: null,
    ticket: null,
    ticketModalVisible: false,
  };

  componentWillMount() {
    const {
      fetchRecommended,
      location: {
        search,
      },
    } = this.props;

    fetchRecommended();

    this.setHeaderTitle(i18n.title);

    if (search.length) {
      const params = search.substring(1).split('&');
      const orderIndex = params.findIndex((param) => param.indexOf('order') !== -1);

      if (orderIndex !== -1) {
        const orderModal = params[orderIndex].split('=')[1] === 'true';

        if (orderModal) {
          this.openModal(modalType.ORDER)
        }
      }
    }
  }

  componentWillReceiveProps(nextProps) {
    const { sight } = nextProps;

    this.setSightWithUpdatedEntries(sight);
  }

  calculateTotalPrice = (tickets) => {
    return tickets.reduce((acc, ticket) => {
      return acc + ticket.entries.reduce((acc, entry) => {
        return acc + entry.price * entry.quantity;
      }, 0);
    }, 0);
  };

  closeModal = (type) => {
    const modalKey = `${type.toLowerCase()}ModalVisible`;
    let stateAction = {};

    if (type === modalType.TICKET) {
      stateAction = {
        sight: null,
        ticket: null,
      };
    } else if (type === modalType.ORDER && this.props.tickets.length === 0) {
      this.handleOrderSuccess();
    }

    this.setState({
      [modalKey]: false,
      ...stateAction,
    });
  };

  handlePaymentButtonPress = () => {
    this.openModal(modalType.ORDER);
  };

  handleTicketCardActionPress = (action, ticket) => {
    const { type } = action;
    const { entries, id } = ticket;
    const methodName = `${type.toLowerCase()}SightEntries`;

    const actions = {
      'deleteSightEntries': () => {
        const storeHandlerMethod = this.props[methodName];

        if (storeHandlerMethod) {
          storeHandlerMethod(id, entries);
        }
      },
      'updateSightEntries': () => {
        const { fetchSight } = this.props;

        fetchSight(id);

        this.setState({
          ticket,
        });

        this.openModal(modalType.TICKET);
      },
    };

    actions[methodName] && actions[methodName]();
  };

  handleOrderModalActionButtonPress = () => {
    this.handleOrderSuccess();
  };

  handleOrderSuccess = () => {
    const { clearOrder } = this.props;

    clearOrder();
  };

  handleTicketModalActionButtonPress = (sightEntry) => {
    const { updateSightEntries } = this.props;
    const { ticket } = this.state;

    updateSightEntries(ticket, sightEntry);
  };

  openModal = (type) => {
    const modalKey = `${type.toLowerCase()}ModalVisible`;

    this.setState({
      [modalKey]: true,
    });
  };

  setHeaderTitle = (title) => {
    const { setTitle } = this.props;

    setTitle(title);
  };

  setSightWithUpdatedEntries = (nextSight) => {
    const { ticket } = this.state;
    let sight = null;

    if (ticket && nextSight && Object.keys(nextSight).length) {
      sight = {
        ...nextSight,
      };

      sight.tickets = sight.tickets.map((element) => {
        const ticketIndex = ticket.entries.findIndex((item) => item.id === element.id);

        if (ticketIndex !== -1) {
          return ticket.entries[ticketIndex];
        }

        return element;
      });
    }

    this.setState({
      sight,
    });
  };

  render() {
    const { isConnected, recommended, ticketEntries, tickets } = this.props;
    const { orderModalVisible, sight, ticketModalVisible } = this.state;
    const totalPrice = this.calculateTotalPrice(tickets);

    return (
      <Container style={styles.container} >
        <Content contentContainerStyle={styles.content} >
          {tickets.length ?
            tickets.map((ticket, index) => (
              <TicketCard
                actions={ACTIONS}
                key={index}
                onActionPress={(action) => this.handleTicketCardActionPress(action, ticket)}
                ticket={ticket}
              />
            ))
            :
            <Text style={styles.emptyCart}>{i18n.cartIsEmpty}</Text>
          }
          {tickets.length ?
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
            :
            null
          }

          <Text style={styles.recommended} >{i18n.recommended}</Text>
            {recommended.length ?
              <CardSwipe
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
          disabled={!isConnected || tickets.length === 0}
          float
          onPress={() => this.handlePaymentButtonPress()}
          text={i18n.button}
        />
        {ticketModalVisible && sight && Object.keys(sight).length ?
          <TicketModal
            agreements={sight.agreements}
            entries={sight.tickets}
            onActionButtonPress={(sightEntry) => this.handleTicketModalActionButtonPress(sightEntry)}
            onRequestClose={() => this.closeModal(modalType.TICKET)}
            sight={{
              city: sight.location ? sight.location.city : '',
              id: sight.id,
              name: sight.name,
            }}
            visible={ticketModalVisible}
          />
          :
          null
        }
        {orderModalVisible ?
          <OrderModal
            entries={ticketEntries}
            onActionButtonPress={(data) => this.handleOrderModalActionButtonPress(data)}
            onRequestClose={() => this.closeModal(modalType.ORDER)}
            visible={orderModalVisible}
          />
          :
          null
        }
      </Container>
    );
  }
}

CartView.propTypes = {
  clearOrder: PropTypes.func.isRequired,
  clearSightEntries: PropTypes.func.isRequired,
  deleteSightEntries: PropTypes.func.isRequired,
  fetchRecommended: PropTypes.func.isRequired,
  fetchSight: PropTypes.func.isRequired,
  isConnected: PropTypes.bool,
  setTitle: PropTypes.func.isRequired,
  recommended: PropTypes.arrayOf(PropTypes.shape({})),
  sight: PropTypes.shape({}),
  sightEntries: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  ticketEntries: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  tickets: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  updateSightEntries: PropTypes.func.isRequired,
};

CartView.defaultProps = {
  recommended: [],
  sight: {},
};

export default CartView;
