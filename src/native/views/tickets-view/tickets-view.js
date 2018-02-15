import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import {
  actions as ticketActions,
  selectors as ticketSelectors
} from '../../../shared/redux/tickets';
import Layout from '../../container/layout';
import ViewComponent from './component/tickets-view';

const mapStateToProps = state => ({
  ticket: ticketSelectors.getTicket(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    clearTicketItem: ticketActions.clearTicketItem,
    fetchTicketItem: ticketActions.fetchTicketItem,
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
