import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { actions as headerActions } from '../../container/header/redux/header';
import ViewComponent from './component/sight-events-list';
import Layout from '../../container/layout';

const mapStateToProps = state => ({});

const mapDispatchToProps = dispatch => ({
  ...bindActionCreators({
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
  }),
)(ViewComponent);
