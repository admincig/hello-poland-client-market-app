import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { CardItem, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';

const styles = StyleSheet.create({
  icon: {
    marginRight: 10,
  },
  text: {
    color: '#686868',
  },
});

const TicketCardBuyer = ({ name }) => (
  <CardItem>
    <Icon
      color='#3e3e3e'
      name='user'
      size={32}
      style={styles.icon}
    />
    <Text style={styles.text}>{name}</Text>
  </CardItem>
);

TicketCardBuyer.propTypes = {
  name: PropTypes.string,
};

TicketCardBuyer.defaultProps = {
  name: '',
};

export default TicketCardBuyer;
