import { compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { selectors as userSelectors } from '../../../shared/redux/user';
import Footer from './component/footer';

const mapStateToProps = state => ({
  isAuthenticated: userSelectors.isAuthenticated(state),
  views: configSelectors.getViewsAsArray(state),
});

export default compose(
  connect(
    mapStateToProps,
  ),
)(Footer);
