import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Button, Content, Text } from 'native-base';
import UserInfo from '../../../component/user-info'
import i18n from '../i18n/pl';

const styles = StyleSheet.create({
  button: {
    color: '#6d6d6d',
    fontFamily: 'OpenSans'
  },
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  menu: {
    margin: 32,
  },
});

class AccountView extends Component {
  componentWillMount() {
    const { isAuthenticated, loginViewConfig } = this.props;

    this.setHeaderTitle(i18n.title, this.props);

    if (!isAuthenticated) {
      this.redirectToLoginView(loginViewConfig)
    }
  }

  handleLogoutPress = () => {
    const { logout } = this.props;

    logout();
  };

  redirectToLoginView = (viewConfig) => {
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
        <UserInfo
          label='Janusz Przybylski'
          image='https://cdn.pixabay.com/photo/2016/03/31/19/56/avatar-1295395_960_720.png'
        />
        <View style={styles.menu} >
          <Button
            onPress={() => this.handleLogoutPress()}
            transparent
          >
            <Text style={styles.button} >{i18n.buttons.logout}</Text>
          </Button>
        </View>
      </Content>
    );
  }
}

AccountView.propTypes = {
  isAuthenticated: PropTypes.bool.isRequired,
  loginViewConfig: PropTypes.shape({}).isRequired,
  logout: PropTypes.func.isRequired,
  setTitle: PropTypes.func.isRequired,
};

export default AccountView;
