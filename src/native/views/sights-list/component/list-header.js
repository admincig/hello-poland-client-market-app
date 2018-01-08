import React from 'react';
import PropTypes from 'prop-types';
import { Text } from 'native-base';
import { View } from 'react-native';
import { LinearGradient } from 'expo';
import i18n from '../locale/pl';
import { styles, variables } from './styles.common';
import Search from './search'

const ListHeader = ({ clearHandler, fetchHandler }) => (
  <View>
    <LinearGradient
      colors={[variables.primaryColor, variables.secondaryColor]}
      start={[0, 1]}
      end={[1, 1]}
      style={styles.header}
    >
      <Text style={styles.headline}>{i18n.headline}</Text>
      <Search
        clearHandler={clearHandler}
        fetchHandler={fetchHandler}
      />
    </LinearGradient>
  </View>
);

ListHeader.propTypes = {
  clearHandler: PropTypes.func.isRequired,
  fetchHandler: PropTypes.func.isRequired,
};

export default ListHeader;
