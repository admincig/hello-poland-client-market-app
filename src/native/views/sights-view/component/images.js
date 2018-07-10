import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, View } from 'react-native';

const styles = StyleSheet.create({
  image: {
    height: 256,
    width: null,
  },
});

const getImageURI = (baseURL, mainImage) => {
  if (baseURL && baseURL.lenght && mainImage && mainImage.vga) {
    return `${baseURL}${mainImage.vga}`;
  }

  return null
};

const SightImages = ({ baseURL, images, mainImage }) => {
  const imageURI = getImageURI(baseURL, mainImage);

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
}

SightImages.propTypes = {
  baseURL: PropTypes.string.isRequired,
  mainImage: PropTypes.shape({}).isRequired,
  images: PropTypes.arrayOf(PropTypes.shape({})),
};

SightImages.defaultProps = {
  images: [],
};

export default SightImages;
