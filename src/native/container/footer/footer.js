import { compose } from 'redux';
import { connect } from 'react-redux';
import { selectors as configSelectors } from '../../../shared/redux/config';
import Footer from './component/footer';

const mapStateToProps = state => ({
  views: configSelectors.getViewsAsArray(state),
});

export default compose(
  connect(
    mapStateToProps,
  ),
)(Footer);
