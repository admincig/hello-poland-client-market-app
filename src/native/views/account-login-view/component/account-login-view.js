import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Button, Content, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import LoginGoogle from './button-google/button-google';
import LoginFacebook from './button-facebook/button-facebook';
import i18n from '../i18n/pl';

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: 55,
    elevation: 20,
    height: 110,
    justifyContent: 'center',
    marginVertical: 30,
    paddingLeft: 15,
    shadowColor: 'rgba(0, 0, 0, 0.2)',
    shadowOffset: {
      height: 9,
      width: 0,
    },
    shadowOpacity: 1,
    shadowRadius: 17,
    width: 110,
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
  userNotLogged: {
    color: "#3e3e3e",
    fontFamily: 'PalanquinDark_semibold',
    fontSize: 18,
    lineHeight: 22,
    textAlign: 'center',
  },
});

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
      logout
    } = this.props;

    console.log(JSON.stringify(this.state.credentials, null, 2));
    return (
      <Content contentContainerStyle={styles.content} >
        <View>
          <View style={styles.avatar}>
            <Icon
              color='#3e3e3e'
              name='user-plus'
              size={58}
            />
          </View>
          <Text style={styles.userNotLogged} >{i18n.userNotLogged}</Text>
          <Text style={styles.pleaseLogin} >{i18n.pleaseLogin}</Text>
        </View>
        <View>
          <LoginFacebook onPress={(credentials) => this.handleLoginPress(credentials)} />
          <LoginGoogle onPress={(credentials) => this.handleLoginPress(credentials)} />
          {/*<Button onPress={() => logout()}>*/}
            {/*<Text>Wyloguj</Text>*/}
          {/*</Button>*/}
        </View>
      </Content>
    );
  }
}

AccountView.propTypes = {
  isAuthenticated: PropTypes.bool.isRequired,
  login: PropTypes.func.isRequired,
  logout: PropTypes.func.isRequired,
  setTitle: PropTypes.func.isRequired,
};

export default AccountView;
