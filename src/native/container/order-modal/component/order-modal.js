import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { ModalContainer, ModalContent, ModalHeader } from '../../../component/modal-view/index';
import BackButton from '../../back-button/back-button';
import HumongousButton from '../../../component/humongous-button';
import OrderAvailability from './availability/availability';
import OrderDetails from './details/details';
import OrderSummary from './summary/summary';
import OrderPayment from "./payment/payment";
import i18n from '../i18n/pl';
import { PAYMENT_STATUS } from './enums';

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
    const { orderHash } = this.props;
    const {
      orderError,
      orderHash: nextOrderHash
    } = nextProps;
    const { step } = this.state;

    if (!orderHash && nextOrderHash) {
      this.setStep(step + 1);
    } else if (!orderHash && orderError) {
      this.setStep(step + 2);
    }

    if (orderError) {
      this.setState({ orderError });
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

    const {
      cart,
      isAuthenticated,
      order,
      orderHash,
      p24Config,
      sendOrder,
    } = this.props;

    const { orderError } = this.state;

    switch (step) {
      case 1:
        const { details } = order;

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
        Component = (
          <OrderAvailability
            order={order}
            sendOrder={sendOrder}
          />
        );

        break;
      case 3:
        Component = (
          <OrderPayment
            cart={cart}
            hash={orderHash}
            onStatusChange={this.handlePaymentStatusChange}
            order={order}
            p24Config={p24Config}
          />
        );

        break;
      case 4:
        Component = (
          <OrderSummary error={orderError} />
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
    const step = nextStep - 1;

    if (step === 2 || step === 3) {
      this.handleRequestClose();
    } else if (nextStep > totalSteps) {
      this.handleActionButtonPress();
    } else {
      this.setStep(nextStep);
    }
  };

  handleDetailsValidation = (isDetailsValid) => this.setState({ isDetailsValid });

  handleRequestClose = () => {
    const { onRequestClose, sendOrderCancel } = this.props;

    if (onRequestClose) {
      this.setStep(1);

      sendOrderCancel();
      onRequestClose();
    }
  };

  handlePaymentStatusChange = (status, error) => {
    const { step } = this.state;

    let state = {
      step: step + 1,
    };

    if (status === PAYMENT_STATUS.ERROR) {
      state.orderError = {
        message: error,
        status: 500,
      };

      this.setState({ ...state });
    } else if (status === PAYMENT_STATUS.CANCELED) {
      this.handleRequestClose();
    } else if (status === PAYMENT_STATUS.SUCCESS) {
      this.setState({ ...state });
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
    if (isAuthenticated && !Object.keys(details).length) {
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
          // leftComponent={this.getBackButtonComponent(step)}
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
  cart: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  order: PropTypes.shape({}).isRequired,
  orderError: PropTypes.shape({}),
  orderHash: PropTypes.string,
  p24Config: PropTypes.shape({}).isRequired,
  sendOrder: PropTypes.func.isRequired,
  sendOrderCancel: PropTypes.func.isRequired,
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
