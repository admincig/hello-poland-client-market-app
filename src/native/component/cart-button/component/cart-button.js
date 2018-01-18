import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-native';
import { Platform, StyleSheet, TouchableOpacity } from "react-native";
import { Badge, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#f92c4f',
    height: 14,
    paddingRight: 0,
    paddingLeft: 0,
    width: 14,
    position: 'absolute',
    top: 0,
    right: 0.
  },
  text: {
    backgroundColor: 'transparent',
    fontSize: 10,
    lineHeight: 10,
    paddingTop: Platform.OS === 'android' ? 1 : 0,
  },
  quantity: {
    paddingTop: Platform.OS === 'android' ? 3 : 2,
  },
});

class CartButton extends Component {
  getCartLink = (viewConfig, quantity) => quantity > 0 ? viewConfig.path : '#';

  getNormalizedQuantityStyle = (quantity) => quantity > 9 ? styles.quantity : null;

  getNormalizedQuantityText = (quantity) => quantity > 9 ? '*' : quantity;

  render() {
    const { quantity, viewConfig, ...rest } = this.props;
    const path = this.getCartLink(viewConfig, quantity);

    console.log('quantity',quantity);
    return (
      <Link
        component={TouchableOpacity}
        to={path}
      >
        <Icon
          name='shopping-cart'
          {...rest}
        />
        {quantity ?
          <Badge
            primary
            style={styles.badge}
          >
            <Text
              style={[
                styles.text,
                this.getNormalizedQuantityStyle(quantity),
              ]}
            >
              {this.getNormalizedQuantityText(quantity)}
            </Text>
          </Badge>
          :
          null
        }
      </Link>
    );
  }
}

CartButton.propTypes = {
  quantity: PropTypes.number,
  viewConfig: PropTypes.shape({}).isRequired,
};

CartButton.defaultProps = {
  quantity: 0,
};

export default CartButton;
