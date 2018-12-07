import React, { Component } from 'react';
import PropTypes from 'prop-types';
import P24LibModule from '../../../../services/p24lib';
import Loader from '../../../../component/loader/loader';
import { PAYMENT_STATUS } from '../enums';

class OrderPayment extends Component {
  componentDidMount() {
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

    console.log(JSON.stringify(params))
    P24LibModule.setCertificatePinningEnabled(true);

    P24LibModule.startTrnDirectWithParams(params, (success, cancel, error) => {
      let status = PAYMENT_STATUS.ERROR;

      if (success) {
        status = PAYMENT_STATUS.SUCCESS;
      } else if (cancel) {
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
  transaction: PropTypes.shape({}).isRequired,
  onStatusChange: PropTypes.func,
  p24Config: PropTypes.shape({}).isRequired,
};

OrderPayment.defaultProps = {
  onStatusChange: () => {},
};

export default OrderPayment;
