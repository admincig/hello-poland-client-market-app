import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Text, View } from 'native-base';

const classes = StyleSheet.create({
  message: {
    textAlign: 'center',
  },
  wrapper: {
    flex: 3,
    justifyContent: 'center',
  },
});

const ErrorView = ({ message }) => (
  <View style={classes.wrapper}>
    <Text style={classes.message}>{message}</Text>
  </View>
);

ErrorView.propTypes = {
  message: PropTypes.string.isRequired,
};

export default ErrorView;
