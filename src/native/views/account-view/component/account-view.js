import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Button, Content, Text } from 'native-base';
import UserInfo from '../../../component/user-info'
import Loader from '../../../component/loader/loader';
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
  componentDidMount() {
    const { fetchProfile, isAuthenticated, loginViewConfig } = this.props;

    this.setHeaderTitle(i18n.title, this.props);

    if (!isAuthenticated) {
      this.redirectToLoginView(loginViewConfig);
    } else {
      fetchProfile();
    }
  }

  componentDidUpdate({ isAuthenticated: prevIsAuthenticated }) {
    const { isAuthenticated, loginViewConfig } = this.props;

    if (!isAuthenticated && isAuthenticated !== prevIsAuthenticated) {
      this.redirectToLoginView(loginViewConfig);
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
    const { user } = this.props;

    if (!user || !Object.keys(user).length) {
      return <Loader />
    }

    const { name, picture } = user;

    return (
      <Content contentContainerStyle={styles.content} >
        <UserInfo
          label={name}
          image={picture || ''}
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
  fetchProfile: PropTypes.func.isRequired,
  loginViewConfig: PropTypes.shape({}).isRequired,
  logout: PropTypes.func.isRequired,
  setTitle: PropTypes.func.isRequired,
};

export default AccountView;
