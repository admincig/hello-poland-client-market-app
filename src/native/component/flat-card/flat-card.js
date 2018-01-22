import React from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import {
  styles as parsedStyles,
  variables as parsedVariables
} from './styles';

export const FlatCard = ({ border, children, style, ...rest }) => (
  <View
    style={[
      parsedStyles.cardContainer,
      ...style,
    ]}
  >
    {children}
    {border ?
      <View style={parsedStyles.border} />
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
  style: PropTypes.array,
};

FlatCard.defaultProps = {
  border: true,
  children: null,
  style: [],
};

export const FlatCardItem = ({ children, header, style, ...rest }) => (
  <View
    style={[
      parsedStyles.itemContainer,
      header ? parsedStyles.headerContainer : null,
      ...style
    ]}
    {...rest}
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
  style: PropTypes.oneOfType([
    PropTypes.array,
    PropTypes.number,
    PropTypes.object,
  ]),
};

FlatCardItem.defaultProps = {
  children: null,
  header: false,
  style: [],
};

export const styles = parsedStyles;

export const variables = parsedVariables;
