import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Text } from 'native-base';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../../../component/flat-card/flat-card';
import i18n from '../i18n/pl';

const variables = {
  palanquinDark: 'PalanquinDark_semibold',
  primaryColor: '#f92c4f',
};

const styles = StyleSheet.create({

});

const SightOpeningHours = ({ data }) => (
  <FlatCard>
    <FlatCardItem header>
      <Text style={flatStyles.header}>{i18n.openingHours}</Text>
    </FlatCardItem>
    <FlatCardItem>
      {data.length ?
        data.map((hours) => (
          <Text key={hours.day}>{`[${hours.day}] ${hours.openTime} - ${hours.closeTime}`}</Text>
        ))
        :
        <Text>Brak danych</Text>
      }
    </FlatCardItem>
  </FlatCard>
);

SightOpeningHours.propTypes = {
  data: PropTypes.array.isRequired,
};

export default SightOpeningHours;
