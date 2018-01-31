import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Platform, StyleSheet } from 'react-native';
import { Button, Text } from 'native-base';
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
  disabled: {
    backgroundColor: '#b5b5b5',
  },
  floated: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    left: 0,
  },
  invertedContainer: {
    backgroundColor: '#fff',
    borderColor: variables.primaryColor,
    borderWidth: 2,
  },
  invertedText: {
    color: variables.primaryColor,
  },
  noShadow: {
    elevation: 0,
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
  text: {
    fontFamily: variables.secondaryFont,
    fontSize: 18,
    lineHeight: Platform.OS === 'ios' ? 22 : 16,
    paddingTop: Platform.OS === 'ios' ? 6 : 0,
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
      disabled,
      float,
      invertColors,
      noShadow,
      style,
      text,
      ...rest
    } = this.props;

    return (
      <Button
        disabled={disabled}
        style={[
          styles.container,
          disabled ? styles.disabled : null,
          float ? styles.floated : styles.stretched,
          noShadow ? styles.noShadow : styles.shadow,
          invertColors ? styles.invertedContainer : null,
          ...this.parseStyles(style),
        ]}
        {...rest}
      >
        {text.length ?
          <Text
            style={[
              styles.text,
              invertColors ? styles.invertedText : null,
            ]}
          >
            {text}
          </Text>
          :
          children
        }
      </Button>
    );
  }
}

HumongousButton.propTypes = {
  float: PropTypes.bool,
  invertColors: PropTypes.bool,
  noShadow: PropTypes.bool,
  style: PropTypes.oneOfType([
    PropTypes.array,
    PropTypes.number,
    PropTypes.object,
  ]),
  text: PropTypes.string,
};

HumongousButton.defaultProps = {
  float: false,
  invertColors: false,
  noShadow: false,
  text: '',
};

export default HumongousButton;
