import React from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

const IconButton = ({
  disabled,
  iconComponent: IconComponent,
  onPress,
  touchableComponent: TouchableComponent,
  ...rest
}) => {
  const { style } = rest;

  return (
    <TouchableComponent onPress={disabled ? null : onPress}>
      <IconComponent
        {...rest}
        style={[
          { paddingHorizontal: 4, paddingVertical: 4 },
          style,
          disabled && { color: '#b5b5b5' }
        ]}
      />
    </TouchableComponent>
  );
};

IconButton.propTypes = {
  disabled: PropTypes.bool,
  iconComponent: PropTypes.oneOfType([
    PropTypes.func,
    PropTypes.number,
    PropTypes.shape({}),
  ]),
  onPress: PropTypes.func,
  touchableComponent: PropTypes.oneOfType([
    PropTypes.func,
    PropTypes.number,
    PropTypes.shape({}),
  ]),
};

IconButton.defaultProps = {
  disabled: false,
  iconComponent: Icon,
  onPress: () => {},
  touchableComponent: TouchableOpacity,
};

export default IconButton;
