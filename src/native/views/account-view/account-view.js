import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import {
  actions as profileActions,
  selectors as profileSelectors,
} from '@hello-poland/commons/redux/profile';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { actions as headerActions } from '../../container/header/redux/header';
import Layout from '../../container/layout';
import ViewComponent from './component/account-view';

const mapStateToProps = state => ({
  isAuthenticated: profileSelectors.isAuthenticated(state),
  loginViewConfig: configSelectors.getViewByName(state, 'AccountLoginView'),
  user: profileSelectors.getProfile(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    fetchProfile: profileActions.fetchProfile,
    logout: profileActions.logout,
    setTitle: headerActions.setTitle,
  }, dispatch),
});

export default compose(
  withRouter,
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
  Layout({
    footer: true,
  }),
)(ViewComponent);
