import React from 'react';
import PropTypes from 'prop-types';
import { Image, TouchableOpacity, View } from 'react-native';
import { Card, CardItem, List, Text, Thumbnail } from 'native-base';
import { Link } from 'react-router-native';
import EmptyResults from '../../../component/empty-results/empty-results';
import { priceToString } from "../../../../shared/utils/price";
import i18n from '../i18n/pl';
import { styles } from "./styles.common";

const ListItems = ({ baseURL, fetchList, items }) => items.length ?
  <View style={styles.container}>
    <List
      dataArray={items}
      renderRow={(item) => (
        <Link component={TouchableOpacity} to={`/sights/${item.id}`}>
          <Card
            key={item.id}
            style={styles.card}
          >
            <CardItem cardBody>
              <Image
                source={{uri: `${baseURL}${item.mainImage}`}}
                style={styles.image}
              />
            </CardItem>
            <CardItem
              footer
              style={[styles.footer]}
            >
              <Text style={styles.text}>{item.name}</Text>
              <Text style={[styles.text, styles.price]}>
                {`${i18n.pricePrefix} ${priceToString(item.minPrice, { decimal: 0 })} zł`}
              </Text>
            </CardItem>
          </Card>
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
