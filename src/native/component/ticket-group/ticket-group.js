import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { getFormattedDate } from '../../../shared/utils/date';
import TicketCard from '../ticket-card-new/ticket-card';
import TicketCardActions from '../ticket-card-new/ticket-card-actions';
import TicketCardHeader from '../ticket-card-new/ticket-card-header';
import TicketCardItem from '../ticket-card-new/ticket-card-item';
import TicketCardEntries from '../ticket-card-new/ticket-card-entries';

class TicketGroup extends Component {
  render() {
    const { actions, onActionPress, ticket } = this.props;
    const { date, entries, sight: { location, name }, wholeDay } = ticket;
    const { city } = location || {};

    const title = `${name}${city ? ', ' + city : ''}`;

    let dateFormat = 'DD MMMM YYYY, HH:mm';

    if (wholeDay) {
      dateFormat = 'DD MMMM YYYY';
    }

    return (
      <TicketCard>
        <TicketCardHeader title={title}>
          {actions.length
            ? <TicketCardActions actions={actions} onActionPress={onActionPress} />
            : null
          }
        </TicketCardHeader>
        <TicketCardItem iconName='calendar' text={getFormattedDate(date, { format: dateFormat })} />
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
      location: PropTypes.shape({
        city: PropTypes.string,
      }),
      name: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
};

TicketGroup.defaultProps = {
  actions: [],
  onActionPress: () => {},
};

export default TicketGroup;
