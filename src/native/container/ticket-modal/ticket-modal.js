import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
// import { actions as cartActions } from "../../../shared/redux/sights";
import TicketModal from './component/ticket-modal';

const mapStateToProps = state => ({
  // baseURL: configSelectors.getAppConfig(state).http.baseURL,
  // sight: sightsSelectors.getSight(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    // clearItem: sightsActions.clearItem,
    // fetchItem: sightsActions.fetchItem,
    // setTitle: headerActions.setTitle,
  }, dispatch),
});

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
)(TicketModal);
