import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet } from 'react-native';
import { Content, Text } from 'native-base';
import OutOfTickets from '../../assets/out-of-tickets.png'
import i18n from '../../i18n/pl';

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center',
  },
  image: {
    height: 305,
    width: 314,
  },
  headline: {
    fontWeight: '500',
    paddingBottom: 10,
  },
  text: {
    textAlign: 'center',
  },
});

const OrderError = ({ error }) => {
  const { status } = error;

  console.log(6);
  return (
    <Content contentContainerStyle={styles.content} >
      <Image
        source={OutOfTickets}
        style={styles.image}
      />
      {i18n.error[status] ?
        i18n.error[status].map((message, index) => {
          const headlineStyle = index === 0 ? styles.headline : null;

          return (
            <Text
              key={index}
              style={[
                styles.text,
                headlineStyle,
              ]}
            >
              {message}
            </Text>);
        })
        :
        null
      }
    </Content>
  );
};

OrderError.propTypes = {
  error: PropTypes.shape({}).isRequired,
};

export default OrderError;
