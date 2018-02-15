import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { CardItem, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';

const styles = StyleSheet.create({
  cardItem: {
    paddingTop: 6,
    paddingBottom: 6,
  },
  icon: {
    marginRight: 10,
  },
  text: {
    color: '#686868',
  },
});

const TicketCardItem = ({ iconName, text, ...rest }) => (
  <CardItem style={styles.cardItem} {...rest}>
    <Icon
      color='#3e3e3e'
      name={iconName}
      size={28}
      style={styles.icon}
    />
    <Text style={styles.text}>{text}</Text>
  </CardItem>
);

TicketCardItem.propTypes = {
  iconName: PropTypes.string.isRequired,
  text: PropTypes.string,
};

TicketCardItem.defaultProps = {
  text: '',
};

export default TicketCardItem;
