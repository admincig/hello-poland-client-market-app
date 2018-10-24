import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Card, CardItem, Text } from 'native-base';
import theme from '../../services/native-base-theme/variables/platform';
import { format as formatPrice } from '../../utils/price';
import Picture from '../Picture';

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    overflow: 'hidden',
    flex: 1,
  },
  content: {
    justifyContent: 'space-between',
  },
  location: {},
  picture: {
    flex: 1,
    height: 195,
    width: null,
  },
  price: {},
  title: {
    color: '#3e3e3e',
    fontFamily: theme.fontPalanquinSemibold,
    fontSize: 18,
    lineHeight: 24,
    marginTop: 5,
  }
});

const TileItem = ({ children, data, ...props }) => (
  <Card style={styles.container}>
    <CardItem cardBody>
      <Picture data={data.picture} style={styles.picture} />
    </CardItem>
    <CardItem {...props}>
      <Text style={styles.title}>{data.name}</Text>
    </CardItem>
    {data.location || data.price
      ? <CardItem style={styles.content} {...props}>
          {data.location
            ? <Text style={styles.location}>{data.location}</Text>
            : null
          }
          {data.price
            ? <Text style={styles.price}>
                {`${formatPrice({ currency: 'PLN', value: data.price })}`}
              </Text>
            : null
          }
        </CardItem>
      : null
    }
    {children}
  </Card>
);

TileItem.propTile = {
  children: PropTypes.oneOfType([
    PropTypes.node,
    PropTypes.object,
  ]),
  data: PropTypes.shape({
    location: PropTypes.string,
    name: PropTypes.string.isRequired,
    picture: PropTypes.oneOfType([
      PropTypes.shape({}),
      PropTypes.string,
    ]),
    price: PropTypes.number,
    score: PropTypes.number,
  }).isRequired,
};

export default TileItem;
