import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Text } from 'native-base';

const styles = StyleSheet.create({
  error: {
    color: '#f92c4f',
  },
  message: {
    fontFamily: 'OpenSans',
    fontSize: 12,
    height: 17,
    textAlign: 'right',
  },
});

function getMessageType(props) {
  const messageTypes = [
    'error',
    'info',
    'warn',
  ];

  const keys = Object.keys(props);
  const type = keys.filter((key) => messageTypes.includes(key) && props[key] === true)[0];

  return type || '';
}

const ValidationMessage = ({ children, style, text, ...rest }) => {
  const messageType = getMessageType(rest);

  return (
    <Text style={[styles.message, styles[messageType], style]}>
      {text}
    </Text>
  );
};

ValidationMessage.propTypes = {
  error: PropTypes.bool,
  text: PropTypes.string,
};

ValidationMessage.defaultProps = {
  error: false,
  text: '',
};

export default ValidationMessage;
