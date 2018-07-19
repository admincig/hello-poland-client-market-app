import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import { Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import { Link } from 'react-router-native';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../../../component/flat-card/flat-card';
import SightTickets from './tickets';
import i18n from '../i18n/pl';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
});

class SightEvents extends Component {
  handleArrowPress = (eventId) => {
    const { sightEventViewConfig } = this.props;

    console.log(eventId);
  };

  render() {
    const { events } = this.props;

    if (!Object.keys(events).length) {
      return null;
    }

    return (
      <FlatCard>
        <FlatCardItem header>
          <Text style={flatStyles.header}>{i18n.tickets}</Text>
        </FlatCardItem>
        <FlatCardItem>
          {events.map(({ generalAdmission, id: eventId, name, tickets }) => (
            <View key={eventId}>
              <View style={[styles.container, { flex: 1, marginTop: 10 }]}>
                <Text style={{color: '#f92c4f'}}>{name}</Text>
                <Link
                  activeOpacity={1}
                  component={TouchableOpacity}
                  to={`/sight-events/${eventId}`}
                >
                  <Icon name='arrow-right' size={22} style={[
                    {
                      paddingHorizontal: 4,
                      paddingVertical: 4,
                    },
                  ]} />
                </Link>
              </View>
              <SightTickets tickets={tickets} />
            </View>
          ))}
        </FlatCardItem>
      </FlatCard>
    );
  };
}

SightEvents.propTypes = {
  events: PropTypes.arrayOf(PropTypes.shape({
    generalAdmission: PropTypes.bool,
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
  })),
};

SightEvents.defaultProps = {
  events: [],
};

export default SightEvents;
