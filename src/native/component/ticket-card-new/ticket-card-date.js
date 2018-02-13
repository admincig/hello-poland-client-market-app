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

const TicketCardDate = ({ date }) => (
  <CardItem>
    <Icon
      color='#3e3e3e'
      name='calendar'
      size={32}
      style={styles.icon}
    />
    <Text style={styles.text}>{date}</Text>
  </CardItem>
);

TicketCardDate.propTypes = {
  date: PropTypes.string,
};

TicketCardDate.defaultProps = {
  date: '',
};

export default TicketCardDate;
