import { compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-native';
import { selectors as configSelectors } from '../../../shared/redux/config';
import SightTile from './component/sight-tile';

const mapStateToProps = state => ({
  baseURL: configSelectors.getAppConfig(state).http.baseURL,
});

export default compose(
  withRouter,
  connect(
    mapStateToProps,
  ),
)(SightTile);
