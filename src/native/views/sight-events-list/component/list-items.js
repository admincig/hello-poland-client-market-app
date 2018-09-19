import React from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, View } from 'react-native';
import { List } from 'native-base';
import { Link } from 'react-router-native';
import EmptyResults from '../../../component/empty-results/empty-results';
import SightTile from '../../../container/sight-tile/sight-tile';
import i18n from '../i18n/pl';
import { styles } from './styles.common';

const ListItems = ({ fetchList, items }) => items.length ?
  <View style={styles.container}>
    <List
      dataArray={items}
      renderRow={(item) => (
        <Link
          activeOpacity={1}
          component={TouchableOpacity}
          to={`/sight-events/${item.id}`}
        >
          <SightTile sight={item} />
        </Link>
      )}
    />
  </View>
  :
  <EmptyResults
    message={i18n.emptyResults}
    refreshHandler={fetchList}
  />
;

ListItems.propTypes = {
  items: PropTypes.arrayOf(PropTypes.object).isRequired,
  fetchList: PropTypes.func.isRequired,
};

export default ListItems;
