import React, { Component } from 'react';
import { AndroidBackButton, NativeRouter as Router } from 'react-router-native';
import { Root as NativeBaseRoot } from 'native-base';
import { Font, AppLoading } from 'expo';
import StoreProvider from '../shared/containers/store-provider';
import App from './app';

class Main extends Component {
  constructor() {
    super();

    this.state = {
      isReady: false,
    };
  }

  componentWillMount() {
    this.loadFonts();
  }

  loadFonts = async () => {
    await Font.loadAsync({
      'Ionicons': require('@expo/vector-icons/fonts/Ionicons.ttf'),
      'Roboto': require('native-base/Fonts/Roboto.ttf'),
      'Roboto_medium': require('native-base/Fonts/Roboto_medium.ttf'),
      'OpenSans': require('../shared/assets/fonts/OpenSans-Regular.ttf'),
      'PalanquinDark_semibold': require('../shared/assets/fonts/PalanquinDark-SemiBold.ttf'),
    });

    this.setState({
      isReady: true,
    });
  };

  render() {
    if (!this.state.isReady) {
      return <AppLoading />
    }

    return (
      <Router>
        <AndroidBackButton>
          <StoreProvider>
            <NativeBaseRoot>
              <App />
            </NativeBaseRoot>
          </StoreProvider>
        </AndroidBackButton>
      </Router>
    )
  }
}

export default Main;
