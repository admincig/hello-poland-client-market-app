import React from 'react';
import PropTypes from 'prop-types';
import OrderError from './error';
import OrderSuccess from './success';

const OrderSummary = ({ error }) => {
  if (error.status) {
    return <OrderError error={error}/>;
  }

  return <OrderSuccess />;
};

OrderSummary.propTypes = {
  error: PropTypes.shape({
    status: PropTypes.number,
  }),
};

OrderSummary.defaultProps = {
  error: {},
};

export default OrderSummary;
