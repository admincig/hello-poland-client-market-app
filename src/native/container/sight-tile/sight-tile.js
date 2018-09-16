import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-native';
import { actions as cartActions } from '@hello-poland/commons/redux/cart';
import { selectors as configSelectors } from '../../../shared/redux/config';
import SightTile from './component/sight-tile';

const mapStateToProps = state => ({
  viewConfig: configSelectors.getViewByName(state, 'SightEventsView'),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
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
