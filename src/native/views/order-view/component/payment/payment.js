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
    const { onStatusChange } = this.props;
    const params = this.getParams();

    P24LibModule.setCertificatePinningEnabled(true);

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
