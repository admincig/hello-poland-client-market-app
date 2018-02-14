import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { getFormattedDate } from '../../../shared/utils/date';
import BarCode from '../bar-code';
import TicketCard from '../ticket-card-new/ticket-card';
import TicketCardHeader from '../ticket-card-new/ticket-card-header';
import TicketCardItem from '../ticket-card-new/ticket-card-item';

const styles = StyleSheet.create({
  card: {
    justifyContent: 'space-between',
  },
});

class TicketDetails extends Component {
  render() {
    const { ticket } = this.props;
    const { buyer, date, entries, sight: { location, name } } = ticket;
    const { city, street, zipCode } = location;
    const address = `${street}\n${zipCode} ${city}`;

    return (
      <TicketCard>
        <View>
          <TicketCardHeader large title={name} />
          <TicketCardItem iconName='calendar' text={getFormattedDate(date)} />
          <TicketCardItem iconName='user' text={buyer} />
          <TicketCardItem iconName='map-pin' text={address} />
        </View>
        <View>
          <BarCode value={name} size={160} />
        </View>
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
      location: PropTypes.shape({
        city: PropTypes.string.isRequired,
        street: PropTypes.string.isRequired,
        zipCode: PropTypes.string,
      }).isRequired,
      name: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
};

export default TicketDetails;
