import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Body, Header, Left, Right, Title } from 'native-base';
import { Platform, StyleSheet }from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import BackButton from '../../back-button/back-button';
import CartButton from '../../../component/cart-button/cart-button';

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
    backgroundColor: '#fff',
    borderBottomColor: '#fff',
    height: isAndroid ? 76 : 56,
    paddingTop: isAndroid ? 26 : 0,
  },
  element: {
  },
  icon: {
    marginLeft: 12,
    shadowOpacity: 0,
  },
  title: {
    color: '#000',
  },
});

class LayoutHeader extends Component {
  render() {
    const { backButton, shadow, title } = this.props;

    return (
      <Header
        noShadow={!shadow}
        style={styles.container}
      >
        <Left>
          {backButton ?
            <BackButton />
            :
            null
          }
        </Left>
        <Body>
          <Title style={styles.title}>{title}</Title>
        </Body>
        <Right style={styles.element}>
          <Icon
            color='#000'
            name='filter'
            size={20}
            style={styles.icon}
          />
          <CartButton
            color='#000'
            size={20}
            style={styles.icon}
          />
        </Right>
      </Header>
    );
  }
}

LayoutHeader.propTypes = {
  backButton: PropTypes.bool,
  shadow: PropTypes.bool,
  title: PropTypes.string,
};

LayoutHeader.defaultProps = {
  backButton: true,
  shadow: true,
  title: '',
};

export default LayoutHeader;
