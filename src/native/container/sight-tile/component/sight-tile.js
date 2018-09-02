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

  getImageURI = (image) => {
    if (image && (image.qvq || image.original)) {
      return image.qvg || image.original;
    }

    return null
  };

  closeModal = () => {
    this.setState({
      modalVisible: false,
    });
  };

  getTicketDefinitionsAsCartEntries = (ticketDefinitions = [], date) => {
    return ticketDefinitions.map((ticketDefinition) => {
      const { id, name, price, quantity } = ticketDefinition;

      return {
        date,
        id,
        name,
        price,
        quantity,
      };
    });
  };

  getTicketModalEntries = (ticketPoolDefinitions) => {
    if (!ticketPoolDefinitions || ticketPoolDefinitions.length === 0) {
      return [];
    }

    if (ticketPoolDefinitions.length === 1) {
      const ticketDefinitions = ticketPoolDefinitions[0].ticketDefinitions;
      const date= ticketDefinitions[0].startDate;

      return this.getTicketDefinitionsAsCartEntries(ticketDefinitions, date);
    }

    return [];
  };

  handleBuyTicketPress = async (id) => {
    const { fetchSightEvent, requestData } = this.props;

    if (!requestData || requestData.id !== id) {
      fetchSightEvent(id);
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
      expanded,
      history,
      requestData,
      sight : { description, id, name, minPrice, mainImage },
      viewConfig: { path },
    } = this.props;

    const { modalVisible } = this.state;

    const price = priceToString(minPrice, { decimal: 0 });
    const imageURI = this.getImageURI(mainImage);

    return (
      <Card style={styles.card} >
        <CardItem cardBody>
          {imageURI ?
            <Image
              source={{uri: imageURI}}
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
        {requestData && requestData.id === id ?
          <TicketModal
            agreements={requestData.agreements}
            entries={this.getTicketModalEntries(requestData.ticketPoolDefinitions)}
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
  expanded: PropTypes.bool,
  fetchSightEvent: PropTypes.func.isRequired,
  requestData: PropTypes.shape({}),
  sight: PropTypes.shape({
    description: PropTypes.string,
    id: PropTypes.number,
    name: PropTypes.string,
    minPrice: PropTypes.number,
    mainImage: PropTypes.shape({}),
  }).isRequired,
  viewConfig: PropTypes.shape({}).isRequired,
  updateSightEntries: PropTypes.func.isRequired,
};

SightTile.defaultProps = {
  expanded: false,
};

export default SightTile;
