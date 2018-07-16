import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, View } from 'react-native';

const styles = StyleSheet.create({
  image: {
    height: 256,
    width: null,
  },
});

const getImageURI = (image) => {
  if (image && (image.vga || image.original)) {
    return image.vga || image.original;
  }

  return null
};

const SightImages = ({ images, mainImage }) => {
  const imageURI = getImageURI(mainImage);

  return (
    <View>
      {imageURI ?
        <Image
          source={{uri: imageURI}}
          style={styles.image}
        />
        :
        <View style={styles.image} />
      }
    </View>
  );
};

SightImages.propTypes = {
  mainImage: PropTypes.shape({}).isRequired,
  images: PropTypes.arrayOf(PropTypes.shape({})),
};

SightImages.defaultProps = {
  images: [],
};

export default SightImages;
