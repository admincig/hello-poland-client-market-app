import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { withRouter } from 'react-router';
import { Container } from 'native-base';
import { selectors as configSelectors } from '../shared/redux/config';
import createRoutes from './services/router-native';

class App extends Component {
  componentWillMount() {
    const { redirects, views } = this.props;
    this.generateRoutes(views, redirects);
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
  redirects: PropTypes.arrayOf(PropTypes.object).isRequired,
  views: PropTypes.arrayOf(PropTypes.object).isRequired,
};

function mapStateToProps(state) {
  return {
    redirects: configSelectors.getParsedRedirects(state),
    views: configSelectors.getViewsAsArray(state),
  };
}

export default compose(
  withRouter,
  connect(
    mapStateToProps,
  ),
)(App);


