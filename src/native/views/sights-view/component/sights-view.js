import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Container, Content } from 'native-base';
import _cloneDeep from 'lodash/cloneDeep';
import _isNumber from 'lodash/isNumber';
import Loader from '../../../component/loader/loader';
import Offline from '../../../component/offline';
import SightImages from './images';
import SightHeader from './header';
import SightOpeningHours from './opening-hours';
import SightDescription from './description';
import SightEvents from './events';
import SightLocation from './location';
import SightContact from './contact';
import FloatingButton from './floating-button';
import TicketModal from '../../../component/ticket-modal/ticket-modal';
import { styles } from './styles';

class SightView extends Component {
  state = {
    modalVisible: false,
  };

  componentWillMount() {
    this.fetchSight();
  }

  componentWillUpdate(nextProps) {
    const { sight } = nextProps;

    if (sight && sight.name) {
      this.setHeaderTitle(sight.name);
    }
  }

  componentWillUnmount() {
    const { clearItem } = this.props;

    clearItem();
  }

  fetchSight = () => {
    const { fetchItem, match } = this.props;
    const { params } = match;

    fetchItem(params.id);
  };

  getLowestTicketPrice = (sightEvents) => {
    if (!sightEvents || !sightEvents.length) {
      return -1;
    }

    debugger;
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

  isReady = (data) => {
    return !!Object.keys(data).length;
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

  render() {
    const { isConnected, sight } = this.props;
    const { modalVisible } = this.state;

    if (!this.isReady(sight)) {
      return isConnected ? <Loader /> : <Offline />;
    }

    const { email, mainImage, phone, sightEvents, website } = sight;
    const contact = {
      email,
      phone,
      website,
    };

    return (
      <Container>
        <Content contentContainerStyle={styles.content}>
          <SightImages
            images={sight.images}
            mainImage={mainImage}
          />
          <SightHeader
            score={sight.score}
            subtitle={sight.lead}
            title={sight.name}
          />
          <SightOpeningHours openingHours={sight.openingHours} />
          <SightDescription description={sight.description} />
          <SightEvents events={sightEvents} />
          {sight.location
            ? <SightLocation location={sight.location} />
            : null
          }
          {email && phone
            ? <SightContact contact={contact} />
            : null
          }
        </Content>
        <FloatingButton
          onPress={() => this.openModal()}
          price={this.getLowestTicketPrice(sightEvents)}
        />
        <TicketModal
          agreements={sight.agreements}
          entries={sightEvents[0].tickets || []}
          onActionButtonPress={(sightEntry) => this.handleTicketModalActionButtonPress(sightEntry)}
          onRequestClose={() => this.closeModal()}
          sight={{
            city: sight.location ? sight.location.city : '',
            id: sight.id,
            name: sight.name,
          }}
          visible={modalVisible}
        />
      </Container>
    );
  }
}

SightView.propTypes = {
  addSightEntries: PropTypes.func.isRequired,
  cartViewConfig: PropTypes.shape({}).isRequired,
  clearItem: PropTypes.func.isRequired,
  fetchItem: PropTypes.func.isRequired,
  isConnected: PropTypes.bool,
  sight: PropTypes.shape({}).isRequired,
};

export default SightView;
