import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Content, Text } from 'native-base';

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center',
  },
});

const OrderPayment = ({ hash }) => (
  <Content contentContainerStyle={styles.content} >
    <Text>Przelewy24</Text>
    <Text>{hash}</Text>
  </Content>
);

OrderPayment.propTypes = {
  hash: PropTypes.string.isRequired,
};

export default OrderPayment;
