import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Loader from '../../../../component/loader/loader';

class OrderAvailability extends Component {
  componentWillMount() {
    const { order } = this.props;

    this.handleSendOrder({ data: order });
  }

  handleSendOrder = (data) => {
    console.log(JSON.stringify(data, null, 2));
    this.props.sendOrder(data);
  };

  render() {
    return <Loader />;
  }
}

OrderAvailability.propTypes = {
  error: PropTypes.shape({}),
  order: PropTypes.shape({
    details: PropTypes.shape({}).isRequired,
    entries: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  }),
  sendOrder: PropTypes.func.isRequired,
};

OrderAvailability.defaultProps = {
  error: {},
};

export default OrderAvailability;
