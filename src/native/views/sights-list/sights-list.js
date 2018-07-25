import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { actions as headerActions } from '../../container/header/redux/header';
import {
  actions as sightsActions,
  selectors as sightsSelectors
} from 'hellopoland-react-commons/src/redux/sights';
import Layout from '../../container/layout';
import SightsList from './component/sights-list';

const mapStateToProps = state => ({
  sights: sightsSelectors.getSights(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    clearSearchResults: sightsActions.clearSearchResults,
    fetchList: sightsActions.fetchList,
    fetchSearchResults: sightsActions.fetchSearchResults,
    setTitle: headerActions.setTitle,
  }, dispatch),
});

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
  Layout({
    backButton: false,
    footer: true,
    shadow: false,
  }),
)(SightsList);
