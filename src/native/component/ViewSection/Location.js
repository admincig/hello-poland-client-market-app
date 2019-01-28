import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from 'native-base';
import _isPlainObject from 'lodash/isPlainObject';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../flat-card/flat-card';
import Map from '../../assets/map.png';
import Hyperlink from '../hyperlink';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  directionsContainer: {
    marginTop: 10,
  },
  mapImage: {
    height: (160 / 3),
    width: (256 / 3),
  },
  mapShow: {
    alignSelf: 'center',
    fontSize: 12,
    position: 'absolute',
    bottom: 0,
  },
});

class ViewSectionLocation extends React.Component {
  shouldComponentRender = (props) => {
    let shouldRender = false;

    if (_isPlainObject(props)) {
      const { city, country, street } = props;

      const hasCity = city && city.length > 0;
      const hasCoutry = country && country.length > 0;
      const hasStreet = street && street.length > 0;

      shouldRender = hasCity && hasCoutry && hasStreet;
    }

    return shouldRender;
  };

  render () {
    if (!this.shouldComponentRender(this.props.location)) {
      return null;
    }

    const { location } = this.props;
    const {
      city, directions, street, zipCode,
    } = location || {};
    const place = `${street}, ${zipCode} ${city}`.replace(/ /g, '+');

    return (
      <FlatCard>
        <FlatCardItem header>
          <Text style={flatStyles.header}>Lokalizacja</Text>
        </FlatCardItem>
        <FlatCardItem style={[styles.container]}>
          <View>
            <Text style={flatStyles.cardBody}>{street}</Text>
            <Text style={flatStyles.cardBody}>
              {`${zipCode ? zipCode + ' ' : ''}${city}`}
            </Text>
          </View>
          <View>
            <Hyperlink component={TouchableOpacity} url={`https://www.google.pl/maps/place/${place}`}>
              <Image source={Map} style={styles.mapImage} />
              <Text style={styles.mapShow}>POKAŻ</Text>
            </Hyperlink>
          </View>
        </FlatCardItem>
        <FlatCardItem style={[styles.container, styles.directionsContainer]}>
          <Text style={flatStyles.cardBody}>{directions}</Text>
        </FlatCardItem>
      </FlatCard>
    );
  }
}

ViewSectionLocation.propTypes = {
  location: PropTypes.shape({
    city: PropTypes.string.isRequired,
    country: PropTypes.string.isRequired,
    latitude: PropTypes.number,
    longitude: PropTypes.number,
    street: PropTypes.string.isRequired,
    zipCode: PropTypes.string,
  }).isRequired,
};

export default ViewSectionLocation;
