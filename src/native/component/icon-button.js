import React from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

const IconButton = ({
  iconComponent: IconComponent,
  onPress,
  touchableComponent: TouchableComponent,
  ...rest
}) => {
  const { style } = rest;

  return (
    <TouchableComponent
      onPress={onPress}
    >
      <IconComponent
        {...rest}
        style={[
          {
            paddingHorizontal: 4,
            paddingVertical: 4,
          },
          style
        ]}
      />
    </TouchableComponent>
  );
};

IconButton.propTypes = {
  iconComponent: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.func,
  ]),
  onPress: PropTypes.func,
  touchableComponent: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.func,
  ]),
};

IconButton.defaultProps = {
  iconComponent: Icon,
  onPress: () => {},
  touchableComponent: TouchableOpacity,
};

export default IconButton;
