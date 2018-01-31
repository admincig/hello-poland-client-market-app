import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { selectors as configSelectors } from '../../../../../shared/redux/config';
import { signInWithGoogleAsync } from '../../../../services/google';
import SocialLoginButton from '../../../../component/social-login-button';
import Icon from './assets/icon-2x.png';
import i18n from './i18n/pl';

class LoginGoogle extends Component {
  handleButtonPress = async () => {
    const {
      config: { auth: authConfig },
      onPress,
    } = this.props;

    console.log('--1-->');
    console.log('handleButtonPress',authConfig);
    const response = await signInWithGoogleAsync(authConfig);

    console.log('--4-->');
    onPress(response);
  };

  render() {
    return (
      <SocialLoginButton
        color='#f92c4f'
        icon={Icon}
        onPress={() => this.handleButtonPress()}
        text={i18n.label}
      />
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

const mapStateToProps = state => ({
  config: configSelectors.getAppConfig(state).google,
});

export default connect(mapStateToProps)(LoginGoogle);
