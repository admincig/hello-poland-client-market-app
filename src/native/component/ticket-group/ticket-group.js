import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { getFormattedDate } from '../../../shared/utils/date';
import TicketCard from '../ticket-card-new/ticket-card';
import TicketCardDate from '../ticket-card-new/ticket-card-date';
import TicketCardHeader from '../ticket-card-new/ticket-card-header';
import TicketCardEntries from '../ticket-card-new/ticket-card-entries';

class TicketGroup extends Component {
  render() {
    const { actions, onActionPress, ticket } = this.props;
    const { date, entries, sight: { city, name } } = ticket;

    return (
      <TicketCard>
        <TicketCardHeader title={`${name}, ${city}`}>
          {actions.length
            ? <TicketCardActions actions={actions} onActionPress={onActionPress} />
            : null
          }
        </TicketCardHeader>
        <TicketCardDate date={getFormattedDate(date)}/>
        <TicketCardEntries entries={entries} />
      </TicketCard>
    );
  }
}

TicketGroup.propTypes = {
  actions: PropTypes.array,
  onActionPress: PropTypes.func,
  ticket: PropTypes.shape({
    id: PropTypes.number.isRequired,
    date: PropTypes.string.isRequired,
    entries: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
      quantity: PropTypes.number.isRequired,
    })).isRequired,
    sight: PropTypes.shape({
      id: PropTypes.number,
      city: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
};

TicketGroup.defaultProps = {
  actions: [],
  onActionPress: () => {},
};

export default TicketGroup;
