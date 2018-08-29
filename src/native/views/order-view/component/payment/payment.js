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

class OrderPayment extends Component {
  componentWillMount() {
    this.handlePassagePayment();
  }

  // getTotalPrice = (tickets) => tickets.reduce((acc, ticket) => {
  //   const { entries } = ticket;
  //
  //   return acc + entries.reduce((acc, { price, quantity }) => acc + price * quantity, 0);
  // }, 0);
  //
  // getParams = () => {
  //   const {
  //     cart,
  //     hash,
  //     order: {
  //       details,
  //     },
  //     p24Config: {
  //       transactionParams: transactionConfig,
  //     },
  //   } = this.props;
  //
  //   const transactionParams = this.getTransactionParams({
  //     cart,
  //     details,
  //     hash,
  //     p24Config: transactionConfig,
  //   });
  //
  //   const passageCart = this.getPassageCart(cart, { hash, ...transactionConfig });
  //
  //   return {
  //     isSandbox: true,
  //     transactionParams: {
  //       ...transactionParams,
  //       passageCart,
  //     },
  //   };
  // };
  //
  // getPassageCart = (cart, p24Config) => cart.reduce((acc, cartItem) => {
  //   const { entries, id, name } = cartItem;
  //   const { hash: sessionId } = p24Config;
  //
  //   const price = entries.reduce((acc, entry) => {
  //     const { price, quantity } = entry;
  //
  //     return acc + price * quantity;
  //   }, 0);
  //
  //   const passageCartItem = {
  //     name,
  //     description: `Hello Poland, ${sessionId}`,
  //     number: id,
  //     targetPosId: 71937,
  //     targetAmount: price,
  //     price,
  //     quantity: 1,
  //   };
  //
  //   return [
  //     ...acc,
  //     passageCartItem,
  //   ];
  // }, []);
  //
  // getTransactionParams = ({ cart, details, hash: sessionId, p24Config }) => {
  //   const { city, email, firstName, lastName, phone } = details;
  //
  //   const amount = this.getTotalPrice(cart);
  //
  //   return {
  //     ...p24Config,
  //     sessionId,
  //     address: '',
  //     city: city || '',
  //     email,
  //     phone: phone || '',
  //     amount,
  //     client: `${firstName} ${lastName}`,
  //     country: 'PL',
  //     currency: 'PLN',
  //     description: `Market App, ${sessionId}`,
  //     zip: '',
  //     language: 'pl',
  //     urlStatus: p24Config.urlStatus.replace('{hash}', sessionId),
  //   };
  // };

  getParams = () => {
    const { p24Config, transaction } = this.props;

    return {
      ...transaction,
      transactionParams: {
        ...transaction.transactionParams,
        ...p24Config.transactionParams,
        sign: undefined,
      },
    };
  };

  handlePassagePayment = () => {
    const { onStatusChange, transaction, p24Config } = this.props;
    const params = this.getParams();

    P24LibModule.setCertificatePinningEnabled(true);

    console.log('handlePassagePayment', transaction, params, p24Config);
    console.log(JSON.stringify(params, null, 2));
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
  transaction: PropTypes.shape({}).isRequired,
  onStatusChange: PropTypes.func,
  p24Config: PropTypes.shape({}).isRequired,
};

OrderPayment.defaultProps = {
  onStatusChange: () => {},
};

export default OrderPayment;
