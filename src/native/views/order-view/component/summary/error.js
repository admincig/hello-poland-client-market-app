import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet } from 'react-native';
import { Content, Text } from 'native-base';
import OutOfTickets from '../../assets/out-of-tickets.png'
import i18n from '../../i18n/pl';

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center',
  },
  image: {
    height: 305,
    width: 314,
  },
  text: {
    textAlign: 'center',
  },
});

const OrderError = ({ error }) => {
  let { data, status } = error;
  const { message } = data || {};

  if (!i18n.error[status]) {
    status = 500;
  }

  let errorMessage = i18n.error[status];

  if (message && message.length) {
    errorMessage = message;
  }

  return (
    <Content contentContainerStyle={styles.content} >
      <Image source={OutOfTickets} style={styles.image} />
      <Text style={styles.text}>{errorMessage}</Text>
    </Content>
  );
};

OrderError.propTypes = {
  error: PropTypes.shape({}).isRequired,
};

export default OrderError;
