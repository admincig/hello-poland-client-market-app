import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import {
  actions as authActions,
  selectors as authSelectors,
} from '../../../shared/redux/user';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { actions as headerActions } from '../../container/header/redux/header';
import Layout from '../../container/layout';
import ViewComponent from './component/account-view';

const mapStateToProps = state => ({
  isAuthenticated: authSelectors.isAuthenticated(state),
  loginViewConfig: configSelectors.getViewByName(state, 'AccountLoginView'),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    logout: authActions.logout,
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
