import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-native';
import { actions as cartActions } from '@hello-poland/commons/redux/cart';
import { selectors as configSelectors } from '../../../shared/redux/config';
import {
  actions as sightEventsActions,
  selectors as sightEventsSelectors,
} from '@hello-poland/commons/redux/sightEvents';
import SightTile from './component/sight-tile';

const mapStateToProps = state => ({
  requestData: sightEventsSelectors.getSightEvent(state),
  viewConfig: configSelectors.getViewByName(state, 'SightsView'),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    fetchSightEvent: sightEventsActions.fetchItem,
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
