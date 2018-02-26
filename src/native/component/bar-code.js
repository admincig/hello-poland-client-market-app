import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, Text } from 'react-native';

const styles = StyleSheet.create({
  image: {
    margin: 18,
  },
});

class BarCode extends Component {
  render() {
    const { data, size, style, value, ...rest } = this.props;

    if (!data || !value || size == null) {
      return null;
    }

    return (
      <Image
        source={{uri: data}}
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
  data: PropTypes.string,
  size: PropTypes.number,
  value: PropTypes.string,
};

export default BarCode;
