import { compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as configSelectors } from '../../../shared/redux/config';
import { selectors as profileSelectors } from '@hello-poland/commons/redux/profile';
import Footer from './component/footer';

const mapStateToProps = state => ({
  isAuthenticated: profileSelectors.isAuthenticated(state),
  views: configSelectors.getViewsAsArray(state),
});

export default compose(
  connect(
    mapStateToProps,
  ),
)(Footer);
