import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-native';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Container, Content, Text } from 'native-base';
import Offline from '../../../component/offline';
import TicketGroup from '../../../component/ticket-group/ticket-group';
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
    const { fetchTicketsList, isConnected, setTitle } = this.props;

    if (isConnected) {
      fetchTicketsList();
    }

    setTitle(i18n.title);
  }

  handleActionPress = (actionType, ticketId) => {
    if (actionType === 'DELETE') {
      Alert.alert(
        '',
        i18n.deleteText,
        [
          { text: i18n.cancel, style: 'cancel' },
          { text: i18n.delete, onPress: () => this.handleTicketDelete(ticketId) }
        ]
      );
    }
  };

  handleTicketDelete = (ticketId) => {
    const { deleteTicket, isConnected } = this.props;

    if (isConnected) {
      deleteTicket(ticketId);
    }
  };

  getViewURL = (path, params) => {
    return Object.keys(params).reduce((next, key) => {
      return next.replace(`:${key}`, params[key]);
    }, path);
  };

  render() {
    const { tickets, ticketsViewConfig: { path } } = this.props;

    return (
      <Container style={styles.container} >
        <Content contentContainerStyle={styles.content} >
          {tickets.length ?
            tickets.map((ticket, index) => (
              <Link
                activeOpacity={1}
                component={TouchableOpacity}
                key={index}
                to={this.getViewURL(path, { id: ticket.id })}
              >
                <TicketGroup
                  actions={ACTIONS}
                  onActionPress={(action) => this.handleActionPress(action.type, ticket.id)}
                  ticket={ticket}
                />
              </Link>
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
  fetchTicketsList: PropTypes.func.isRequired,
  isConnected: PropTypes.bool,
  setTitle: PropTypes.func.isRequired,
  tickets: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    date: PropTypes.string.isRequired,
    entries: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
      quantity: PropTypes.number.isRequired,
    })).isRequired,
    sight: PropTypes.shape({
      id: PropTypes.number,
      location: PropTypes.shape({
        city: PropTypes.string,
      }),
      name: PropTypes.string.isRequired,
    }).isRequired,
  })).isRequired,
  ticketsViewConfig: PropTypes.shape({}).isRequired,
};

export default TicketsList;
