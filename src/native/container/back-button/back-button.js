import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-native';
import Icon from 'react-native-vector-icons/Feather';

// store reference for comparison
onPressDefault = () => {};

class BackButton extends Component {
  handlePress = () => {
    const { history, onPress } = this.props;

    if (onPress !== onPressDefault) {
      onPress();
    } else {
      history.goBack();
    }
  };

  render() {
    const { color, size } = this.props;

    return (
      <Icon
        color={color}
        onPress={() => this.handlePress()}
        name='arrow-left'
        size={size}
      />
    );
  };
}

BackButton.propTypes = {
  color: PropTypes.string,
  onPress: PropTypes.func,
  size: PropTypes.number,
};

BackButton.defaultProps = {
  color: '#000',
  onPress: onPressDefault,
  size: 22,
};

export default withRouter(BackButton);
