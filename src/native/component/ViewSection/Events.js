import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from 'native-base';
import { Link } from 'react-router-native';
import Icon from 'react-native-vector-icons/Feather';
import theme from '../../services/native-base-theme/variables/platform';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../flat-card/flat-card';
import { getLowestTicketPrice } from './utils/price';

const styles = StyleSheet.create({
  event: {
    marginTop: 15,
  },
  eventName: {
    color: theme.brandPrimary,
    flexShrink: 2,
    fontFamily: theme.fontPalanquinSemibold,
    fontSize: 16,
    lineHeight: 20,
  },
  icon: {
    marginLeft: 5,
    marginTop: -4,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  }
});

class ViewSectionEvents extends React.Component {
  getTicketText = (tickets) => {
    const price = getLowestTicketPrice(tickets);

    if (price === null) {
      return 'brak biletów';
    }

    return `od ${price} zł`;
  };

  render() {
    const { events } = this.props;

    return (
      <FlatCard>
        <FlatCardItem header>
          <Text style={flatStyles.header}>Wydarzenia</Text>
        </FlatCardItem>
        <FlatCardItem>
          {events && events.length ?
            events.map(({id: eventId, name, tickets}) => (
              <Link
                activeOpacity={1}
                component={TouchableOpacity}
                key={eventId}
                style={styles.event}
                to={`/sight-events/${eventId}`}
              >
                <View>
                  <View style={styles.row}>
                    <Text style={styles.eventName}>{name}</Text>
                    <Icon name='arrow-right' size={22} style={styles.icon}/>
                  </View>
                  <View style={styles.row}>
                    <Text>Termin: </Text>
                  </View>
                  <View style={styles.row}>
                    <Text>Bilety: {this.getTicketText(tickets)}</Text>
                  </View>
                </View>
              </Link>
            ))
            :
            <Text>Brak dostępnych wydarzeń</Text>
          }
        </FlatCardItem>
      </FlatCard>
    );
  }
}

ViewSectionEvents.propTypes = {
  events: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
    tickets: PropTypes.arrayOf(PropTypes.shape({
      price: PropTypes.number,
    })),
  })),
};

ViewSectionEvents.defaultProps = {
  events: [],
};

export default ViewSectionEvents;
