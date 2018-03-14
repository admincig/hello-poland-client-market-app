import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import P24LibModule from '../../../../services/p24lib';
import Loader from '../../../../component/loader/loader';
import { PAYMENT_STATUS } from '../enums';

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center',
  },
});

var testMerchantID = 64195;
var testCrcSandbox = "d27e4cb580e9bbfe";
var testCrcSecure = "b36147eeac447028";
var sandboxEnabled = true;
var inputValue = 'E5CA68A4A0-A7E322-473964-C0D39A715A';

function getCrc() {
  return  sandboxEnabled ? testCrcSandbox : testCrcSecure;
}

function getUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);

    return v.toString(16);
  });
}

function getTransactionParams() {
  return {
    merchantId : testMerchantID,
    crc : getCrc(),
    sessionId : getUUID(),
    amount : 1,
    currency : "PLN",
    description : "test payment description",
    email : "test@test.pl",
    country : "PL",
    client : "John Smith",
    address : "Test street",
    zip : "60-600",
    city : "Poznań",
    phone : "1246423234",
    language : "pl"
  };
}

function getPassageTestTransactionParams() {
  var transactionParams = getTransactionParams();
  var amount = 0;
  var passageCart = [];

  for (var i = 0; i < 10; i++) {
    var price = 2 * (100 + i);
    var item = {
      name : "Product name " + i,
      description : "Product description " + i,
      number : i,
      quantity : 2,
      price : price / 2,
      targetAmount : price,
      targetPosId : i / 2 === 1 ? 51986 : 51987
    };

    amount += item["price"];
    passageCart.push(item);
  }

  transactionParams["amount"] = amount;
  transactionParams["passageCart"] = passageCart;
  return transactionParams;
}

function getSettingsParams() {
  return {
    saveBankCredentials : true,
    readSmsPasswords : true,
    enableBanksRwd : true,
    banksRwdConfigUrl : "https://bh.przelewy24.pl/p24lib/getdata2.php"
  };
}

function doPassage() {
  var trnDirectParams = {
    transactionParams : getPassageTestTransactionParams(),
    isSandbox : sandboxEnabled,
    settingsParams : getSettingsParams()
  };

  P24LibModule.startTrnDirectWithParams(trnDirectParams, (success, cancel, error) => {
    if (success) {
      console.log("Transfer success");
    } else if(cancel) {
      console.log("Transfer canceled");
    } else {
      console.log("Transfer error. Code: " + error);
    }
  });
}

class OrderPayment extends Component {
  componentWillMount() {
    this.handlePassagePayment();
  }

  getTotalPrice = (tickets) => tickets.reduce((acc, ticket) => {
    const { entries } = ticket;

    return acc + entries.reduce((acc, { price, quantity }) => acc + price * quantity, 0);
  }, 0);

  getParams = () => {
    const {
      cart,
      hash,
      order: {
        details,
      },
      p24Config: {
        settingsParams,
        transactionParams: transactionConfig,
      },
    } = this.props;

    const transactionParams = this.getTransactionParams({
      cart,
      details,
      hash,
      p24Config: transactionConfig,
    });

    const passageCart = this.getPassageCart(cart, transactionConfig);

    return {
      isSandbox: __DEV__,
      settingsParams,
      transactionParams: {
        ...transactionParams,
        passageCart,
      },
    };
  };

  getPassageCart = (cart, p24Config) => cart.reduce((acc, cartItem) => {
    const { entries, id, name } = cartItem;
    const { merchantId, sessionId } = p24Config;

    const price = entries.reduce((acc, entry) => {
      const { price, quantity } = entry;

      return acc + price * quantity;
    }, 0);

    const passageCartItem = {
      name,
      description: `HelloPoland, ${sessionId}`,
      number: id,
      targetPosId: merchantId,
      targetAmount: price,
      price,
      quantity: 1,
    };

    return [
      ...acc,
      passageCartItem,
    ];
  }, []);

  getTransactionParams = ({ cart, details, hash: sessionId, p24Config }) => {
    const { city, email, firstName, lastName, phone } = details;

    const amount = this.getTotalPrice(cart);

    return {
      ...p24Config,
      sessionId,
      address: '',
      city: city || '',
      email,
      phone: phone || '',
      amount,
      client: `${firstName} ${lastName}`,
      country: 'PL',
      currency: 'PLN',
      description: `HelloPoland, ${sessionId}`,
      zip: '',
      language: 'pl',
      urlReturn: p24Config.urlStatus.replace('{hash}', sessionId),
      urlStatus: p24Config.urlStatus.replace('{hash}', sessionId),
    };
  };

  handlePassagePayment = () => {
    const { onStatusChange } = this.props;
    const params = this.getParams();

    P24LibModule.startTrnDirectWithParams(params, (success, cancel, error) => {
      let status = PAYMENT_STATUS.ERROR;

      if (success) {
        status = PAYMENT_STATUS.SUCCESS;
      } else if(cancel) {
        status = PAYMENT_STATUS.CANCELED;
      }

      onStatusChange(status, error);
    });
  };

  render() {
    return <Loader />;
  }
}

OrderPayment.propTypes = {
  cart: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  hash: PropTypes.string.isRequired,
  onStatusChange: PropTypes.func,
  p24Config: PropTypes.shape({}).isRequired,
};

OrderPayment.defaultProps = {
  onStatusChange: () => {},
};

export default OrderPayment;
