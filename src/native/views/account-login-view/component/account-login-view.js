import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Button, Content, Text } from 'native-base';
import UserInfo from '../../../component/user-info'
import LoginGoogle from './button-google/button-google';
import LoginFacebook from './button-facebook/button-facebook';
import i18n from '../i18n/pl';

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  pleaseLogin: {
    color: '#757575',
    fontFamily: 'OpenSans',
    fontSize: 15,
    lineHeight: 25,
    textAlign: 'center',
  },
  userInfo: {
    paddingLeft: 15,
  },
});

class AccountView extends Component {
  componentWillReceiveProps({ isAuthenticated, viewConfig }) {
    if (isAuthenticated) {
      this.redirectToAccountView(viewConfig)
    }
  }

  componentWillMount() {
    this.setHeaderTitle(i18n.title, this.props);
  }

  handleLoginPress = async (credentials) => {
    const { login } = this.props;

    if (credentials.type === 'success') {
      login(credentials);
    }
  };

  redirectToAccountView = (viewConfig) => {
    const { history } = this.props;

    history.replace(viewConfig.path);
  };

  setHeaderTitle = (title, props) => {
    const { setTitle } = props;

    setTitle(title);
  };

  render() {
    return (
      <Content contentContainerStyle={styles.content} >
        <View>
          <UserInfo
            label={i18n.userNotLogged}
            icon='user-plus'
            style={styles.userInfo}
          />
          <Text style={styles.pleaseLogin} >{i18n.pleaseLogin}</Text>
        </View>
        <View>
          <LoginFacebook onPress={(credentials) => this.handleLoginPress(credentials)} />
          <LoginGoogle onPress={(credentials) => this.handleLoginPress(credentials)} />
        </View>
      </Content>
    );
  }
}

AccountView.propTypes = {
  isAuthenticated: PropTypes.bool.isRequired,
  login: PropTypes.func.isRequired,
  setTitle: PropTypes.func.isRequired,
};

export default AccountView;
