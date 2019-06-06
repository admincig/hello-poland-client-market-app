import { compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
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

const mapDispatchToProps = {
  clearSearchResults: sightsActions.clearSearchResults,
  fetchList: sightsActions.fetchList,
  fetchSearchResults: sightsActions.fetchSearchResults,
  setTitle: headerActions.setTitle,
};

export default compose(
  withRouter,
  connect(mapStateToProps, mapDispatchToProps),
  Layout({
    backButton: true,
    footer: true,
    shadow: false,
  }),
)(ViewComponent);
