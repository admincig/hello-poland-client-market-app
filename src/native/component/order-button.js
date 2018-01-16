import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Button } from 'native-base';

const variables = {
  palanquinDark: 'PalanquinDark_semibold',
  primaryColor: '#f92c4f',
  secondaryColor: '#fff',
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
    backgroundColor: variables.primaryColor,
    borderRadius: 12,
    height: 64,
    margin: 8,
  },
  shadow: {
    shadowColor: 'rgba(249, 44, 79, 0.35)',
    shadowOffset: {
      height: 15,
      width: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 10,
  },
});

const OrderButton = ({ disabled, onPress, shadow, ...rest }) => {
  const { children, style } = rest;

  return (
    <Button
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.container,
        !disabled && shadow ? styles.shadow : null,
        ...style,
      ]}
    >
      {children}
    </Button>
  )
};

OrderButton.propTypes = {
  disabled: PropTypes.bool,
  onPress: PropTypes.func,
  shadow: PropTypes.bool,
};

OrderButton.defaultProps = {
  disabled: false,
  onPress: () => {},
  shadow: false,
};

export default OrderButton;
