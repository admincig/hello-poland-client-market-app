import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-native';
import { actions as cartActions } from '../../../shared/redux/cart';
import { selectors as configSelectors } from '../../../shared/redux/config';
import {
  actions as sightsActions,
  selectors as sightsSelectors,
} from 'hellopoland-react-commons/src/redux/sights';
import SightTile from './component/sight-tile';

const mapStateToProps = state => ({
  requestData: sightsSelectors.getSight(state),
  viewConfig: configSelectors.getViewByName(state, 'SightsView'),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    fetchSight: sightsActions.fetchItem,
    updateSightEntries: cartActions.updateSightEntries,
  }, dispatch),
});

export default compose(
  withRouter,
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
)(SightTile);
