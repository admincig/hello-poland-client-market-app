import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, View } from 'react-native';
import { Text } from 'native-base';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../../../component/flat-card/flat-card';
import i18n from '../i18n/pl';
import Map from '../assets/images/map.png';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  map: {
    height: 60,
    width: 50,
  },
});

class SightLocation extends Component {
  isReady = (location) => {
    if (!location || !Object.keys(location).length) {
      return false;
    }

    const { city, street } = location;

    if ((!street || street.length) || (!city || city.length)) {
      return false;
    }

    return true;
  };

  render() {
    const { location } = this.props;

    if (!this.isReady(location)) {
      return null;
    }

    return (
      <FlatCard>
        <FlatCardItem header>
          <Text style={flatStyles.header}>{i18n.location}</Text>
        </FlatCardItem>
        <FlatCardItem style={[styles.container]}>
          <View>
            <Text style={flatStyles.cardBody}>{location.street}</Text>
            <Text style={flatStyles.cardBody}>
              {`${location.zipCode} ${location.city}`}
            </Text>
          </View>
          <Image
            source={Map}
            style={styles.map}
          />
        </FlatCardItem>
      </FlatCard>
    );
  };
}

SightLocation.propTypes = {
  location: PropTypes.shape({}),
};

SightLocation.defaultProps = {
  location: {},
};

export default SightLocation;
