import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Button, Content, Text } from 'native-base';
import P24LibModule from '../../../../services/p24lib';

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
    var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

function getTestTransactionParams() {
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
  var transactionParams = getTestTransactionParams();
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
      targetPosId : i / 2 == 1 ? 51986 : 51987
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

async function doPassage() {
  var trnDirectParams = {
    transactionParams : getPassageTestTransactionParams(),
    isSandbox : sandboxEnabled,
    settingsParams : getSettingsParams()
  };

  // var {
  //   isSuccess,
  //   isCanceled,
  //   errorCode
  // } = await P24LibModule.startTrnDirect(trnDirectParams);
  //
  // console.log(isSuccess, isCanceled, errorCode);
  // if (isSuccess) {
  //   console.log("Transfer success");
  // } else if(isCanceled) {
  //   console.log("Transfer canceled");
  // } else {
  //   console.log("Transfer error. Code: " + errorCode);
  // }

  P24LibModule
    .startTrnDirect(trnDirectParams)
    .then((isSuccess, isCanceled) => console.log(isSuccess, isCanceled))
    .catch((error) => console.log(error));
}

const OrderPayment = ({ hash }) => (
  <Content contentContainerStyle={styles.content} >
    <Text>Przelewy24</Text>
    <Button
      styleDisabled={{color: 'red'}}
      onPress={() => doPassage()}
    >
      <Text>Transfer passage</Text>
    </Button>
    <Text>{hash}</Text>
  </Content>
);

OrderPayment.propTypes = {
  hash: PropTypes.string.isRequired,
};

export default OrderPayment;
