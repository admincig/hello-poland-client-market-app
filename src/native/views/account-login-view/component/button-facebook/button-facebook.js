import React, { Component } from 'react';
import PropTypes from "prop-types";
import { logInWithReadPermissionsAsync } from "../../../../services/facebook";
import SocialLoginButton from '../../../../component/social-login-button';
import Icon from './assets/icon-2x.png';

class LoginFacebook extends Component {
  handleButtonPress = async () => {
    const {
      config: { appId, options },
      onPress,
    } = this.props;

    const result = await logInWithReadPermissionsAsync(`${appId}`, options);

    onPress(result);
  };

  render() {
    return (
      <SocialLoginButton
        color='#4468b0'
        icon={Icon}
        onPress={() => this.handleButtonPress()}
        text='Zaloguj się przez Facebook'
      />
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
