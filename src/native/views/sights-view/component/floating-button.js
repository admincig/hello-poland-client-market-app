import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, View } from 'react-native';
import { Button, Text } from 'native-base';
import OrderButton from '../../../component/order-button';
import { priceToString } from '../../../../shared/utils/price'
import FilledTicket from '../../../../shared/assets/images/ticket-filled.png';
import i18n from '../i18n/pl';

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    left: 0,
  },
  disabled: {
    backgroundColor: '#d6d6d6',
  },
  image: {
    height: 18,
    width: 24
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  text: {
    color: '#fff',
  },
});

const FloatingButton = ({ onPress, price }) => {
  const isDisabled = price < 0;
  const text = `${i18n.pricePrefix} ${priceToString(price, { decimal: 0 })} zł`;

  return (
    <OrderButton
      disabled={isDisabled}
      onPress={onPress}
      shadow
      style={[
        styles.button,
        isDisabled ? styles.disabled : null,
      ]}
    >
      <Text style={styles.text}>
        {!isDisabled ? text : ''}
      </Text>
      <View style={styles.row}>
        <Image
          source={FilledTicket}
          style={styles.image}
        />
        <Button disabled transparent>
          <Text style={styles.text}>Kup bilet</Text>
        </Button>
      </View>
    </OrderButton>
  )
};

FloatingButton.propTypes = {
  onPress: PropTypes.func,
  price: PropTypes.number.isRequired,
};

FloatingButton.defaultProps = {
  onPress: () => {},
};

export default FloatingButton;
