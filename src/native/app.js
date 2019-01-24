import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import { withNetworkConnectivity } from 'react-native-offline';
import { Container } from 'native-base';
import { selectors as configSelectors } from '../shared/redux/config';
import { actions as profileActions } from '@hello-poland/commons/redux/profile';
import createRoutes from './services/router-native';

class App extends Component {
  constructor(props) {
    super(props);

    const { redirects, views } = props;

    this.generateRoutes(views, redirects);
  }

  componentDidMount() {
    const { fetchProfile } = this.props;
    fetchProfile();
  }

  componentDidUpdate({ redirects: r, views: v }) {
    const {
      redirects,
      views,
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
  fetchProfile: PropTypes.func.isRequired,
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
      fetchProfile: profileActions.fetchProfile,
  }, dispatch),
  };
}

export default compose(
  withRouter,
  withNetworkConnectivity({
    withRedux: true,
  }),
  connect(
    mapStateToProps,
    mapDispatchToProps,
  ),
)(App);


