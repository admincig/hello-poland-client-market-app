import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet } from 'react-native';
import { getImageVariant } from '../../utils/image';

const styles = StyleSheet.create({
  image: {
    height: 256,
    width: null,
  },
});

const Picture = ({ data, variant, ...props }) => {
  const image = getImageVariant(data, variant);

  return <Image style={styles.image} {...props} source={image} />;
};

Picture.propTypes = {
  data: PropTypes.oneOfType([
    PropTypes.shape({
      qvga: PropTypes.string, // width: 320 px
      vga: PropTypes.string, // width: 640 px
      xga: PropTypes.string, // width: 1024 px
      hd: PropTypes.string, // width: 720 px
      fhd: PropTypes.string, // width: 1080 px
      sxga: PropTypes.string, // width: 1280 px
      fourk: PropTypes.string, // width: 4096 px
      original: PropTypes.string, // width: 2000+ px
    }),
    PropTypes.string,
  ]).isRequired,
  variant: PropTypes.string,
};

Picture.defaultProps = {
  variant: 'qvga',
};

export default Picture;
