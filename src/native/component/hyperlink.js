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
    const { children, component, url, ...props } = this.props;
    const ElementComponent = component || Text;

    return (
      <ElementComponent
        onPress={() => this.handlePress(url)}
        style={!component ? styles.text : null}
        {...props}
      >
        {children}
      </ElementComponent>
    );
  }
}

Hyperlink.propTypes = {
  url: PropTypes.string.isRequired,
  component: PropTypes.oneOfType([
    PropTypes.func,
    PropTypes.node,
  ]),
};

Hyperlink.defaultProps = {
  component: null,
};

export default Hyperlink;
