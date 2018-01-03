import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import {
  actions as facilitiesActions,
  selectors as facilitiesSelectors
} from "../../../shared/redux/facilities";
import FacilitiesList from './component/facilities-list';

const mapStateToProps = state => ({
  facilities: facilitiesSelectors.getFacilityList(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    fetchList: facilitiesActions.fetchList,
  }, dispatch),
});

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
)(FacilitiesList);
