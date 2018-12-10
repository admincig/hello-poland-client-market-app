import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet } from 'react-native';
import { Content, Text } from 'native-base';
import Success from '../../assets/success.png'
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

const OrderSuccess = ({ authenticated }) => {
  const messageKey = authenticated ? 'savedTickets' : 'emailTickets';
  const messageStrings = i18n.success[messageKey];
  const messagesCount = messageStrings.length - 1;

  return (
    <Content contentContainerStyle={styles.content} >
      <Image source={Success} style={styles.image} />
      {messageStrings.map((message, index) => {
        const headlineStyle = index < messagesCount ? styles.headline : null;

        return (
          <Text key={index} style={[styles.text, headlineStyle]}>
            {message}
          </Text>);
        })
      }
    </Content>
  );
};

OrderSuccess.propTypes = {
  authenticated: PropTypes.bool,
};

OrderSuccess.defaultProps = {
  authenticated: false,
};

export default OrderSuccess;
