import React, { Component } from 'react';
import { compose } from 'redux';
import { connect } from 'react-redux';
import { Constants } from 'expo';
import { Image, StyleSheet, View } from 'react-native';
import { Content, Text } from 'native-base';
import Layout from '../../container/layout';
import { actions as headerActions } from '../../container/header/redux/header';
import AppLogo from '../../assets/logo.png';

const styles = StyleSheet.create({
  contact: {
    marginTop: 24,
    marginBottom: 8,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 28,
    paddingVertical: 16,
  },
  image: {
    alignSelf: 'center',
    height: 200,
    width: 200,
  },
  spacer: {
    marginTop: 8,
  }
});

class AboutView extends Component {
  componentDidMount() {
    const { setTitle } = this.props;

    setTitle('Dane kontaktowe');
  }

  render() {
    const { manifest } = Constants;
    const { android: { versionCode }, version } = manifest;

    return (
      <Content contentContainerStyle={styles.content}>
        <View>
          <Image source={AppLogo} style={styles.image} />
          <Text>Wydawca aplikacji:</Text>
          <Text style={styles.spacer}>Hello Poland Sp. z o.o.</Text>
          <Text style={styles.contact}>Dane kontaktowe:</Text>
          <Text>Hello Poland Sp. z o.o.</Text>
          <Text>ul. Św. Mikołaja 19</Text>
          <Text>50-128 Wrocław</Text>
          <Text style={styles.spacer}>biuro@hello-poland.pl</Text>
          <Text>+48 667 999 906</Text>
          <Text style={styles.spacer}>NIP: 897-184-23-78</Text>
          <Text>REGON: 367836122</Text>
          <Text>KRS: 0000686920</Text>
        </View>
        <View>
          <Text style={styles.spacer}>&copy; {(new Date()).getFullYear()} Wszelkie prawa zastrzeżone.</Text>
          <Text>Wersja: {version} ({versionCode})</Text>
        </View>
      </Content>
    )
  }
}


const mapDispatchToProps = {
  setTitle: headerActions.setTitle,
};

export default compose(
  connect(null, mapDispatchToProps),
  Layout({
    backButton: true,
    footer: true,
  }),
)(AboutView);
