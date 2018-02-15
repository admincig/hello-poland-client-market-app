import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, Text } from 'react-native';
import axios from 'axios';
const Buffer = require('buffer').Buffer; // Expo doesn't support WorkerGlobalScope outside DevTools

const styles = StyleSheet.create({
  image: {
    margin: 18,
  },
});

class BarCode extends Component {
  state = {
    image: null,
  };

  componentWillMount() {
    const { size, value } = this.props;
    this.setImage({ size, value });
  }

  componentWillReceiveProps(nextProps) {
    this.setImage(nextProps);
  }

  getImageAsBase64 = async (value, size) => {
    const url = `https://chart.googleapis.com/chart?cht=qr&chl=${value}&chs=${size}x${size}&chld=H|0`;

    try {
      const response = await axios.get(url, {
        baseURL: '',
        responseType: 'arraybuffer'
      });

      const { headers, data } = response;

      const image = Buffer.from(data).toString('base64');

      return `data:${headers['content-type'].toLowerCase()};base64,${image}`;
    } catch(error) {
      console.log('BarCode', error);

      return null;
    }
  };

  setImage = async ({ size, value }) => {
    const image = await this.getImageAsBase64(value, size);

    this.setState({ image });
  };

  render() {
    const { size, style, value, ...rest } = this.props;
    const { image } = this.state;

    if (!image || !value || size == null) {
      return null;
    }

    return (
      <Image
        source={{uri: image}}
        style={[
          { height: size, width: size },
          styles.image,
          style,
        ]}
        {...rest}
      />
    );
  }
}

BarCode.propTypes = {
  size: PropTypes.number.isRequired,
  value: PropTypes.string.isRequired,
};

export default BarCode;
