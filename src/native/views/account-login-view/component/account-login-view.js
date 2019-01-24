import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Content, Text } from 'native-base';
import Agreement from '../../../component/agreement';
import Hyperlink from '../../../component/hyperlink';
import UserInfo from '../../../component/user-info'
import LoginGoogle from './button-google/button-google';
import LoginFacebook from './button-facebook/button-facebook';
import i18n from '../i18n/pl';

const styles = StyleSheet.create({
  agreement: {
    lineHeight: 18,
  },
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
    isTOSAccepted: true,
  };

  componentDidUpdate() {
    const { isAuthenticated, location, profile, viewConfig } = this.props;
    const { search } = location;
    const params = search.length && search.substring(1).split('&');

    if (isAuthenticated) {
      if (params && params[0].indexOf('redirect') !== -1) {
        if (Object.getOwnPropertyNames(profile).length) {
          const path = params[0].substring(params[0].indexOf('=') + 1);
          this.redirectToView(path, params.slice(1));
        }
      } else {
        this.redirectToAccountView(viewConfig)
      }
    }
  }

  componentDidMount() {
    this.setHeaderTitle(i18n.title, this.props);
  }

  handleLoginPress = async (data) => {
    const { login } = this.props;

    if (data.type === 'success') {
      login({ data });
    }
  };

  handleCheckboxPress = (vo) => {
    const key = Object.keys(vo)[0];

    this.setState({ [key]: vo[key] });
  };

  redirectToAccountView = (viewConfig) => {
    const { history } = this.props;

    history.replace(viewConfig.path);
  };

  redirectToView = (path, params) => {
    const { history } = this.props;
    let search = '';

    if (Object.keys(params).length) {
      search = `?${params.join('&')}`;
    }

    if (path) {
      history.push(`${path}${search}`);
    }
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
          <View style={styles.consent} >
            <Agreement
              checked={isTOSAccepted}
              onPress={(event, isTOSAccepted) => this.handleCheckboxPress({ isTOSAccepted })}
            >
              <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
                <Text style={styles.agreement}>
                  Akceptuję
                </Text>
                <Text style={styles.agreement}>
                  <Hyperlink url='https://hello-poland.pl/about/terms-of-use'> Regulamin </Hyperlink>
                </Text>
                <Text style={styles.agreement}>
                  oraz
                </Text>
                <Text style={styles.agreement}>
                  <Hyperlink url="https://hello-poland.pl/about/privacy-policy"> Politykę </Hyperlink>
                </Text>
                <Text style={styles.agreement}>
                  <Hyperlink url="https://hello-poland.pl/about/privacy-policy">Prywatności </Hyperlink>
                </Text>
                <Text style={styles.agreement}>
                  platformy&nbsp;
                </Text>
                <Text style={styles.agreement}>
                  Hello!&nbsp;
                </Text>
                <Text style={styles.agreement}>
                  Poland
                </Text>
              </View>
              {/*<Text style={styles.agreement}>*/}
                {/*Akceptuję <Hyperlink url='https://hello-poland.pl/about/terms-of-use'> Regulamin </Hyperlink> oraz <Hyperlink url="https://hello-poland.pl/about/privacy-policy"> Politykę Prywatności </Hyperlink> platformy Hello! Poland.*/}
              {/*</Text>*/}
            </Agreement>
          </View>
        </View>
      </Content>
    );
  }
}

AccountLoginView.propTypes = {
  isAuthenticated: PropTypes.bool.isRequired,
  login: PropTypes.func.isRequired,
  setTitle: PropTypes.func.isRequired,
  profile: PropTypes.shape({}),
};

export default AccountLoginView;
