import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Container, Content, Text } from 'native-base';

class CartView extends Component {
  componentDidMount() {

  }

  componentWillUnmount() {

  }

  render() {
    return (
      <Container>
        <Content>
          <Text>Cart View</Text>
        </Content>
      </Container>
    );
  }
}

CartView.propTypes = {
  cart: PropTypes.shape({}).isRequired,
};

export default CartView;
