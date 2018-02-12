import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-native';
import { StyleSheet, TouchableOpacity } from "react-native";
import { Badge, Text } from 'native-base';
import IconButton from '../../../component/icon-button';

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#f92c4f',
    height: 14,
    paddingTop: 0,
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
    lineHeight: 14,
  },
});

class CartButton extends Component {
  getCartLink = (viewConfig, quantity) => quantity > 0 ? viewConfig.path : '#';

  getNormalizedQuantity = (quantity) => quantity > 9 ? '*' : quantity;

  handleButtonPress = (path) => {
    const { history } = this.props;

    history.push(path);
  };

  render() {
    const { quantity, viewConfig, ...rest } = this.props;
    const path = this.getCartLink(viewConfig, quantity);

    return (
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => this.handleButtonPress(path)}
      >
        <IconButton
          name='shopping-cart'
          onPress={() => this.handleButtonPress(path)}
          {...rest}
        />
        {quantity ?
          <Badge
            primary
            style={styles.badge}
          >
            <Text style={styles.text} >
              {this.getNormalizedQuantity(quantity)}
            </Text>
          </Badge>
          :
          null
        }
      </TouchableOpacity>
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

export default withRouter(CartButton);
