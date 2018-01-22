import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { actions as cartActions } from '../../../shared/redux/cart';
import TicketModal from './component/ticket-modal';

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    addTickets: cartActions.addSightWithEntries,
  }, dispatch),
});

export default compose(
  connect(
    null,
    mapDispatchToProps,
  ),
)(TicketModal);
