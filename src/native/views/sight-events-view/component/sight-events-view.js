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
import TicketModal from '../../../component/ticket-modal/ticket-modal';
import { styles } from './styles';

class SightEventsView extends Component {
  state = {
    modalVisible: false,
  };

  componentWillMount() {
    this.fetchSightEvent();
  }

  componentWillUpdate(nextProps) {
    const { sightEvent } = nextProps;

    if (sightEvent && sightEvent.name) {
      this.setHeaderTitle(sightEvent.name);
    }
  }

  componentWillUnmount() {
    const { clearItem } = this.props;

    clearItem();
  }

  fetchSightEvent = () => {
    const { fetchItem, match } = this.props;
    const { params } = match;

    fetchItem(params.id);
  };

  getLowestTicketPrice = (sightEvents) => {
    return 1;

    if (!sightEvents || !sightEvents.length) {
      return -1;
    }

    const sightEventsCopy = _cloneDeep(sightEvents);
    const tickets = sightEventsCopy.reduce((acc, { tickets }) => ([...acc, ...tickets]), []);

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
          price={this.getLowestTicketPrice([sightEvent])}
        />
        <TicketModal
          agreements={sightEvent.agreements}
          entries={sightEvent.ticketPoolDefinitions[0].ticketDefinitions || []}
          onActionButtonPress={(sightEntry) => this.handleTicketModalActionButtonPress(sightEntry)}
          onRequestClose={() => this.closeModal()}
          sight={{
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
