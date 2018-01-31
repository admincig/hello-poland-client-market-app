import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import {
  actions as authActions,
  selectors as authSelectors,
} from '../../../shared/redux/auth';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { actions as headerActions } from '../../container/header/redux/header';
import Layout from '../../container/layout';
import ViewComponent from './component/account-login-view';

const mapStateToProps = state => ({
  isAuthenticated: authSelectors.isAuthenticated(state),
  googleConfig: configSelectors.getAppConfig(state).google,
  facebookConfig: configSelectors.getAppConfig(state).facebook,
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    login: authActions.login,
    setTitle: headerActions.setTitle,
  }, dispatch),
});

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
  Layout({
    footer: true,
  }),
)(ViewComponent);
