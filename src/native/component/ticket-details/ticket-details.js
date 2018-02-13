import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { getFormattedDate } from '../../../shared/utils/date';
import TicketCard from '../ticket-card-new/ticket-card';
import TicketCardBuyer from '../ticket-card-new/ticket-card-buyer';
import TicketCardDate from '../ticket-card-new/ticket-card-date';
import TicketCardHeader from '../ticket-card-new/ticket-card-header';

class TicketDetails extends Component {
  render() {
    const { ticket } = this.props;
    const { buyer, date, entries, sight: { city, name } } = ticket;

    return (
      <TicketCard>
        <TicketCardHeader large title={name} />
        <TicketCardDate date={getFormattedDate(date)} />
        <TicketCardBuyer name={buyer} />
      </TicketCard>
    );
  }
}

TicketDetails.propTypes = {
  ticket: PropTypes.shape({
    id: PropTypes.number.isRequired,
    buyer: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    entries: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
      numbers: PropTypes.arrayOf(PropTypes.string).isRequired,
      quantity: PropTypes.number.isRequired,
    })).isRequired,
    sight: PropTypes.shape({
      id: PropTypes.number,
      city: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
};

export default TicketDetails;
