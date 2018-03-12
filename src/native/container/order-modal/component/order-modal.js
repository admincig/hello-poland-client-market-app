import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { ModalContainer, ModalContent, ModalHeader } from '../../../component/modal-view/index';
import BackButton from '../../back-button/back-button';
import HumongousButton from '../../../component/humongous-button';
import OrderAvailability from './availability/availability';
import OrderDetails from './details/details';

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
    flexGrow: 1,
    paddingBottom: 84,
  },
  header: {
    backgroundColor: variables.secondaryColor,
  },
});

class OrderModal extends Component {
  state = {
    isDetailsValid: false,
    step: 1,
    totalSteps: 2,
  };

  componentDidMount() {
    const {
      isAuthenticated,
      entries,
      order: { details },
      user
    } = this.props;

    const orderDetails = this.prepareDetails({
      isAuthenticated,
      details,
      user,
    });

    this.setDetails(orderDetails);
    this.setEntries(entries);
  }

  componentWillReceiveProps(nextProps) {
    const {
      isAuthenticated,
      order: { details },
      user
    } = nextProps;

    if (user && !details.email && !details.firstName && !details.lastName) {
      const orderDetails = this.prepareDetails({
        isAuthenticated,
        details,
        user,
      });

      this.setDetails(orderDetails);
    }
  }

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
    const { orderError } = this.props;
    let key = step >= totalSteps ? 'last' : 'next';

    if (step === 2 && orderError) {
      key = 'ticketsUnavailable';
    }

    return i18n.buttonLabel[key];
  };

  getDetailsFromUser = (user) => {
    const {
      email,
      firstName,
      lastName,
      location,
      phone,
    } = user;

    const {
      city,
      country,
    } = location || {};

    return {
      city,
      country,
      email,
      firstName,
      lastName,
      phone,
    };
  };

  getHeaderTitle = (step) => i18n.stepTitle[step] ? i18n.stepTitle[step] : '';

  getStepComponent = (step) => {
    let Component;

    switch (step) {
      case 1:
        const {
          isAuthenticated,
          order: { details }
        } = this.props;

        Component = (
          <OrderDetails
            details={details}
            hasLoginHelper={!isAuthenticated}
            onChangeText={(data) => this.setDetails(data)}
            onValidate={(isValid) => {
              this.handleDetailsValidation(isValid)
            }}
          />
        );

        break;
      case 2:
        const {
          order,
          orderError,
          orderHash,
          sendOrder,
        } = this.props;

        Component = (
          <OrderAvailability
            error={orderError}
            hash={orderHash}
            order={order}
            sendOrder={sendOrder}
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

    if (onActionButtonPress) {
      onActionButtonPress(data);
    }

    this.handleRequestClose();
  };

  handleButtonPress = (nextStep) => {
    const { totalSteps } = this.state;
    const { orderError } = this.props;
    const step = nextStep - 1;

    if (step === 2 && orderError) {
      this.handleRequestClose();
    } else if (nextStep > totalSteps) {
      this.handleActionButtonPress();
    } else {
      this.setStep(nextStep);
    }
  };

  handleDetailsValidation = (isDetailsValid) => this.setState({ isDetailsValid });

  handleRequestClose = () => {
    const { onRequestClose } = this.props;

    if (onRequestClose) {
      this.setStep(1);

      onRequestClose();
    }
  };

  isButtonDisabled = (step) => {
    const { isDetailsValid } = this.state;
    let isDisabled = false;

    if (step === 1 && !isDetailsValid) {
      isDisabled = true;
    }

    return isDisabled;
  };

  prepareDetails = ({ isAuthenticated, details, user}) => {
    if (isAuthenticated && user && !Object.keys(details).length) {
      return this.getDetailsFromUser(user);
    }

    return details;
  };

  setDetails = (details) => {
    const { updateDetails } = this.props;

    updateDetails(details);
  };

  setEntries = (entries) => {
    const { updateEntries } = this.props;

    updateEntries(entries);
  };

  setStep = (step) => this.setState({ step });

  render() {
    const {
      ...rest
    } = this.props;

    const {
      step,
    } = this.state;

    const title = this.getHeaderTitle(step);

    return (
      <ModalContainer
        style={styles.container}
        {...rest}
        onRequestClose={() => this.handleRequestClose()}
      >
        <ModalHeader
          leftComponent={this.getBackButtonComponent(step)}
          onClosePress={() => this.handleRequestClose()}
          style={styles.header}
          title={title}
        />
        <ModalContent style={styles.content} >
          {this.getStepComponent(step)}
        </ModalContent>
        <HumongousButton
          disabled={this.isButtonDisabled(step)}
          float
          onPress={() => this.handleButtonPress(step + 1)}
          text={this.getButtonLabel(step)}
        />
      </ModalContainer>
    );
  }
}

OrderModal.propTypes = {
  isAuthenticated: PropTypes.bool.isRequired,
  order: PropTypes.shape({}).isRequired,
  orderError: PropTypes.shape({}),
  orderHash: PropTypes.string,
  sendOrder: PropTypes.func.isRequired,
  updateDetails: PropTypes.func.isRequired,
  updateEntries: PropTypes.func.isRequired,
  user: PropTypes.shape({}),
};

OrderModal.defaultProps = {
  orderError: {},
  orderHash: '',
  user: {},
};

export default OrderModal;
