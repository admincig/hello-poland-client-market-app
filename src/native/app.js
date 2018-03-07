import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { NativeModules } from 'react-native';
import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import { withNetworkConnectivity } from 'react-native-offline';
import { Container } from 'native-base';
import { selectors as configSelectors } from '../shared/redux/config';
import { actions as userActions } from '../shared/redux/user';
import createRoutes from './services/router-native';

const { OMGModule, P24LibModule } = NativeModules;

class App extends Component {
  componentWillMount() {
    const { fetchUser, redirects, views } = this.props;
    this.generateRoutes(views, redirects);
    fetchUser();
    console.log('NativeModules',NativeModules, P24LibModule, OMGModule);
  }

  componentWillReceiveProps({ redirects, views }) {
    const {
      redirects: r,
      views: v,
    } = this.props;

    if (r !== redirects || v !== views) {
      this.generateRoutes(views, redirects);
    }
  }

  generateRoutes(views, redirects) {
    this.routes = createRoutes({
      redirects,
      views,
    });
  }

  render() {
    return (
      <Container>
        { this.routes }
      </Container>
    );
  }
}

App.propTypes = {
  fetchUser: PropTypes.func.isRequired,
  redirects: PropTypes.arrayOf(PropTypes.object).isRequired,
  views: PropTypes.arrayOf(PropTypes.object).isRequired,
};

function mapStateToProps(state) {
  if (__DEV__) {
    console.log(state);
  }

  return {
    redirects: configSelectors.getParsedRedirects(state),
    views: configSelectors.getViewsAsArray(state),
  };
}

function mapDispatchToProps(dispatch) {
  return {
    ...bindActionCreators({
    fetchUser: userActions.fetchUser,
  }, dispatch),
  };
}

export default compose(
  withNetworkConnectivity({
    withRedux: true,
  }),
  withRouter,
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
)(App);


