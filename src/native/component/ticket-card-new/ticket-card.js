import React, { Component } from 'react';
import { StyleSheet } from 'react-native';
import { Card } from 'native-base';

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    overflow: 'hidden',
  },
});

const TicketCard = ({ children, style, ...rest }) => (
  <Card style={[styles.card, style]} {...rest}>
    {children}
  </Card>
);

export default TicketCard;
