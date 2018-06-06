import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import { actions as headerActions } from '../../container/header/redux/header';
import { selectors as configSelectors } from '../../../shared/redux/config';
import {
  actions as ticketActions,
  selectors as ticketSelectors,
} from '../../../shared/redux/tickets';
import { selectors as userSelectors } from '../../../shared/redux/user';
import Layout from '../../container/layout';
import ViewComponent from './component/tickets-list';

const mapStateToProps = state => ({
  isAuthenticated: userSelectors.isAuthenticated(state),
  isConnected: state.network.isConnected,
  tickets: ticketSelectors.getTickets(state),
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
