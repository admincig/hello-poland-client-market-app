import React from 'react';
import PropTypes from 'prop-types';
import _isNumber from 'lodash/isNumber';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Badge, Text } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#f92c4f',
    height: 14,
    paddingTop: 0,
    paddingRight: 0,
    paddingLeft: 0,
    width: 14,
    position: 'absolute',
    top: -8,
    right: 3,
    zIndex: 100,
  },
  badgeText: {
    backgroundColor: 'transparent',
    fontSize: 10,
    lineHeight: 14,
  },
  icon: {
    color: 'rgba(0, 0, 0, 0.2)',
    marginLeft: 10,
  },
  iconActive: {
    color: '#4A596E',
  },
});

const FilterToggleButton = ({ active, filtersCount, onPress }) => (
  <TouchableOpacity onPress={onPress}>
    {_isNumber(filtersCount) && filtersCount > 0
      ? (
        <Badge primary style={styles.badge}>
          <Text style={styles.badgeText} >{filtersCount}</Text>
        </Badge>
      )
      : null
    }
    <Icon
      name='filter'
      size={20}
      style={[styles.icon, active ? styles.iconActive : null]}
    />
  </TouchableOpacity>
);

FilterToggleButton.propTypes = {
  active: PropTypes.bool,
  filtersCount: PropTypes.number,
  onPress: PropTypes.func.isRequired,
};

FilterToggleButton.defaultProps = {
  active: false,
  filtersCount: 0,
};

export default FilterToggleButton;
