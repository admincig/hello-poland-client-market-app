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
  headline: {
    fontWeight: '500',
    paddingBottom: 10,
  },
  text: {
    textAlign: 'center',
  },
});

const OrderError = ({ error }) => {
  let { data, status } = error;

  if (!i18n.error[status]) {
    status = 500;
  }

  const message = data.message && data.message.length ? data.message : i18n.error[status];
  const headlineStyle = status === 409 ? styles.headline : null;

  return (
    <Content contentContainerStyle={styles.content} >
      <Image source={OutOfTickets} style={styles.image} />
      <Text style={[styles.text, headlineStyle]}>{message}</Text>
    </Content>
  );
};

OrderError.propTypes = {
  error: PropTypes.shape({}).isRequired,
};

export default OrderError;
