import React from 'React';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { CardItem, Text } from 'native-base';

const styles = StyleSheet.create({
  cardItem: {
    justifyContent: 'space-between',
  },
  large: {
    color: '#f92c4f',
    fontSize: 32,
    lineHeight: 36,
  },
  title: {
    color: '#3e3e3e',
    flexShrink: 1,
    fontWeight: '500',
  },
});

const TicketCardHeader = ({ children, large, title }) => (
  <CardItem header style={styles.cardItem}>
    <Text style={[styles.title, large ? styles.large : null]}>{title}</Text>
    {children}
  </CardItem>
);

TicketCardHeader.propTypes = {
  large: PropTypes.bool,
  title: PropTypes.string.isRequired,
};

TicketCardHeader.defaultProps = {
  large: false,
};

export default TicketCardHeader;
