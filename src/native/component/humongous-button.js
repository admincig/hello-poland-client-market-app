import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Button } from 'native-base';
import _isNumber from "lodash/isNumber";

const variables = {
  secondaryFont: 'PalanquinDark_semibold',
  primaryColor: '#f92c4f',
  secondaryColor: '#fff',
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: variables.primaryColor,
    borderRadius: 12,
    height: 64,
    justifyContent: 'center',
    margin: 8,
  },
  floated: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    left: 0,
  },
  shadow: {
    shadowColor: 'rgba(249, 44, 79, 0.35)',
    shadowOffset: {
      height: 15,
      width: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 10,
  },
  stretched: {
    alignSelf: 'stretch',
  },
});

class HumongousButton extends Component {
  parseStyles = (style) => {
    if (!style || _isNumber(style)) {
      return [style];
    }

    return style;
  };

  render() {
    const {
      children,
      float,
      noShadow,
      style,
      ...rest
    } = this.props;

    return (
      <Button
        style={[
          styles.container,
          float ? styles.floated : styles.stretched,
          noShadow ? null : styles.shadow,
          ...this.parseStyles(style),
        ]}
        {...rest}
      >
        {children}
      </Button>
    );
  }
}

HumongousButton.propTypes = {
  float: PropTypes.bool,
  noShadow: PropTypes.bool,
  style: PropTypes.oneOfType([
    PropTypes.array,
    PropTypes.number,
    PropTypes.object,
  ]),
};

HumongousButton.defaultProps = {
  float: false,
  noShadow: false,
};

export default HumongousButton;
