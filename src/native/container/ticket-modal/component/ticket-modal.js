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
    this.mapPropsToState(nextProps);
  }

  componentWillMount() {
    this.mapPropsToState(this.props);
  }

  addToCart = () => {
    const { addTickets } = this.props;
    const { data } = this.state;
    console.log('added to cart', this.state.data);

    debugger;
    addTickets(data);

    this.handleRequestClose();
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

  getDate = (entries) => {
    const date = this.getISODate(entries);

    return moment(date).format('DD MMMM YYYY');
  };

  getISODate = (entries) => {
    let date = (new Date()).toISOString();

    if (entries && entries[0].date) {
      date = entries[0].date;
    }

    return date;
  };

  getLocation = (sight) => {
    const city = sight.city ? `, ${sight.city}` : '';

    return `${sight.name}${city}`;
  };

  getStepComponent = (step) => {
    const { data: { entries } } = this.state;
    let Component;

    switch (step) {
      case 1:
        Component = (
          <Calendar
            markedDate={this.getISODate(entries)}
            onDaySelect={(date) => this.handleDateChange(date)}
          />
        );
        break;
      case 2:
        Component = (
          <Picker
            onEntryChange={(entry) => this.handleEntryChange(entry)}
            entries={entries}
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

  handleDateChange = (date) => {
    const { data: { entries: prevEntries } } = this.state;

    debugger;
    if (prevEntries) {
      const entries = prevEntries.map((entry) => ({
        ...entry,
        date,
      }));

      this.setStateData({
        entries,
      });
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

  handleEntryChange = (entry) => {
    const { data } = this.state;
    const { entries: prevEntries } = data;
    const entryIndex = prevEntries.findIndex((item) => item.id === entry.id);

    const entries = [
      ...prevEntries.slice(0, entryIndex),
      {
        ...prevEntries[entryIndex],
        ...entry,
      },
      ...prevEntries.slice(entryIndex + 1, prevEntries.length)
    ];

    this.setStateData({
      entries,
    });
  };

  mapPropsToState = (props) => {
    const { sight, entries } = props;

    this.setStateData({
      ...sight,
      entries,
    });
  };

  setStateData = (nextData) => {
    const { data } = this.state;

    this.setState({
      data: {
        ...data,
        ...nextData,
      },
    });
  };

  setStep = (step) => this.setState({ step });

  render() {
    const {
      sight,
      ...rest
    } = this.props;

    const {
      data: { entries },
      step,
    } = this.state;

    moment.locale('pl');

    const date = step !== 1 ? this.getDate(entries) : '';
    const location = this.getLocation(sight);

    return (
      <ModalContainer
        style={styles.container}
        {...rest}
        onRequestClose={() => this.handleRequestClose()}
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
          text={this.getButtonLabel(step)}
        />
      </ModalContainer>
    );
  }
};

TicketSelectModal.propTypes = {
  addTickets: PropTypes.func.isRequired,
  sight: PropTypes.shape({
    city: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
  }).isRequired,
  entries: PropTypes.arrayOf(PropTypes.shape({
    date: PropTypes.string,
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number,
  })).isRequired,
  visible: PropTypes.bool,
};

TicketSelectModal.defaultProps = {
  visible: false,
};
