import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import {
  actions as userActions,
  selectors as userSelectors,
} from '../../../shared/redux/user';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { actions as headerActions } from '../../container/header/redux/header';
import Layout from '../../container/layout';
import ViewComponent from './component/account-view';

const mapStateToProps = state => ({
  isAuthenticated: userSelectors.isAuthenticated(state),
  loginViewConfig: configSelectors.getViewByName(state, 'AccountLoginView'),
  user: userSelectors.getUser(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    fetchUser: userActions.fetchUser,
    logout: userActions.logout,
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
