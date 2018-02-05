import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Linking, StyleSheet, View } from 'react-native';
import { Body, Button, CheckBox, Content, Text } from 'native-base';
import UserInfo from '../../../component/user-info'
import Hyperlink from '../../../component/hyperlink';
import LoginGoogle from './button-google/button-google';
import LoginFacebook from './button-facebook/button-facebook';
import i18n from '../i18n/pl';

const styles = StyleSheet.create({
  consent: {
    padding: 15,
  },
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

class AccountLoginView extends Component {
  state = {
    isTOSAccepted: false,
  };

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

  handleCheckboxPress = (vo) => {
    const key = Object.keys(vo)[0];

    this.setState({
      [key]: !vo[key],
    });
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
    const { isTOSAccepted } = this.state;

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
          <LoginFacebook
            disabled={!isTOSAccepted}
            onPress={(credentials) => this.handleLoginPress(credentials)}
          />
          <LoginGoogle
            disabled={!isTOSAccepted}
            onPress={(credentials) => this.handleLoginPress(credentials)}
          />
          <Button
            onPress={() => this.handleCheckboxPress({ isTOSAccepted })}
            style={styles.consent}
            transparent
          >
            <CheckBox
              checked={isTOSAccepted}
              color='#f92c4f'
            />
            <Body>
              <Text>
                Akceptuję
                <Hyperlink url='http://hello-poland.com.pl/regulamin/'> regulamin </Hyperlink>
                HelloPoland
              </Text>
            </Body>
          </Button>
        </View>
      </Content>
    );
  }
}

AccountLoginView.propTypes = {
  isAuthenticated: PropTypes.bool.isRequired,
  login: PropTypes.func.isRequired,
  setTitle: PropTypes.func.isRequired,
};

export default AccountLoginView;
