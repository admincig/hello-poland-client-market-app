import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import {
  actions as sightsActions,
  selectors as sightsSelectors
} from '@hello-poland/commons/redux/sights';
import { actions as headerActions } from '../../container/header/redux/header';
import Layout from '../../container/layout';
import ViewComponent from './component/sights-list';

const mapStateToProps = state => ({
  sights: sightsSelectors.getSights(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    clearSearchResults: sightsActions.clearSearchResults,
    fetchList: sightsActions.fetchList,
    fetchSearchResults: sightsActions.fetchSearchResults,
    setTitle: headerActions.setTitle,
  }, dispatch),
});

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
  Layout({
    backButton: true,
    footer: true,
    shadow: false,
  }),
)(ViewComponent);
