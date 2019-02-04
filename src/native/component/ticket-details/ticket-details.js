import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { getFormattedDate } from '../../../shared/utils/date';
import TicketCard from '../ticket-card-new/ticket-card';
import TicketCardHeader from '../ticket-card-new/ticket-card-header';
import TicketCardItem from '../ticket-card-new/ticket-card-item';
import TicketDetailsBarcode from './ticket-details-barcode';

const styles = StyleSheet.create({
  card: {
    flexShrink: 1,
    justifyContent: 'space-between',
  },
});

class TicketDetails extends Component {
  getAddress = (location) => {
    const { city, street, zipCode } = location || {};
    let address = '';

    if (street) {
      address += `${street}${city ? '\n' : ''}`;
    }

    if (city) {
      address += `${zipCode ? zipCode + ' ' : ''}${city}`;
    }

    return address;
  };

  render() {
    const { barcode, entry, ticket } = this.props;
    const { buyer, date, sight: { location, name }, wholeDay } = ticket;

    const address = this.getAddress(location);

    let dateFormat = 'DD MMMM YYYY, HH:mm';

    if (wholeDay) {
      dateFormat = 'DD MMMM YYYY';
    }

    return (
      <TicketCard style={styles.card}>
        <View>
          <TicketCardHeader large title={name} />
          <TicketCardItem iconName='calendar' text={getFormattedDate(date, { format: dateFormat })} />
          <TicketCardItem iconName='user' text={buyer} />
          {address.length
            ? <TicketCardItem iconName='map-pin' text={address} />
            : null
          }
        </View>
        <TicketDetailsBarcode name={entry.name} barcode={barcode} />
      </TicketCard>
    );
  }
}

TicketDetails.propTypes = {
  barcode: PropTypes.shape({
    data: PropTypes.string,
    ticketId: PropTypes.number,
    value: PropTypes.string,
  }),
  entry: PropTypes.shape({
    name: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
  }).isRequired,
  ticket: PropTypes.shape({
    id: PropTypes.number,
    buyer: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    entries: PropTypes.arrayOf(PropTypes.shape({})),
    sight: PropTypes.shape({
      id: PropTypes.number,
      location: PropTypes.shape({
        city: PropTypes.string,
        street: PropTypes.string,
        zipCode: PropTypes.string,
      }),
      name: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
};

export default TicketDetails;
