import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-native';
import { selectors as configSelectors } from '../../../shared/redux/config';
import {
  actions as sightsActions,
  selectors as sightsSelectors
} from "../../../shared/redux/sights";
import Layout from '../../container/layout';
import SightsView from './component/sights-view';

const mapStateToProps = state => ({
  baseURL: configSelectors.getAppConfig(state).http.baseURL,
  sight: sightsSelectors.getSight(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    fetchItem: sightsActions.fetchItem,
  }, dispatch),
});

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
  withRouter,
  Layout({ navbar: true }),
)(SightsView);
