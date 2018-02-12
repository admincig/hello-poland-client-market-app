import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { actions as headerActions } from '../../container/header/redux/header';
import {
  actions as ticketActions,
  selectors as ticketSelectors,
} from '../../../shared/redux/tickets';
import Layout from '../../container/layout';
import ViewComponent from './component/tickets-list';

const mapStateToProps = state => ({
  tickets: ticketSelectors.getTicketsAsList(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    deleteTicket: ticketActions.deleteTicket,
    fetchTickets: ticketActions.fetchTickets,
    setTitle: headerActions.setTitle,
  }, dispatch),
});

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
  Layout({
    footer: true,
  }),
)(ViewComponent);
