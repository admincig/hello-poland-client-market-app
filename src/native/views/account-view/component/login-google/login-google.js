import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Button, Text } from 'native-base';
import { signInWithGoogleAsync } from '../../../../services/google';

class LoginGoogle extends Component {
  handleButtonPress = async () => {
    const { onPress } = this.props;

    const result = await signInWithGoogleAsync(this.props.config);

    onPress(result);
  };

  render() {
    return (
      <Button onPress={() => this.handleButtonPress()}>
        <Text>Google+</Text>
      </Button>
    );
  }
}

LoginGoogle.propTypes = {
  config: PropTypes.shape({}).isRequired,
  onPress: PropTypes.func,
};

LoginGoogle.defaultProps = {
  onPress: () => {},
};

export default LoginGoogle;
