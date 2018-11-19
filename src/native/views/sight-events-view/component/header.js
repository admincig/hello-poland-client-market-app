import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, Text, View } from 'react-native';
import {
  styles as flatStyles,
  variables as flatVariables,
} from "../../../component/flat-card/flat-card";
import Score from '../../../component/score';

const variables = {
  ...flatVariables,
  palanquinDark: 'PalanquinDark_semibold',
  primaryColor: '#f92c4f',
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: variables.cardMargin,
  },
  subtitle: {
    color: '#000',
  },
  title: {
    color: variables.primaryColor,
    flexShrink: 1,
    fontFamily: variables.palanquinDark,
    fontSize: 32,
    lineHeight: 40,
    marginTop: 15,
  },
});

const SightHeader = ({ subtitle, title, score }) => (
  <View>
    <View style={[
        flatStyles.itemContainer,
        styles.container,
      ]}
    >
      <Text style={styles.title}>{title}</Text>
      <Score score={score} />

    </View>
    {subtitle && subtitle.length ?
      <Text
        style={[
          flatStyles.itemContainer,
          styles.subtitle
        ]}
      >
        {subtitle}
      </Text>
      :
      null
    }
  </View>
);

SightHeader.propTypes = {
  subtitle: PropTypes.string,
  score: PropTypes.number,
  title: PropTypes.string.isRequired,
};

SightHeader.defaultProps = {
  score: null,
  subtitle: '',
};

export default SightHeader;
