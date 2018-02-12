import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Container, Content, Text, View } from 'native-base';
import TicketCard from '../../../component/ticket-card/ticket-card';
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
    flexGrow: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: variables.padding,
    paddingVertical: 1.5 * variables.padding,
  },
  emptyList: {
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center',
  },
});

const ACTIONS = [
  {
    text: i18n.menuOptions.DELETE,
    type: 'DELETE',
  },
  {
    text: i18n.menuOptions.CANCEL,
    type: 'CANCEL',
  },
];

class TicketsList extends Component {
  componentWillMount() {
    const { fetchTickets, setTitle } = this.props;

    fetchTickets();
    setTitle(i18n.title);
  }

  render() {
    const { tickets } = this.props;

    return (
      <Container style={styles.container} >
        <Content contentContainerStyle={styles.content} >
          {tickets.length ?
            tickets.map((ticket, index) => (
              <TicketCard
                key={index}
                ticket={ticket}
              />
            ))
            :
            <View style={styles.emptyList}>
              <Text>{i18n.emptyList}</Text>
            </View>
          }
        </Content>
      </Container>
    );
  }
}

TicketsList.propTypes = {
  deleteTicket: PropTypes.func.isRequired,
  fetchTickets: PropTypes.func.isRequired,
  setTitle: PropTypes.func.isRequired,
  tickets: PropTypes.arrayOf(PropTypes.shape({
    city: PropTypes.string.isRequired,
    entries: PropTypes.arrayOf(PropTypes.shape({
      date: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      numbers: PropTypes.arrayOf(PropTypes.string).isRequired,
      quantity: PropTypes.number.isRequired,
    })).isRequired,
    name: PropTypes.string.isRequired,
  })).isRequired
};

export default TicketsList;
