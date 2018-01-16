import React from 'react';
import PropTypes from 'prop-types';
import { Content, Text } from 'native-base';

const TicketSelectDate = ({  }) => {
  return (
    <Text>This is content inside of modal component</Text>
  );
};

TicketSelectDate.propTypes = {
  setStateData: PropTypes.func.isRequired,
};

export default TicketSelectDate;
