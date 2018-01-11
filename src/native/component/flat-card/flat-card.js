import React from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import {
  styles as parsedStyles,
  variables as parsedVariables
} from './styles';

export const FlatCard = ({ border, children }) => (
  <View style={parsedStyles.cardContainer}>
    {children}
    {border ?
      <View style={parsedStyles.border}/>
      :
      null
    }
  </View>
);

FlatCard.propTypes = {
  border: PropTypes.bool,
  children: PropTypes.oneOfType([
    PropTypes.element,
    PropTypes.node,
  ]),
};

FlatCard.defaultProps = {
  border: true,
  children: null,
};

export const FlatCardItem = ({ children, header }) => (
  <View
    style={[
      parsedStyles.itemContainer,
      header ? parsedStyles.headerContainer : null,
    ]}
  >
    {children}
  </View>
);

FlatCardItem.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.element,
    PropTypes.node,
  ]),
  header: PropTypes.bool,
};

FlatCardItem.defaultProps = {
  children: null,
  header: false,
};

export const styles = parsedStyles;

export const variables = parsedVariables;
