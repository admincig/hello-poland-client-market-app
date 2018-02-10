import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Loader from '../../../../component/loader/loader';
import OrderPayment from '../payment/payment'
import OrderError from '../error/error';

class OrderAvailability extends Component {
  componentWillMount() {
    const { order } = this.props;

    this.handleSendOrder(order);
  }

  handleSendOrder = (data) => {
    this.props.sendOrder(data);
  };

  render() {
    const {
      error,
      hash,
    } = this.props;

    console.log(5);
    if (!error && !hash) {
      return <Loader />;
    }

    if (error) {
      return <OrderError error={error} />
    }

    return <OrderPayment hash={hash} />
  }
}

OrderAvailability.propTypes = {
  error: PropTypes.shape({}),
  hash: PropTypes.string,
  order: PropTypes.shape({
    details: PropTypes.shape({}).isRequired,
    entries: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  }),
  sendOrder: PropTypes.func.isRequired,
};

OrderAvailability.defaultProps = {
  error: {},
  hash: '',
};

export default OrderAvailability;
