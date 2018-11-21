import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Text } from 'native-base';
import _find from 'lodash/find';
import { FlatCard, FlatCardItem, styles as flatStyles } from '../../../component/flat-card/flat-card';
import i18n from '../i18n/pl';

const styles = StyleSheet.create({
  list: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  error: {
    color: '#ff0000',
  },
});

const SightOpeningHours = ({ data }) => {
  if (!data || !data.length) {
    return null;
  }

  return (
    <FlatCard>
      <FlatCardItem header>
        <Text style={flatStyles.header}>{i18n.openingHours}</Text>
      </FlatCardItem>
      {i18n.days.map((dayName, index) => {
        const day = _find(data, { day: index + 1 });

        return (
          <FlatCardItem key={`${dayName}`} style={[styles.list]}>
            <Text style={flatStyles.cardBody}>{dayName}</Text>
            {day
              ? <Text style={flatStyles.cardBody}>{`${day.openTime} - ${day.closeTime}`}</Text>
              : <Text style={[flatStyles.cardBody, styles.error]}>Nieczynne</Text>
            }
          </FlatCardItem>
        );
      })}
    </FlatCard>
  );
};

SightOpeningHours.propTypes = {
  data: PropTypes.array,
};

SightOpeningHours.defaultProps = {
  data: [],
};

export default SightOpeningHours;
