import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, Text } from 'react-native';
import QRCode from 'node-qrcode/';

const BarCode = ({ value }) => <Text>{QRCode.toDataURL(value)}</Text>;

BarCode.propTypes = {
  value: PropTypes.string.isRequired,
};

export default BarCode;
