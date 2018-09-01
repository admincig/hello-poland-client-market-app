import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Container, Content } from 'native-base';
import _cloneDeep from 'lodash/cloneDeep';
import _isNumber from 'lodash/isNumber';
import _isPlainObject from 'lodash/isPlainObject';
import Loader from '../../../component/loader/loader';
import Offline from '../../../component/offline';
import SightImages from './images';
import SightHeader from './header';
import SightOpeningHours from './opening-hours';
import SightDescription from './description';
import ContactInformation from '../../../component/ViewSection/ContactInformation';
import Location from '../../../component/ViewSection/Location';
import Tickets from '../../../component/ViewSection/Tickets';
import getContactProps from '../../../component/ViewSection/utils/contact';
import FloatingButton from './floating-button';
// import TicketModal from '../../../component/ticket-modal/ticket-modal';
import TicketModal from '../../../component/TicketModal';
import { styles } from './styles';

class SightEventsView extends Component {
  state = {
    modalVisible: false,
  };

  componentWillUpdate(nextProps) {
    const { sightEvent } = nextProps;

    if (sightEvent && sightEvent.name) {
      this.setHeaderTitle(sightEvent.name);
    }
  }

  componentDidMount() {
    this.fetchSightEventsItem();
  }

  componentWillUnmount() {
    const { clearItem } = this.props;

    clearItem();
  }

  fetchSightEventsItem = () => {
    const { params } = this.props.match;

    this.props.fetchItem({ id: params.id });
  };

  getLowestTicketPrice = (ticketPoolDefinitions) => {
    if (!ticketPoolDefinitions || !ticketPoolDefinitions.length) {
      return -1;
    }

    const ticketPoolDefinitionsCopy = _cloneDeep(ticketPoolDefinitions);
    const tickets = ticketPoolDefinitionsCopy
      .reduce((acc, { ticketDefinitions }) => ([...acc, ...ticketDefinitions]), []);

    const ticket = tickets.sort((a, b) => {
      if (a.price < b.price) {
        return -1;
      }

      if (a.price > b.price) {
        return 1;
      }

      return 0;
    })[0];

    if (!ticket || !_isNumber(ticket.price)) {
      return -1;
    }

    return ticket.price;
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

  handleTicketModalActionButtonPress = (sightEntry) => {
    const { addSightEntries, cartViewConfig, history } = this.props;

    addSightEntries(sightEntry);
    history.push(cartViewConfig.path);
  };

  openModal = () => {
    this.setState({
      modalVisible: true,
    });
  };

  closeModal = () => {
    this.setState({
      modalVisible: false,
    });
  };

  setHeaderTitle = (title) => {
    const { setTitle } = this.props;

    setTitle(title);
  };

  shouldComponentRender = (props) => {
    return _isPlainObject(props) && !!Object.keys(props).length;
  };

  render() {
    if (!this.shouldComponentRender(this.props.sightEvent)) {
      const { isConnected } = this.props;

      return isConnected ? <Loader /> : <Offline />;
    }
    const { sightEvent } = this.props;
    const { modalVisible } = this.state;
    const { mainImage } = sightEvent;

    console.log('SightEventsView', sightEvent.ticketPoolDefinitions);
    return (
      <Container>
        <Content contentContainerStyle={styles.content}>
          <SightImages
            images={sightEvent.images}
            mainImage={mainImage}
          />
          <SightHeader
            score={sightEvent.score}
            subtitle={sightEvent.lead}
            title={sightEvent.name}
          />
          <SightOpeningHours openingHours={sightEvent.openingHours} />
          <SightDescription description={sightEvent.description} />
          <Tickets ticketPoolDefinitions={sightEvent.ticketPoolDefinitions} />
          <Location location={sightEvent.location} />
          <ContactInformation fields={getContactProps(sightEvent)} />
        </Content>
        <FloatingButton
          onPress={() => this.openModal()}
          price={this.getLowestTicketPrice(sightEvent.ticketPoolDefinitions)}
        />
        <TicketModal
          // agreements={sightEvent.agreements}
          poolDefinitions={sightEvent.ticketPoolDefinitions}
          onSubmit={(cartItem) => this.handleTicketModalActionButtonPress(cartItem)}
          onClose={this.closeModal}
          sightEvent={{
            city: sightEvent.location ? sightEvent.location.city : '',
            id: sightEvent.id,
            name: sightEvent.name,
          }}
          visible={modalVisible}
        />
      </Container>
    );
  }
}

SightEventsView.propTypes = {
  addSightEntries: PropTypes.func.isRequired,
  cartViewConfig: PropTypes.shape({}).isRequired,
  clearItem: PropTypes.func.isRequired,
  fetchItem: PropTypes.func.isRequired,
  isConnected: PropTypes.bool,
  sightEvent: PropTypes.shape({}),
};

export default SightEventsView;
