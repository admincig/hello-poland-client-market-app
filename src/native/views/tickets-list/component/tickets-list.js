import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-native';
import { Alert, RefreshControl, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Container, Content, Text } from 'native-base';
import EmptyResults from '../../../component/empty-results/empty-results';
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
  state = {
    isRefreshing: false,
  };

  componentDidMount() {
    const { isAuthenticated, setTitle } = this.props;

    if (isAuthenticated) {
      setTitle(i18n.title);

      this.handleTicketsFetch();
    } else {
      this.handleAuthRedirect();
    }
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

  handleAuthRedirect = () => {
    const { history, loginViewConfig, ticketsListConfig } = this.props;

    history.push(`${loginViewConfig.path}?redirect=${ticketsListConfig.path}`);
  };

  handleTicketDelete = (ticketId) => {
    const { deleteTicket, isConnected } = this.props;

    if (isConnected) {
      deleteTicket(ticketId);
    }
  };

  handleTicketsFetch = () => {
    const { fetchTicketsList, isConnected } = this.props;

    if (isConnected) {
      fetchTicketsList();
    }
  };

  getViewURL = (path, params) => {
    return Object.keys(params).reduce((next, key) => {
      return next.replace(`:${key}`, params[key]);
    }, path);
  };

  render() {
    const { isAuthenticated, tickets, ticketsViewConfig: { path } } = this.props;
    const { isRefreshing } = this.state;

    return (
      <Container style={styles.container} >
        <Content
          contentContainerStyle={styles.content}
          refreshControl={(
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={this.handleTicketsFetch}
            />
          )}
        >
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
              {isAuthenticated ?
                <EmptyResults
                  message={i18n.emptyList}
                  refreshHandler={this.handleTicketsFetch}
                />
                :
                <Text style={{ textAlign: 'center' }}>{i18n.unauthorized}</Text>
              }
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
  isAuthenticated: PropTypes.bool.isRequired,
  isConnected: PropTypes.bool,
  loginViewConfig: PropTypes.shape({}).isRequired,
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
  ticketsListConfig: PropTypes.shape({}).isRequired,
};

export default TicketsList;
