import React, { Component } from 'react';
import PropTypes from "prop-types";
import { Button, Text } from 'native-base';
import { logInWithReadPermissionsAsync } from "../../../../services/facebook";

class LoginFacebook extends Component {
  handleButtonPress = async () => {
    const {
      config: { appId, options },
      onPress,
    } = this.props;

    debugger;
    const result = await logInWithReadPermissionsAsync(`${appId}`, options);

    onPress(result);
  };

  render() {
    return (
      <Button onPress={() => this.handleButtonPress()}>
        <Text>Facebook</Text>
      </Button>
    );
  }
}

LoginFacebook.propTypes = {
  config: PropTypes.shape({}).isRequired,
  onPress: PropTypes.func,
};

LoginFacebook.defaultProps = {
  onPress: () => {},
};

export default LoginFacebook;
