import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Card } from 'native-base';
import moment from 'moment';
import 'moment/locale/pl';
import { ModalContainer, ModalContent, ModalHeader } from '../modal-view/index';
import HumongousButton from '../humongous-button';
import BackButton from '../../container/back-button/back-button';
import ValidationMessage from '../validation-message';
import Agreements from './agreements';
import Calendar from './calendar';
import Details from './details';
import Picker from './picker';
import i18n from './i18n/pl';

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
    agreements: [],
    data: {},
    step: 1,
    totalSteps: 2,
  };

  componentWillReceiveProps(nextProps) {
    this.mapPropsToState(nextProps);
    this.setPredefinedStep();
  }

  componentWillMount() {
    this.mapPropsToState(this.props);
    this.setPredefinedStep();
  }

  getBackButtonComponent = (step) => {
    const Component = (
      <BackButton
        onPress={() => this.setStep(step - 1)}
      />
    );

    const hasButton = !this.isPredefinedDate() && step > 1;

    return hasButton ? Component : <View />;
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

    if (entries && entries[0] && entries[0].date) {
      date = entries[0].date;
    }

    return moment(date).hour(1).minute(0).second(0).format();
  };

  getLocation = (sight) => {
    const city = sight.city ? `, ${sight.city}` : '';

    return city.length ? `${sight.name}${city}` : '';
  };

  getStepComponent = (step) => {
    const { data: { entries } } = this.state;
    let Component;

    // debugger;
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

  handleActionButtonPress = () => {
    const { onActionButtonPress } = this.props;
    const { data } = this.state;

    if (data.entries.some(({ date }) => date === null)) {
      const date = data.entries.find(({ date }) => date !== null).date;

      this.handleDateChange(date, this.handleActionButtonPress);
      return new Error('Some dates are null');
    }

    onActionButtonPress(data);

    this.handleRequestClose();
  };

  handleAgreementChange = (vo) => {
    const { agreements: prevAgreements } = this.state;
    const agreements = [...prevAgreements];
    const agreementIndex = agreements.findIndex((item) => item.key === vo.key);

    if (agreementIndex !== -1) {
      agreements[agreementIndex].value = vo.value;
    } else {
      agreements.push(vo);
    }

    this.setState({ agreements });
  };

  handleButtonPress = (nextStep) => {
    const { totalSteps } = this.state;

    if (nextStep > totalSteps) {
      this.handleActionButtonPress();
    } else {
      this.setStep(nextStep);
    }
  };

  handleDateChange = (date, callback) => {
    const { data: { entries: prevEntries } } = this.state;

    if (prevEntries) {
      const entries = prevEntries.map((entry) => ({
        ...entry,
        date,
      }));

      this.setStateData({
        entries,
      }, callback);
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

  hasCheckedAgreements = (agreements) => agreements && agreements.every(({ value }) => value === true);

  hasSelectedTickets = (entries) => entries && entries.some(({ quantity }) => quantity > 0);

  isActionButtonDisabled = () => {
    const {
      agreements,
      data: { entries },
      step,
      totalSteps
    } = this.state;

    const isLastStep = step === totalSteps;
    const hasCheckedAgreements = this.hasCheckedAgreements(agreements);
    const hasSelectedTickets = this.hasSelectedTickets(entries);

    return isLastStep && !(hasCheckedAgreements && hasSelectedTickets);
  };

  isPredefinedDate = () => {
    const { entries } = this.props;

    return entries && entries.some(({ predefinedDate }) => predefinedDate === true);
  };

  mapPropsToState = (props) => {
    const { agreements: propAgreements, sight, entries } = props;

    const agreements = propAgreements && propAgreements.map((item, index) => ({ key: index })) || [];

    // debugger;
    this.setState({
      agreements,
      data: {
        ...sight,
        entries,
      },
    });
  };

  setPredefinedStep = () => {
    const { step, totalSteps } = this.state;

    if (this.isPredefinedDate() && step < totalSteps) {
      this.setStep(step + 1);
    }
  };

  setStateData = (nextData, callback = () => {}) => {
    const { data } = this.state;

    this.setState({
      data: {
        ...data,
        ...nextData,
      },
    }, callback);
  };

  setStep = (step) => this.setState({ step });

  render() {
    const {
      agreements,
      sight,
      ...rest
    } = this.props;

    const {
      agreements: checkedAgreements,
      data: { entries },
      step,
      totalSteps,
    } = this.state;

    moment.locale('pl');

    const date = step !== 1 ? this.getDate(entries) : '';
    const location = this.getLocation(sight);

    console.log('TicketModal', this.state);
    // debugger;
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
          {agreements && agreements.length && step === totalSteps ?
            <Agreements
              items={agreements}
              onChange={(key, value) => this.handleAgreementChange({ key, value })}
            />
            :
            null
          }
          {step === totalSteps && !this.hasCheckedAgreements(checkedAgreements) ?
            <ValidationMessage
              error
              text={i18n.chceckAgreements}
              style={{ paddingHorizontal: 12 }}
            />
            :
            null
          }
        </ModalContent>
        <HumongousButton
          disabled={this.isActionButtonDisabled()}
          float
          onPress={() => this.handleButtonPress(step + 1)}
          text={this.getButtonLabel(step)}
        />
      </ModalContainer>
    );
  }
};

TicketSelectModal.propTypes = {
  agreements: PropTypes.arrayOf(PropTypes.shape({})),
  entries: PropTypes.arrayOf(PropTypes.shape({
    date: PropTypes.string,
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number,
  })),
  onActionButtonPress: PropTypes.func,
  sight: PropTypes.shape({
    city: PropTypes.string,
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
  }).isRequired,
  visible: PropTypes.bool,
};

TicketSelectModal.defaultProps = {
  agreements: [],
  entries: [],
  onActionButtonPress: () => {},
  visible: false,
};
