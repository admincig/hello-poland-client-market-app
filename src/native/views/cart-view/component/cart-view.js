import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Container, Content, Text } from 'native-base';
import TicketCard from '../../../component/ticket-card/ticket-card';
import SightTile from '../../../container/sight-tile/sight-tile';
import CardSwipe from '../../../component/card-swipe';
import TicketModal from '../../../component/TicketModal/TicketModal';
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
    sightEvent: null,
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
    const { sightEvent } = nextProps;

    this.setSightWithUpdatedEntries(sightEvent);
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
        sightEvent: null,
        ticket: null,
      };
    }

    this.setState({
      [modalKey]: false,
      ...stateAction,
    });
  };

  getTicketDefinitionsAsCartEntries = (ticketDefinitions = [], date) => {
    return ticketDefinitions.map((ticketDefinition) => {
      const { id, name, price, quantity } = ticketDefinition;

      return {
        date,
        id,
        name,
        price,
        quantity,
      };
    });
  };

  getTicketModalEntries = (ticketPoolDefinitions) => {
    if (!ticketPoolDefinitions || ticketPoolDefinitions.length === 0) {
      return [];
    }

    if (ticketPoolDefinitions.length === 1) {
      const ticketDefinitions = ticketPoolDefinitions[0].ticketDefinitions;
      const date= ticketDefinitions[0].startDate;

      return this.getTicketDefinitionsAsCartEntries(ticketDefinitions, date);
    }

    return [];
  };

  getTicketDefinitionsFromPool = (ticketPoolDefinitions, ticket) => {
    const ticketDefinitions = this.getTicketModalEntries(ticketPoolDefinitions);

    return ticketDefinitions.map((element) => {
      const ticketIndex = ticket.entries.findIndex((item) => item.id === element.id);

      if (ticketIndex !== -1) {
        return ticket.entries[ticketIndex];
      }

      return element;
    });
  };

  handlePaymentButtonPress = () => {
    const { history, orderViewConfig } = this.props;

    history.push(orderViewConfig.path);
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
        const { fetchSightEvent } = this.props;

        fetchSightEvent({ id });

        this.setState({
          ticket,
        });

        this.openModal(modalType.TICKET);
      },
    };

    actions[methodName] && actions[methodName]();
  };

  handleTicketModalActionButtonPress = (sightEntry) => {
    const { updateSightEntries } = this.props;
    const { ticket } = this.state;

    updateSightEntries(ticket, sightEntry);
    this.closeModal(modalType.TICKET)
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
    let sightEvent = null;

    if (ticket && nextSight && Object.keys(nextSight).length) {
      sightEvent = {
        ...nextSight,
      };

      sightEvent.tickets = this.getTicketDefinitionsFromPool(sightEvent.ticketPoolDefinitions, ticket);
    }

    this.setState({
      sightEvent,
    });
  };

  render() {
    const { recommended, tickets } = this.props;
    const { sightEvent, ticket, ticketModalVisible } = this.state;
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
                renderItem={(sightEvent) => {
                  return (<SightTile sight={sightEvent} expanded />);
                }}
              />
              :
              null
            }
        </Content>
        <HumongousButton
          disabled={tickets.length === 0}
          float
          onPress={() => this.handlePaymentButtonPress()}
          text={i18n.button}
        />
        {ticketModalVisible && sightEvent && Object.keys(sightEvent).length ?
          <TicketModal
            cartItem={ticket}
            poolDefinitions={sightEvent.ticketPoolDefinitions}
            onSubmit={this.handleTicketModalActionButtonPress}
            onClose={() => this.closeModal(modalType.TICKET)}
            sightEvent={{
              agreements: sightEvent.agreements || [],
              city: sightEvent.location ? sightEvent.location.city : '',
              id: sightEvent.id,
              name: sightEvent.name,
            }}
            visible={ticketModalVisible}
          />
          :
          null
        }
      </Container>
    );
  }
}

CartView.propTypes = {
  deleteSightEntries: PropTypes.func.isRequired,
  fetchRecommended: PropTypes.func.isRequired,
  fetchSightEvent: PropTypes.func.isRequired,
  isConnected: PropTypes.bool,
  orderViewConfig: PropTypes.shape({}).isRequired,
  setTitle: PropTypes.func.isRequired,
  recommended: PropTypes.arrayOf(PropTypes.shape({})),
  sightEvent: PropTypes.shape({}),
  tickets: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  ticketEntries: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  updateSightEntries: PropTypes.func.isRequired,
};

CartView.defaultProps = {
  recommended: [],
};

export default CartView;
