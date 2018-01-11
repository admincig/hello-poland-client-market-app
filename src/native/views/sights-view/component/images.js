import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, View } from 'react-native';

const styles = StyleSheet.create({
  image: {
    height: 256,
    width: null,
  },
});

const SightImages = ({ baseURL, images, mainImage }) => (
  <View>
    <Image
      source={{uri: `${baseURL}${mainImage}`}}
      style={styles.image}
    />
    {images && images.length ?
      images.map((image) => (
        <Image
          source={{uri: `${baseURL}${image}`}}
          style={styles.image}
        />
      ))
      :
      null
    }
  </View>
);

SightImages.propTypes = {
  baseURL: PropTypes.string.isRequired,
  mainImage: PropTypes.string.isRequired,
  images: PropTypes.arrayOf(PropTypes.string)
};

SightImages.defaultProps = {
  images: [],
};

export default SightImages;
