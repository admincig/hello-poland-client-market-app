import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import { Button, Content, Text } from 'native-base';
import i18n from '../i18n/pl';

class AccountView extends Component {
  componentWillMount() {
    const { isAuthenticated, loginViewConfig } = this.props;

    this.setHeaderTitle(i18n.title, this.props);

    if (!isAuthenticated) {
      return this.redirectToLoginView(loginViewConfig)
    }
  }

  handleLogoutPress = () => {
    const { logout } = this.props;

    logout();

    this.setState({
      credentials: {},
    });
  };

  redirectToLoginView = (viewConfig) => {
    const { history } = this.props;

    history.replace(viewConfig.path);

    return null;
  };

  setHeaderTitle = (title, props) => {
    const { setTitle } = props;

    setTitle(title);
  };

  render() {
    const {
      isAuthenticated,
    } = this.props;

    return (
      <Content>
        <Text>{`Zalogowany: ${isAuthenticated}`}</Text>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Button onPress={() => this.handleLogoutPress()}>
            <Text>Wyloguj</Text>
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
