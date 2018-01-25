import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import { Button, Content, Text } from 'native-base';
import LoginGoogle from './login-google/login-google';
import LoginFacebook from './login-facebook/login-facebook';
import i18n from '../i18n/pl';

class AccountView extends Component {
  state = {
    credentials: {},
  };

  componentWillMount() {
    this.setHeaderTitle(i18n.title, this.props);
  }

  handleLoginPress = (credentials) => {
    const { login } = this.props;

    if (credentials.type === 'success') {
      login({data: credentials});
    }

    this.setState({
      credentials,
    });
  };

  handleLogoutPress = () => {
    const { logout } = this.props;

    logout();

    this.setState({
      credentials: {},
    });
  };

  setHeaderTitle = (title, props) => {
    const { setTitle } = props;

    setTitle(title);
  };

  render() {
    const {
      facebookConfig: { auth: facebookAuthConfig },
      googleConfig: { auth: googleAuthConfig },
      isAuthorized,
    } = this.props;

    return (
      <Content>
        <Text>{`isAuthorized: ${isAuthorized}`}</Text>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <LoginGoogle
            config={googleAuthConfig}
            onPress={(credentials) => this.handleLoginPress(credentials)}
          />
          <LoginFacebook
            config={facebookAuthConfig}
            onPress={(credentials) => this.handleLoginPress(credentials)}
          />
          <Button onPress={() => this.handleLogoutPress()}>
            <Text>Wyloguj</Text>
          </Button>
        </View>
        <Text>{JSON.stringify(this.state.credentials, null, 2)}</Text>
      </Content>
    );
  }
}

AccountView.propTypes = {
  facebookConfig: PropTypes.shape({}).isRequired,
  googleConfig: PropTypes.shape({}).isRequired,
  isAuthorized: PropTypes.bool.isRequired,
  login: PropTypes.func.isRequired,
  setTitle: PropTypes.func.isRequired,
};

export default AccountView;
