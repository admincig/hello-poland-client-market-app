import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import { actions as headerActions } from '../../container/header/redux/header';
import { selectors as configSelectors } from '../../../shared/redux/config';
import {
  actions as ticketActions,
  selectors as ticketSelectors,
} from '../../../shared/redux/tickets';
import { selectors as profileSelectors } from '@hello-poland/commons/redux/profile';
import Layout from '../../container/layout';
import ViewComponent from './component/tickets-list';

const mapStateToProps = state => ({
  isAuthenticated: profileSelectors.isAuthenticated(state),
  isConnected: state.network.isConnected,
  loginViewConfig: configSelectors.getViewByName(state, 'AccountLoginView'),
  tickets: ticketSelectors.getTickets(state),
  ticketsListConfig: configSelectors.getViewByName(state, 'TicketsList'),
  ticketsViewConfig: configSelectors.getViewByName(state, 'TicketsView'),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    deleteTicket: ticketActions.deleteTicket,
    fetchTicketsList: ticketActions.fetchTicketsList,
    setTitle: headerActions.setTitle,
  }, dispatch),
});

export default compose(
  withRouter,
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
  Layout({
    footer: true,
  }),
)(ViewComponent);
