import React from 'react';
import PropTypes from 'prop-types';
import _isNumber from 'lodash/isNumber';
import { Image, StyleSheet, Text, View } from 'react-native';
import ScoreStar from '../../shared/assets/images/score-star.png';

const variables = {
  palanquinDark: 'PalanquinDark_semibold',
  primaryColor: '#f92c4f',
  secondaryColor: '#fff',
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: variables.primaryColor,
    borderRadius: 2,
    height: 68,
    justifyContent: 'space-around',
    overflow: 'hidden',
    paddingTop: 4,
    paddingBottom: 16,
    width: 56,
  },
  icon: {
    height: 28,
    width: 28,
  },
  indent: {
    borderRadius: 2,
    borderTopWidth: 0,
    borderRightWidth: 56/2.0,
    borderBottomWidth: 12,
    borderLeftWidth: 56/2.0,
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: variables.secondaryColor,
    borderLeftColor: 'transparent',
    position: 'absolute',
    bottom: -1,
  },
  text: {
    color: variables.secondaryColor,
    fontFamily: variables.palanquinDark,
    fontWeight: '500',
  },
});

const Score = ({ score }) => _isNumber(score)
  ? <View style={styles.container}>
      <Image
        source={ScoreStar}
        style={styles.icon}
      />
      <Text style={styles.text}>{score.toFixed(1)}</Text>
      <View style={styles.indent} />
    </View>
  : null;

Score.propTypes = {
  score: PropTypes.number,
};

Score.defaultProps = {
  score: null,
};

export default Score;
