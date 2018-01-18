import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Container, Content, Text } from 'native-base';
import TicketCard from './ticket-card';
import i18n from '../i18n/pl';

const variables = {
  backgroundColor: '#fcfcfc',
  padding: 12,
  primaryColor: '#f92c4f',
  secondaryColor: '#fff',
  secondaryFont: 'PalanquinDark_semibold',
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fcfcfc',
  },
  content: {
    paddingTop: 1.5 * variables.padding,
    paddingHorizontal: variables.padding,
  },
});

class CartView extends Component {
  componentDidMount() {
    this.setHeaderTitle(i18n.title);
  }

  componentWillUnmount() {
    this.setHeaderTitle('');
  }

  setHeaderTitle = (title) => {
    const { setTitle } = this.props;

    setTitle(title);
  };

  render() {
    const { tickets } = this.props;

    console.log('tickets',tickets);
    return (
      <Container style={styles.container}>
        <Content contentContainerStyle={styles.content}>
          {
            tickets.map((ticket, index) => (
              <TicketCard
                key={index}
                ticket={ticket}
              />
            ))
          }
        </Content>
      </Container>
    );
  }
}

CartView.propTypes = {
  setTitle: PropTypes.func.isRequired,
  tickets: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

export default CartView;
