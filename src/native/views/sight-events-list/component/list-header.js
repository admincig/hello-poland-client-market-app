import React from 'react';
import PropTypes from 'prop-types';
import { Card, Text } from 'native-base';
import i18n from '../i18n/pl';
import { styles } from './styles.common';
import SearchForm from '../../../component/SearchForm';

const ListHeader = ({ clearHandler, fetchHandler, filters }) => (
  <Card style={styles.header}>
    <Text style={styles.headline}>{i18n.headline}</Text>
    <SearchForm
      filters
      filtersProps={filters}
      onClear={clearHandler}
      onSubmit={fetchHandler}
      SearchFieldProps={{ placeholder: i18n.search }}
    />
  </Card>
);

ListHeader.propTypes = {
  clearHandler: PropTypes.func.isRequired,
  fetchHandler: PropTypes.func.isRequired,
  filters: PropTypes.shape({}).isRequired,
};

export default ListHeader;
