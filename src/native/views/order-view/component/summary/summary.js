import React, { Component } from 'react';
import PropTypes from 'prop-types';
import OrderError from './error';
import OrderSuccess from './success';

class OrderSummary extends Component {
  componentDidMount() {
    const { onMount } = this.props;

    onMount();
  }

  render() {
    const { error } = this.props;
    console.log(error)

    if (error.status) {
      return <OrderError error={error}/>;
    }

    return <OrderSuccess />;
  };
}

OrderSummary.propTypes = {
  error: PropTypes.shape({
    status: PropTypes.number,
  }),
  onMount: PropTypes.func.isRequired,
};

OrderSummary.defaultProps = {
  error: {},
  onMount: () => {},
};

export default OrderSummary;
