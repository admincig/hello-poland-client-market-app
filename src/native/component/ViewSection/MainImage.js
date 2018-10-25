import React from 'react';
import { StyleSheet } from 'react-native';
import Picture from '../Picture';

const styles = StyleSheet.create({
  image: {
    height: 256,
    width: null,
  },
});

const MainImage = props => <Picture {...props} style={styles.image} />;

export default MainImage;
