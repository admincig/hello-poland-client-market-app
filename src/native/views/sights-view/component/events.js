import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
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
  handleEventPress = (eventId) => console.log(eventId);

  render() {
    const { events, tickets } = this.props;

    if (!Object.keys(events).length) {
      return null;
    }

    return (
      <FlatCard>
        <FlatCardItem header>
          <Text style={flatStyles.header}>{i18n.tickets}</Text>
        </FlatCardItem>
        <FlatCardItem>
          {events.map(({ generalAdmission, id: eventId, name }) => (
            <View key={eventId}>
              <View style={[styles.container, { flex: 1, marginTop: 10 }]}>
                <Text style={{color: '#f92c4f'}}>{name}</Text>
                {!generalAdmission ?
                  <Icon
                    name='arrow-right'
                    onPress={() => this.handleEventPress(eventId)}
                    size={22}
                  />
                  :
                  null
                }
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
    generalAdmission: PropTypes.bool.isRequired,
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
  })),
  tickets: PropTypes.arrayOf(PropTypes.shape({})),
};

SightEvents.defaultProps = {
  events: [],
  tickets: []
};

export default SightEvents;
