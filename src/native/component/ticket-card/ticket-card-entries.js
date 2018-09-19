import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, View } from 'react-native';
import { CardItem, Text } from 'native-base';
import CartTicket from '../../../shared/assets/images/ticket-cart.png';
import { priceToString } from '../../../shared/utils/price';

const styles = StyleSheet.create({
  card: {
    alignItems: 'flex-start',
  },
  image: {
    height: 30,
    marginRight: 15,
    marginLeft: 3,
    width: 25,
  },
  list: {
    flex: 1,
  },
  padded: {
    paddingTop: 5,
    paddingBottom: 5,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  text: {
    color: '#686868',
  },
  quantity: {
    fontWeight: '500',
  },
});

const TickatCardEntries = ({ entries }) => (
  <CardItem style={styles.card}>
    <Image
      source={CartTicket}
      style={styles.image}
    />
    <View style={styles.list} >
      {
        entries.map((entry, index) => (
          <View
            key={index}
            style={styles.row}
          >
            <Text
              style={[
                styles.text,
                styles.padded,
              ]}
            >
              {entry.name}
            </Text>
            <View style={styles.row} >
              {entry.price != null ?
                <Text
                  style={[
                    styles.text,
                    styles.padded,
                  ]}
                >
                  {`${priceToString(entry.price)} zł`}
                </Text>
                :
                null
              }
              <Text style={styles.text}> x </Text>
              <Text
                style={[
                  styles.text,
                  styles.padded,
                  styles.quantity,
                ]}
              >
                {entry.quantity}
              </Text>
            </View>
          </View>
        ))
      }
    </View>
  </CardItem>
);

TickatCardEntries.propTypes = {
  entries: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number,
    date: PropTypes.string,
    name: PropTypes.string,
    price: PropTypes.number,
    quantity: PropTypes.number,
  })).isRequired,
};

export default TickatCardEntries;
