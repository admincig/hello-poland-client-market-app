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

const TickatCardDate = ({ date }) => (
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

TickatCardDate.propTypes = {
  date: PropTypes.string,
};

TickatCardDate.defaultProps = {
  date: '',
};

export default TickatCardDate;
