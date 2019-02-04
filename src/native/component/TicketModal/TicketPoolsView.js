import React from 'react';
import PropTypes from 'prop-types';
import { Text } from 'native-base';
import TicketPool from './TicketPool';

const TicketPoolsView = ({
  availableTickets, onPoolSelect, selectedPoolId,
}) => Array.isArray(availableTickets) && availableTickets.length
  ? availableTickets.map((ticketPool) => (
      <TicketPool
        key={`${ticketPool.id}-${ticketPool.name}`}
        selected={selectedPoolId === ticketPool.id}
        ticketPool={ticketPool}
        onPress={onPoolSelect}
      />
    ))
  : <Text>Nie znaleziono biletów dla wybranej daty. Wybierz inny termin.</Text>;

TicketPoolsView.propTypes = {
  availableTickets: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number,
    availableTicketsNumber: PropTypes.number,
    name: PropTypes.string,
    startDate: PropTypes.string,
    wholeDay: PropTypes.bool,
  })).isRequired,
  onPoolSelect: PropTypes.func,
  selectedPoolId: PropTypes.number,
};

TicketPoolsView.defaultProps = {
  onPoolSelect: null,
  selectedPoolId: null,
};

export default TicketPoolsView;
