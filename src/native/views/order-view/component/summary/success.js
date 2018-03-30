import React from 'react';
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

const OrderSuccess = () => {
  return (
    <Content contentContainerStyle={styles.content} >
      <Image
        source={Success}
        style={styles.image}
      />
      {i18n.success.map((message, index) => {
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
      }
    </Content>
  );
};

export default OrderSuccess;
