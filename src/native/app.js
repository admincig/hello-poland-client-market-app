import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, Text, View } from 'react-native';
import { bindActionCreators, compose } from 'redux';
import { connect } from 'react-redux';
import { actions as configActions, selectors as configSelectors } from '../shared/redux/config';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

class App extends Component {
  render() {
    return (
      <View style={styles.container}>
        <Text>Open up App.js to start working on your app!</Text>
        <Text>Changes you make will automatically reload.</Text>
        <Text>Shake your phone to open the developer menu.</Text>
      </View>
    );
  }
}

App.propTypes = {
  appConfig: PropTypes.shape({}).isRequired,
};

function mapStateToProps(state) {
  return {
    appConfig: configSelectors.getAppConfig(state),
  };
}

export default compose(
  connect(
    mapStateToProps,
  ),
)(App);


