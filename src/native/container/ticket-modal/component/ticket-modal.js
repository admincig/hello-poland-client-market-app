import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Platform, StyleSheet, View } from 'react-native';
import { Card, Text } from 'native-base';
import moment from 'moment';
import 'moment/locale/pl';
import { ModalContainer, ModalContent, ModalHeader } from '../../../component/modal-view/index';
import HumongousButton from '../../../component/humongous-button';
import BackButton from '../../back-button/back-button';
import Calendar from './calendar';
import Details from './details';
import Picker from './picker';
import i18n from '../i18n/pl';

const variables = {
  backgroundColor: '#fcfcfc',
  padding: 24,
  primaryColor: '#f92c4f',
  secondaryColor: '#fff',
  secondaryFont: 'PalanquinDark_semibold',
};

const styles = StyleSheet.create({
  button: {
    fontFamily: variables.secondaryFont,
    fontSize: 18,
    lineHeight: Platform.OS === 'ios' ? 22 : 16,
    paddingTop: Platform.OS === 'ios' ? 6 : 0,
  },
  container: {
    backgroundColor: variables.backgroundColor,
  },
  content: {
    paddingBottom: 74,
  },
  header: {
    backgroundColor: variables.secondaryColor,
  },
});

export default class TicketSelectModal extends Component {
  state = {
    data: {},
    step: 1,
    totalSteps: 2,
  };

  componentWillReceiveProps(nextProps) {
    this.updateStateFromProps(nextProps);
  }

  componentDidMount() {
    this.updateStateFromProps(this.props);
  }

  addToCart = () => {
    console.log('added to cart', this.state.data);
  };

  getBackButtonComponent = (step) => {
    const Component = (
      <BackButton
        onPress={() => this.setStep(step - 1)}
      />
    );

    return step > 1 ? Component : <View />;
  };

  getButtonLabel = (step) => {
    const { totalSteps } = this.state;
    const key = step >= totalSteps ? 'last' : 'next';

    return i18n.buttonLabel[key];
  };

  getStepComponent = (step) => {
    const { data: { tickets } } = this.state;
    let Component;

    switch (step) {
      case 1:
        Component = (
          <Calendar
            onDaySelect={(date) => this.setStateData({ date })}
          />
        );
        break;
      case 2:
        Component = (
          <Picker
            onTicketChange={(ticket) => this.handleTicketChange(ticket)}
            tickets={tickets}
          />
        );
        break;
      default:
        Component = null;
    }

    return Component;
  };

  handleButtonClick = (nextStep) => {
    const { totalSteps } = this.state;

    if (nextStep > totalSteps) {
      this.addToCart();
    } else {
      this.setStep(nextStep);
    }
  };

  handleRequestClose = () => {
    const { onRequestClose } = this.props;

    if (onRequestClose) {
      this.setStateData({});
      this.setStep(1);

      onRequestClose();
    }
  };

  handleTicketChange = (ticket) => {
    const { data } = this.state;
    const { tickets: prevTickets } = data;
    const ticketIndex = prevTickets.findIndex((item) => item.id === ticket.id);

    const tickets = [
      ...prevTickets.slice(0, ticketIndex),
      {
        ...prevTickets[ticketIndex],
        ...ticket,
      },
      ...prevTickets.slice(ticketIndex + 1, prevTickets.length)
    ];

    this.setStateData({
      tickets,
    });
  };

  setStateData = (nextData) => {
    const { data } = this.state;

    this.setState({
      data: {
        ...data,
        ...nextData,
      }
    });
  };

  setStep = (step) => this.setState({ step });

  updateStateFromProps = (props) => {
    const { city, sightId, sightName, tickets } = props;

    this.setStateData({
      city,
      sightId,
      sightName,
      tickets,
    });
  };

  render() {
    const {
      city,
      sightName,
      ...rest
    } = this.props;

    const {
      data,
      step,
    } = this.state;

    moment.locale('pl');

    const date = step !== 1 && data.date ? moment(data.date).format('DD MMMM YYYY') : '';
    const location = `${sightName}${city ? ', ' + city : ''}`;

    return (
      <ModalContainer
        style={styles.container}
        {...rest}
        onClosePress={() => this.handleRequestClose()}
      >
        <ModalHeader
          leftComponent={this.getBackButtonComponent(step)}
          noBorder
          noShadow
          onClosePress={() => this.handleRequestClose()}
          style={styles.header}
        />
        <ModalContent style={styles.content} >
          <Details
            date={date}
            location={location}
            title={i18n.title[step]}
          />
          {this.getStepComponent(step)}
        </ModalContent>
        <HumongousButton
          float
          onPress={() => this.handleButtonClick(step + 1)}
        >
          <Text style={styles.button}>{this.getButtonLabel(step)}</Text>
        </HumongousButton>
      </ModalContainer>
    );
  }
};

TicketSelectModal.propTypes = {
  city: PropTypes.string.isRequired,
  sightId: PropTypes.number.isRequired,
  sightName: PropTypes.string.isRequired,
  tickets: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  visible: PropTypes.bool,
};

TicketSelectModal.defaultProps = {
  visible: false,
};
