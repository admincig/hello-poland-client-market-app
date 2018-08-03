import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, Text, View } from 'react-native';

const styles = StyleSheet.create({
  row: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ticketName: {
    flex: 1,
  },
  ticketPrice: {
    fontWeight: '600',
  },
});

const ViewSectionTicket = ({ ticketDefinition: { name, price } }) => (
  <View style={styles.row}>
    <Text style={styles.ticketName}>{name}</Text>
    <Text style={styles.ticketPrice}>{(price / 100).toFixed(2)} zł</Text>
  </View>
);

ViewSectionTicket.propTypes = {
  ticketDefinition: PropTypes.shape({
    availableTicketsNumber: PropTypes.number,
    id: PropTypes.number,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  }).isRequired,
};

export default ViewSectionTicket;
