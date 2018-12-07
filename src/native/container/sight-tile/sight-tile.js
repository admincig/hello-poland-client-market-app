import { compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-native';
import { selectors as configSelectors } from '../../../shared/redux/config';
import SightTile from './component/sight-tile';

const mapStateToProps = state => ({
  viewConfig: configSelectors.getViewByName(state, 'SightEventsView'),
});

export default compose(
  withRouter,
  connect(mapStateToProps),
)(SightTile);
