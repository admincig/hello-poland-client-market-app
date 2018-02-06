import React from 'react';
import PropTypes from 'prop-types';
import { Image, Platform, StyleSheet, View } from 'react-native';
import { Button, Text } from 'native-base';

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: 8,
    flex: 1,
    height: 60,
    marginHorizontal: 20,
    marginVertical: 10,
    shadowColor: 'rgba(0, 0, 0, 0.12)',
    shadowOffset: {
      height: 8,
      width: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 15,
  },
  disabled: {
    backgroundColor: '#b5b5b5',
  },
  icon: {
    height: 26,
    width: 26,
  },
  separator: {
    justifyContent: 'center',
    borderRightColor: 'rgba(255, 255, 255, 0.5)',
    borderRightWidth: 1,
    height: '70%',
    paddingHorizontal: 15,
  },
  text: {
    flex: 1,
    fontFamily: 'PalanquinDark_semibold',
    fontSize: Platform.OS === 'ios' ? 15 : 18,
    lineHeight: 60,
  },
});

const SocialLoginButton = ({ color, disabled, icon, style, text, theme, ...rest }) => {
  const buttonStyles = [
    styles.button,
    color ? { backgroundColor: color } : null,
    disabled ? styles.disabled : null,
    theme.button,
  ];

  const iconStyles = [
    styles.icon,
    theme.icon,
  ];

  const textStyles = [
    styles.text,
    theme.text,
  ];

  return (
    <Button
      disabled={!!disabled}
      style={buttonStyles}
      {...rest}
    >
      {icon != null && icon !== '' ?
        <View style={styles.separator} >
          <Image
            source={icon}
            style={iconStyles}
          />
        </View>
        :
        null
      }
      <Text
        style={textStyles}
        uppercase={false}
      >
        {text}
      </Text>
    </Button>
  );
};

SocialLoginButton.propTypes = {
  icon: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.string,
  ]).isRequired,
  text: PropTypes.string.isRequired,
  theme: PropTypes.shape({}),
};

SocialLoginButton.defaultProps = {
  theme: {},
};

export default SocialLoginButton;
