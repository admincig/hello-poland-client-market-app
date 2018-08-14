import React from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, View } from 'react-native';
import { Text } from 'native-base';
import _isPlainObject from 'lodash/isPlainObject';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../flat-card/flat-card';
import Map from '../../views/sights-view/assets/images/map.png';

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

    const { location: { city, street, zipCode } } = this.props;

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
          <Image
            source={Map}
            style={styles.map}
          />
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
