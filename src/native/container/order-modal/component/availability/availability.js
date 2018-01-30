import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Text } from 'native-base';
import Loader from '../../../../component/loader/loader';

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

    if (!error && !hash) {
      return <Loader />;
    }

    return <Text>{hash ? hash : error.message}</Text>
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
