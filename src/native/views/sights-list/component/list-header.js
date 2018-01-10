import React from 'react';
import PropTypes from 'prop-types';
import { Card, Text } from 'native-base';
import i18n from '../locale/pl';
import { styles } from './styles.common';
import Search from './search'

const ListHeader = ({ clearHandler, fetchHandler }) => (
  <Card style={styles.header}>
    <Text style={styles.headline}>{i18n.headline}</Text>
    <Search
      clearHandler={clearHandler}
      fetchHandler={fetchHandler}
    />
  </Card>
);

ListHeader.propTypes = {
  clearHandler: PropTypes.func.isRequired,
  fetchHandler: PropTypes.func.isRequired,
};

export default ListHeader;
