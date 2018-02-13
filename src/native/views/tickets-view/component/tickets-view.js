import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Container, Content } from 'native-base';
import TicketDetails from '../../../component/ticket-details/ticket-details';
import Loader from '../../../component/loader/loader';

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
});

class TicketsView extends Component {
  componentWillMount() {
    const { fetchTicketItem, match } = this.props;
    const { params: { id }} = match;

    fetchTicketItem(id);
  }

  componentWillUnmount() {
    const { clearTicketItem } = this.props;

    clearTicketItem();
  }

  render() {
    const { ticket } = this.props;

    if (!Object.keys(ticket).length) {
      return <Loader />
    }

    return (
      <Container style={styles.container} >
        <Content contentContainerStyle={styles.content} >
          <TicketDetails ticket={ticket}/>
        </Content>
      </Container>
    );
  }
}

TicketsView.propTypes = {
  clearTicketItem: PropTypes.func.isRequired,
  fetchTicketItem: PropTypes.func.isRequired,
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
};

export default TicketsView;
