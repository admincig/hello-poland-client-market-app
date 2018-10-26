import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Text } from 'native-base';
import { FlatCard, FlatCardItem } from '../flat-card/flat-card';
import theme from '../../services/native-base-theme/variables/platform';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  subtitle: {
    color: '#000',
    fontSize: theme.fontSizeBase * 0.9,
  },
  title: {
    color: theme.brandPrimary,
    flexShrink: 1,
    fontFamily: theme.fontPalanquinSemibold,
    fontSize: theme.fontSizeBase * 2.1,
    lineHeight: theme.fontSizeBase * 2.6,
    marginTop: 15,
  },
});

const Headline = ({ primary, secondary }) => (
  <FlatCard border={false}>
    <FlatCardItem>
      <Text style={styles.title}>{primary}</Text>
    </FlatCardItem>
    <FlatCardItem>
      <Text style={styles.subtitle}>{secondary}</Text>
    </FlatCardItem>
  </FlatCard>
);

Headline.propTypes = {
  primary: PropTypes.string.isRequired,
  secondary: PropTypes.string,
};

Headline.defaultProps = {
  secondary: null,
};

export default Headline;
