import React from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, View } from 'react-native';
import { List } from 'native-base';
import { Link } from 'react-router-native';
import EmptyResults from '../../../component/empty-results/empty-results';
import SightTile from '../../../container/sight-tile/sight-tile';
import i18n from '../i18n/pl';
import { styles } from "./styles.common";

const ListItems = ({ baseURL, fetchList, items }) => items.length ?
  <View style={styles.container}>
    <List
      dataArray={items}
      renderRow={(item) => (
        <Link component={TouchableOpacity} to={`/sights/${item.id}`}>
          <SightTile sight={item} expanded />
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
  baseURL: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.object).isRequired,
  fetchList: PropTypes.func.isRequired,
};

export default ListItems;
