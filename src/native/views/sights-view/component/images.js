import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet } from 'react-native';
import { getImage } from '../../../utils/image';

const styles = StyleSheet.create({
  image: {
    height: 256,
    width: null,
  },
});

const SightImages = ({ images, mainImage }) => {
  const image = getImage(mainImage);

  return (
    <Image
      source={image}
      style={styles.image}
    />
  );
};

SightImages.propTypes = {
  mainImage: PropTypes.shape({}),
  images: PropTypes.arrayOf(PropTypes.shape({})),
};

SightImages.defaultProps = {
  images: [],
};

export default SightImages;
