import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Text } from 'native-base';
import BarCode from '../bar-code';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 40,
  },
  spacer: {
    borderColor: '#d6d6d6',
    borderStyle: 'dashed',
    borderWidth: 1,
    marginVertical: 5,
    width: '100%',
  },
  text: {
    color: '#3e3e3e',
    fontFamily: 'PalanquinDark_semibold',
    fontSize: 18,
    lineHeight: 22,
  },
});

const TicketDetailsBarcode = ({ name, value }) => (
  <View style={styles.container}>
    <Text style={styles.text}>{name}</Text>
    <View style={styles.spacer} />
    <BarCode value={value} size={160} />
  </View>
);

TicketDetailsBarcode.propTypes = {
  name: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

export default TicketDetailsBarcode;
