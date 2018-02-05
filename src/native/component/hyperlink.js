import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Linking, StyleSheet } from 'react-native';
import { Text } from 'native-base';

const styles = StyleSheet.create({
  text: {
    color: '#0000ff',
  },
});

class Hyperlink extends Component {
  handlePress = (url) => Linking.openURL(url);

  render() {
    const { children, url } = this.props;

    return (
      <Text
        onPress={() => this.handlePress(url)}
        style={styles.text}
      >
        {children}
      </Text>
    );
  }
}

Hyperlink.propTypes = {
  url: PropTypes.string.isRequired,
};

export default Hyperlink;
