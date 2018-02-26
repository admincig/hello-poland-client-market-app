import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Text } from 'native-base';
import BarCode from '../bar-code';

const styles = StyleSheet.create({
  barcodeValue: {
    color: '#686868',
    fontFamily: 'OpenSans',
    fontSize: 14,
    paddingBottom: 10,
    paddingHorizontal: 10,
  },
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

const TicketDetailsBarcode = ({ barcode: { data, value }, name }) => (
  <View style={styles.container}>
    <Text style={styles.text}>{name}</Text>
    <View style={styles.spacer} />
    <BarCode data={data} value={value} size={160} />
    <Text style={styles.barcodeValue}>{value}</Text>
  </View>
);

TicketDetailsBarcode.propTypes = {
  barcode: PropTypes.shape({
    data: PropTypes.string,
    ticketId: PropTypes.number,
    value: PropTypes.string,
  }).isRequired,
  name: PropTypes.string.isRequired,
};

export default TicketDetailsBarcode;
