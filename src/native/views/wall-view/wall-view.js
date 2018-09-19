import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { actions as headerActions } from '../../container/header/redux/header';
import {
  actions as newsActions,
  selectors as newsSelectors,
} from '../../../shared/redux/news';
import ViewComponent from './component/wall-view';
import Layout from '../../container/layout';

const mapStateToProps = state => ({
  posts: newsSelectors.getPosts(state),
});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
    setTitle: headerActions.setTitle,
    fetchPosts: newsActions.fetchList,
  }, dispatch),
});

export default compose(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
  Layout({
    backButton: true,
    footer: true,
  }),
)(ViewComponent);
