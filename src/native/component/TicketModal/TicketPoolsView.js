import React from 'react';
import PropTypes from 'prop-types';
import TicketPool from './TicketPool';

const TicketPoolsView = ({
  availableTickets, onPoolSelect, selectedPoolId,
}) => availableTickets.map((ticketPool) => (
  <TicketPool
    key={ticketPool.id}
    selected={selectedPoolId === ticketPool.id}
    ticketPool={ticketPool}
    onPress={onPoolSelect}
  />
));

TicketPoolsView.propTypes = {
  availableTickets: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number,
    availableTicketsNumber: PropTypes.number,
    name: PropTypes.string,
    startDate: PropTypes.string,
  })).isRequired,
  onPoolSelect: PropTypes.func,
  selectedPoolId: PropTypes.number,
};

TicketPoolsView.defaultProps = {
  onPoolSelect: null,
  selectedPoolId: null,
};

export default TicketPoolsView;
