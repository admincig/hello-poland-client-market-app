import { compose } from 'redux';
import { connect } from 'react-redux';
import {
  selectors as headerSelectors
} from "./redux/header";
import Header from './component/header';

const mapStateToProps = state => ({
  title: headerSelectors.getTitle(state),
});

export default compose(
  connect(
    mapStateToProps,
  ),
)(Header);
