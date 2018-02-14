import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, View } from 'react-native';
import { CardItem, Text } from 'native-base';
import CartTicket from '../../../shared/assets/images/ticket-cart.png';
import { priceToString } from '../../../shared/utils/price';

const styles = StyleSheet.create({
  card: {
    alignItems: 'flex-start',
    paddingTop: 6,
    paddingBottom: 6,
  },
  image: {
    height: 28,
    marginRight: 15,
    marginLeft: 3,
    width: 23,
  },
  list: {
    flex: 1,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  text: {
    color: '#686868',
    paddingVertical: 5,
  },
  quantity: {
    fontWeight: '500',
  },
});

const TicketCardEntries = ({ entries }) => (
  <CardItem style={styles.card}>
    <Image source={CartTicket} style={styles.image} />
    <View style={styles.list}>
      {
        entries.map((entry, index) => (
          <View key={index} style={styles.row}>
            <Text style={styles.text}>{entry.name}</Text>
            <View style={styles.row}>
              {entry.price != null ?
                <Text style={styles.text}>
                  {`${priceToString(entry.price)} zł`}
                </Text>
                :
                null
              }
              <Text style={styles.text}> x </Text>
              <Text style={[styles.text, styles.quantity]}>{entry.quantity}</Text>
            </View>
          </View>
        ))
      }
    </View>
  </CardItem>
);

TicketCardEntries.propTypes = {
  entries: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
};

export default TicketCardEntries;
