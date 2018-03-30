import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import { selectors as configSelectors } from '../../../shared/redux/config';
import {
  actions as userActions,
  selectors as userSelectors,
} from '../../../shared/redux/user';
import { actions as headerActions } from '../../container/header/redux/header';
import Layout from '../../container/layout';
import ViewComponent from './component/account-login-view';

const mapStateToProps = state => ({
  isAuthenticated: userSelectors.isAuthenticated(state),
  user: userSelectors.getUser(state),
  viewConfig: configSelectors.getViewByName(state, 'AccountView'),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    login: userActions.login,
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
