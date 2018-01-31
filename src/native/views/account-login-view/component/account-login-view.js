import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import { Button, Content, Text } from 'native-base';
import LoginGoogle from './button-google/button-google';
import LoginFacebook from './button-facebook/button-facebook';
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
    console.log('--5-->');

    console.log('handleLoginPress',credentials);
    if (credentials.type === 'success') {
      console.log('--6-->');
      login(credentials);
    }

    this.setState({
      credentials,
    });
  };

  setHeaderTitle = (title, props) => {
    const { setTitle } = props;

    setTitle(title);
  };

  render() {
    const {
      facebookConfig: { auth: facebookAuthConfig },
      isAuthenticated,
    } = this.props;

    return (
      <Content>
        <Text>{`Wylogowany: ${!isAuthenticated}`}</Text>
        <View>
          <LoginFacebook
            config={facebookAuthConfig}
            onPress={(credentials) => this.handleLoginPress(credentials)}
          />
          <LoginGoogle onPress={(credentials) => this.handleLoginPress(credentials)} />
        </View>
        <Text>{JSON.stringify(this.state.credentials, null, 2)}</Text>
      </Content>
    );
  }
}

AccountView.propTypes = {
  facebookConfig: PropTypes.shape({}).isRequired,
  googleConfig: PropTypes.shape({}).isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  login: PropTypes.func.isRequired,
  setTitle: PropTypes.func.isRequired,
};

export default AccountView;
