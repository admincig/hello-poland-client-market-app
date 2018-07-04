import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Card, CardItem, List, Text, Thumbnail } from 'native-base';
import TicketModal from '../../../component/ticket-modal/ticket-modal';
import { priceToString } from "../../../../shared/utils/price";
import { parseURL } from '../../../../shared/utils/router';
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
    flex: 1,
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
    lineHeight: 24,
    marginTop: 5,
  },
  price: {
    color: variables.primaryColor,
    paddingLeft: 15,
  },
  title: {
    flexShrink: 1,
  },
});

class SightTile extends Component {
  state = {
    modalVisible: false,
    sight: {}
  };

  closeModal = () => {
    this.setState({
      modalVisible: false,
    });
  };

  handleBuyTicketPress = async (id) => {
    const { fetchSight, requestData } = this.props;

    if (!requestData || requestData.id !== id) {
      fetchSight(id);
    }

    this.setState({
      modalVisible: true,
    });
  };

  handleTicketModalActionButtonPress = (sightEntry) => {
    const { updateSightEntries } = this.props;
    const { ticket } = this.state;

    updateSightEntries(ticket, sightEntry);
  };

  render() {
    const {
      baseURL,
      expanded,
      history,
      requestData,
      sight : { description, id, name, minPrice, mainImage },
      viewConfig: { path },
    } = this.props;

    const { modalVisible } = this.state;

    const price = priceToString(minPrice, { decimal: 0 });

    // console.log('price', typeof price, price, Number.isNaN(price));
    return (
      <Card style={styles.card} >
        <CardItem cardBody>
          {mainImage ?
            <Image
              source={{uri: mainImage.ImageURL}}
              style={styles.banner}
            />
            :
            <View style={styles.banner} />
          }
        </CardItem>
        <CardItem style={styles.header} >
          <Text style={[styles.heading, styles.title]}>{name}</Text>
          {!Number.isNaN(price) ?
            <Text style={[styles.heading, styles.price]}>
              {`${i18n.pricePrefix} ${price} zł`}
            </Text>
            :
            null
          }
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
              invertColors
              noShadow
              onPress={() => history.push(parseURL(path, { id }))}
              text={i18n.learnMore}
            />
            <HumongousButton
              noShadow
              onPress={() => this.handleBuyTicketPress(id)}
              text={i18n.buyTicket}
            />
          </CardItem>
          :
          null
        }
        {requestData.id === id ?
          <TicketModal
            agreements={requestData.agreements}
            entries={requestData.tickets}
            onActionButtonPress={(sightEntry) => this.handleTicketModalActionButtonPress(sightEntry)}
            onRequestClose={() => this.closeModal()}
            sight={{
              city: requestData.location ? requestData.location.city : '',
              id: requestData.id,
              name: requestData.name,
            }}
            visible={modalVisible && requestData.id === id}
          />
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
  fetchSight: PropTypes.func.isRequired,
  requestData: PropTypes.shape({}),
  sight: PropTypes.shape({
    description: PropTypes.string,
    id: PropTypes.number,
    name: PropTypes.string,
    minPrice: PropTypes.number,
    mainImage: PropTypes.shape({
      ImageUrl: PropTypes.string,
    }),
  }).isRequired,
  viewConfig: PropTypes.shape({}).isRequired,
  updateSightEntries: PropTypes.func.isRequired,
};

SightTile.defaultProps = {
  expanded: false,
};

export default SightTile;
