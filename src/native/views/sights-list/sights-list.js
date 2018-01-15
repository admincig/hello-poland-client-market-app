import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as configSelectors } from '../../../shared/redux/config';
import {
  actions as sightsActions,
  selectors as sightsSelectors
} from "../../../shared/redux/sights";
import Layout from '../../container/layout';
import SightsList from './component/sights-list';

const mapStateToProps = state => ({
  baseURL: configSelectors.getAppConfig(state).http.baseURL,
  sights: sightsSelectors.getSights(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    fetchList: sightsActions.fetchList,
    fetchSearchResults: sightsActions.fetchSearchResults,
    clearSearchResults: sightsActions.clearSearchResults,
  }, dispatch),
});

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
  Layout({
    backButton: false,
    footer: true,
    shadow: false,
  }),
)(SightsList);
