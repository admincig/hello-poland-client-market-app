import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Container, Content, Text } from 'native-base';
import TicketDetails from '../../../component/ticket-details/ticket-details';
import Loader from '../../../component/loader/loader';
import Offline from '../../../component/offline';
import CardSwipe from '../../../component/card-swipe'
import { getImageAsBase64 } from '../../../../shared/utils/barcode';

const variables = {
  backgroundColor: '#fcfcfc',
  padding: 12,
  primaryColor: '#f92c4f',
  secondaryColor: '#3e3e3e',
  secondaryFont: 'PalanquinDark_semibold',
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: variables.padding,
    paddingVertical: 1.5 * variables.padding,
  },
  counter: {
    alignSelf: 'center',
    backgroundColor: variables.primaryColor,
    borderRadius: 16,
    color: '#fff',
    fontFamily: variables.secondaryFont,
    marginBottom: 15,
    overflow: 'hidden',
    paddingHorizontal: 14,
    paddingBottom: 2,
    textAlign: 'center',
  }
});

class TicketsView extends Component {
  state = {
    mappedEntries: [],
    selectedEntry: 0,
    totalEntries: 0,
  };

  componentDidMount() {
    const { fetchTicketItem, isAuthenticated, isConnected, match } = this.props;
    const { params: { id }} = match;

    if (isAuthenticated) {
      if (isConnected) {
        fetchTicketItem(id);
      }
    } else {
      this.handleAuthRedirect();
    }
  }

  componentDidUpdate() {
    const { mappedEntries } = this.state;
    const { barcodes, ticket, isConnected } = this.props;

    if (!mappedEntries.length && Object.keys(ticket).length) {
      const { entries } = ticket;

      this.mapEntriesToState(entries);

      if (isConnected) {
        this.fetchTicketBarcodes(ticket, barcodes);
      }
    }
  }

  fetchTicketBarcodes = ({ entries, id }, barcodes) => {
    entries.reduce((acc, { numbers }) => {
      return [
        ...acc,
        ...numbers.filter((number) => !barcodes.some(({ value }) => value === number)),
      ];
    }, []).forEach((number) => this.persistBarcode(id, number));
  };

  getBarcodeByEntryValue = (barcodes, value) => {
    return barcodes.find(({ value: barcodeValue }) => barcodeValue === value) || {};
  };

  handleAuthRedirect = () => {
    const { history, loginViewConfig, ticketsListConfig } = this.props;

    history.push(`${loginViewConfig.path}?redirect=${ticketsListConfig.path}`);
  };

  handleCardChange = (selectedEntry) => this.setState({ selectedEntry });

  mapEntriesToState = (entries) => {
    const result = entries.map((entry) => {
      if (entry.numbers.length) {
        return entry.numbers.map((value) => ({
          name: entry.name,
          value,
        }));
      }

      return {
        name: entry.name,
        value: '',
      }
    });

    const mappedEntries = [].concat(...result);

    this.setState({
      mappedEntries,
      totalEntries: mappedEntries.length,
    });
  };

  persistBarcode = async (ticketId, value) => {
    const { setBarcode } = this.props;

    const data = await getImageAsBase64(value, 160);

    if (data && data.length) {
      setBarcode({
        data,
        value,
        ticketId,
      });
    }
  };

  render() {
    const { mappedEntries, selectedEntry, totalEntries } = this.state;
    const { barcodes, isConnected, ticket } = this.props;

    if (!Object.keys(ticket).length) {
      return isConnected ? <Loader /> : <Offline />;
    }

    return (
      <Container style={styles.container} >
        <Content contentContainerStyle={styles.content} >
          <View>
            <Text style={styles.counter}>{`${selectedEntry+1} / ${totalEntries}`}</Text>
            <CardSwipe
              dataSource={mappedEntries}
              onChange={(selectedItem) => this.handleCardChange(selectedItem)}
              renderItem={(entry) => {
                return (
                  <TicketDetails
                    barcode={this.getBarcodeByEntryValue(barcodes, entry.value)}
                    entry={entry}
                    ticket={ticket}
                  />
                )
              }}
            />
          </View>
        </Content>
      </Container>
    );
  }
}

TicketsView.propTypes = {
  barcodes: PropTypes.arrayOf(PropTypes.shape({
    data: PropTypes.string,
    ticketId: PropTypes.number,
    value: PropTypes.string,
  })).isRequired,
  fetchTicketItem: PropTypes.func.isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  isConnected: PropTypes.bool,
  loginViewConfig: PropTypes.shape({}).isRequired,
  setBarcode: PropTypes.func.isRequired,
  ticket: PropTypes.shape({
    id: PropTypes.number,
    buyer: PropTypes.string,
    date: PropTypes.string,
    entries: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string,
      numbers: PropTypes.arrayOf(PropTypes.string),
      quantity: PropTypes.number,
    })),
    sight: PropTypes.shape({
      id: PropTypes.number,
      city: PropTypes.string,
      name: PropTypes.string,
    }),
  }).isRequired,
  ticketsListConfig: PropTypes.shape({}).isRequired,
};

export default TicketsView;
