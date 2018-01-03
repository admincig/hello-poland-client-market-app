import React, { Component } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { compose } from 'redux';
import {selectors as configSelectors} from "../../../shared/redux/config";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

class FacilityList extends Component {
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

FacilityList.propTypes = {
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
)(FacilityList);
