import React, { Component } from 'react';
import { NativeRouter as Router } from 'react-router-native';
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
      'Roboto': require('native-base/Fonts/Roboto.ttf'),
      'Roboto_medium': require('native-base/Fonts/Roboto_medium.ttf'),
      'Ionicons': require('@expo/vector-icons/fonts/Ionicons.ttf'),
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
        <StoreProvider>
          <App />
        </StoreProvider>
      </Router>
    )
  }
}

export default Main;
