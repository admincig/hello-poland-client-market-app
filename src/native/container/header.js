import React, { Component } from 'react';
// import PropTypes from 'prop-types';
import { Header, Right } from 'native-base';
import { Platform, StyleSheet }from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

const isAndroid = Platform.OS === 'android';

const variables = {
  padding: 12,
  primaryColor: '#f92c4f',
  borderRadius: 8,
  palanquinDark: 'PalanquinDark_semibold',
  secondaryColor: '#f50e67',
  tertiaryColor: 'rgba(255, 255, 255, 0.2)',
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: variables.primaryColor,
    height: isAndroid ? 66 : 56,
  },
  element: {
    marginTop: isAndroid ? 22 : 0
  },
  icon: {
    marginLeft: 12,
    shadowOpacity: 0,
  },
});

class LayoutHeader extends Component {
  render() {
    return (
      <Header
        noShadow
        hasSegment
        style={styles.container}
      >
        <Right style={styles.element}>
          <Icon
            color='#fff'
            name='filter'
            size={20}
            style={styles.icon}
          />
          <Icon
            color='#fff'
            name='shopping-cart'
            size={20}
            style={styles.icon}
          />
        </Right>
      </Header>
    );
  }
}

// LayoutHeader.propTypes = {
//   sights: PropTypes.arrayOf(PropTypes.object).isRequired,
//   fetchList: PropTypes.func.isRequired,
// };

export default LayoutHeader;
