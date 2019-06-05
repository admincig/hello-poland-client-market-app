import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { selectors as configSelectors } from '../../../../../shared/redux/config';
import { logInWithReadPermissionsAsync } from "../../../../services/facebook";
import SocialLoginButton from '../../../../component/social-login-button';
import Icon from './assets/icon-2x.png';
import i18n from './i18n/pl';

class LoginFacebook extends Component {
  handleButtonPress = async () => {
    const {
      config: { auth: authConfig },
      onPress,
    } = this.props;
    const { permissions } = authConfig.options;

    const response = await logInWithReadPermissionsAsync(permissions);

    if (__DEV__) {
      console.log('HPL FB Response:', response);
    }

    onPress(response);
  };

  render() {
    const { ...rest } = this.props;

    return (
      <SocialLoginButton
        {...rest}
        color='#4468b0'
        icon={Icon}
        onPress={() => this.handleButtonPress()}
        text={i18n.label}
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

const mapStateToProps = state => ({
  config: configSelectors.getAppConfig(state).public.facebook,
});

export default connect(mapStateToProps)(LoginFacebook);
