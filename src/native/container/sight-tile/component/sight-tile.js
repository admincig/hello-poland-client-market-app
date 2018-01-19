import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Card, CardItem, List, Text, Thumbnail } from 'native-base';
import { Link } from 'react-router-native';
import { priceToString } from "../../../../shared/utils/price";
import i18n from '../i18n/pl';
import HumongousButton from "../../../component/humongous-button";

const variables = {
  padding: 12,
  primaryColor: '#f92c4f',
  primaryFont: 'OpenSans',
  borderRadius: 8,
  secondaryFont: 'PalanquinDark_semibold',
};

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'column',
  },
  banner: {
    flex: 1,
    height: 195,
    width: null,
  },
  card: {
    borderRadius: variables.borderRadius,
    overflow: 'hidden',
  },
  description: {
    color: '#686868',
    fontFamily: variables.primaryFont,
  },
  header: {
    justifyContent: 'space-between',
  },
  heading: {
    color: '#3e3e3e',
    fontFamily: variables.secondaryFont,
    fontSize: 18,
  },
  price: {
    color: variables.primaryColor,
  },
});

class SightTile extends Component {
  render() {
    const {
      baseURL,
      expanded,
      sight : { description, id, name, minPrice, mainImage },
    } = this.props;

    const price = priceToString(minPrice, { decimal: 0 });

    return (
      <Card style={styles.card} >
        <CardItem cardBody>
          <Image
            source={{uri: `${baseURL}${mainImage}`}}
            style={styles.banner}
          />
        </CardItem>
        <CardItem style={styles.header} >
          <Text style={styles.heading}>{name}</Text>
          <Text style={[styles.heading, styles.price]}>
            {`${i18n.pricePrefix} ${price} zł`}
          </Text>
        </CardItem>
        {expanded && description && description.length ?
          <CardItem>
            <Text style={styles.description} >
              {`${description.substr(0, 255)}...`}
            </Text>
          </CardItem>
          :
          null
        }
        {expanded ?
          <CardItem style={styles.actions}>
            <HumongousButton
              noShadow
              text='Kup bilet'
            />
            <HumongousButton
              invertColors
              noShadow
              text='Dowiedz się więcej'
            />
          </CardItem>
          :
          null
        }
      </Card>
    );
  }
}

SightTile.propTypes = {
  baseURL: PropTypes.string.isRequired,
  expanded: PropTypes.bool,
  sight: PropTypes.shape({
    description: PropTypes.string,
    id: PropTypes.number,
    name: PropTypes.string,
    minPrice: PropTypes.number,
    mainImage: PropTypes.string,
  }).isRequired,
};

SightTile.defaultProps = {
  expanded: false,
};

export default SightTile;
