import React from 'react';
import PropTypes from 'prop-types';
import { Image, Platform, StyleSheet } from 'react-native';
import { Button, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';

const isAndroid = Platform.OS === 'android';

const variables = {
  activeColor: '#f92c4f',
  inactiveColor: '#000',
};

const styles = StyleSheet.create({
  button: {
    paddingRight: 0,
    paddingLeft: 0,
    flex: 1,
  },
  text: {
    color: '#000',
    fontSize: isAndroid ? 8 : 11,
    paddingLeft: 0,
    paddingRight: 0,
  },
});

const NavButton = ({ icon, label, src, ...props }) => {
  const { active, onPress } = props || {}; // undefined

  return (
    <Button
      active={active}
      onPress={onPress}
      vertical
      style={styles.button}
    >
      {icon.length ?
        <Icon
          color={active ? variables.activeColor : variables.inactiveColor}
          name={icon}
          size={24}
        />
        :
        <Image
          source={src}
          style={{height: 24, width: 24}}
        />
      }
      {label.length ?
        <Text style={styles.text}>
          {label}
        </Text>
        :
        null
      }
    </Button>
  )
};

NavButton.propTypes = {
  icon: PropTypes.string,
  label: PropTypes.string,
  src: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.string,
  ]),
};

NavButton.defaultProps = {
  icon: '',
  label: '',
  src: '',
};

export default NavButton;
