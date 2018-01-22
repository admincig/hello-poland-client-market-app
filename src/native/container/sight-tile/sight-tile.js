import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-native';
import { selectors as configSelectors } from '../../../shared/redux/config';
import {actions as sightsActions, selectors as sightsSelectors} from "../../../shared/redux/sights";
import SightTile from './component/sight-tile';

const mapStateToProps = state => ({
  baseURL: configSelectors.getAppConfig(state).http.baseURL,
  requestData: sightsSelectors.getSight(state),
  viewConfig: configSelectors.getViewByName(state, 'SightsView'),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    fetchSight: sightsActions.fetchItem,
  }, dispatch),
});

export default compose(
  withRouter,
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
)(SightTile);
