import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Container, Content, DeckSwiper, Text } from 'native-base';
import TicketCard from './ticket-card/ticket-card';
import SightTile from '../../../container/sight-tile/sight-tile';
import TicketModal from '../../../component/ticket-modal/ticket-modal';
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
  state = {
    modalVisible: false,
    sight: null,
    ticket: null,
  };

  componentWillMount() {
    const { fetchRecommended } = this.props;

    fetchRecommended();

    this.setHeaderTitle(i18n.title);
  }

  componentWillReceiveProps(nextProps) {
    const { sight } = nextProps;

    this.setSightWithUpdatedEntries(sight);
  }

  calculateTotalPrice = (tickets) => {
    return tickets.reduce((next, ticket) => {
      return next + ticket.entries.reduce((next, entry) => {
        return next + entry.price * entry.quantity;
      }, 0);
    }, 0);
  };

  closeModal = () => {
    this.setState({
      modalVisible: false,
      sight: null,
      ticket: null,
    });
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

        this.openModal();
      },
    };

    actions[methodName] && actions[methodName]();
  };

  handleTicketModalActionButtonPress = (sightEntry) => {
    const { updateSightEntries } = this.props;
    const { ticket } = this.state;

    updateSightEntries(ticket, sightEntry);
  };

  openModal = () => {
    this.setState({
      modalVisible: true,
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
    const { recommended, tickets } = this.props;
    const { modalVisible, sight } = this.state;
    const totalPrice = this.calculateTotalPrice(tickets);

    return (
      <Container style={styles.container} >
        <Content contentContainerStyle={styles.content} >
          {tickets.length ?
            tickets.map((ticket, index) => (
              <TicketCard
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
          disabled={tickets.length === 0}
          float
          text={i18n.button}
        />
        {modalVisible && sight && Object.keys(sight).length ?
          <TicketModal
            entries={sight.tickets}
            onActionButtonPress={(sightEntry) => this.handleTicketModalActionButtonPress(sightEntry)}
            onRequestClose={() => this.closeModal()}
            sight={{
              city: sight.location.city,
              id: sight.id,
              name: sight.name,
            }}
            visible={modalVisible}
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
  fetchSight: PropTypes.func.isRequired,
  setTitle: PropTypes.func.isRequired,
  recommended: PropTypes.arrayOf(PropTypes.shape({})),
  sight: PropTypes.shape({}),
  tickets: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  updateSightEntries: PropTypes.func.isRequired,
};

CartView.defaultProps = {
  recommended: [],
  sight: {},
};

export default CartView;
