import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Container, Content } from 'native-base';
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
    backgroundColor: '#fcfcfc',
  },
  content: {
    flexGrow: 1,
    paddingTop: 1.5 * variables.padding,
    paddingHorizontal: variables.padding,
    paddingBottom: 80,
  },
  header: {
    backgroundColor: variables.secondaryColor,
  },
});

class OrderView extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isDetailsValid: false,
      step: 1,
      totalSteps: 4,
    };
  }

  componentDidMount() {
    const {
      isAuthenticated,
      entries,
      order: { details },
      profile
    } = this.props;

    const orderDetails = this.prepareDetails({ isAuthenticated, details, profile });

    this.setDetails(orderDetails);
    this.setEntries(entries);

    this.setHeaderTitle(i18n.stepTitle[1]);
  }

  componentWillReceiveProps(nextProps) {
    const { transaction } = this.props;
    const {
      orderError,
      transaction: nextTransaction
    } = nextProps;
    const { step } = this.state;

    if (!Object.keys(transaction).length && Object.keys(nextTransaction).length) {
      this.setStep(step + 1);
    } else if (!Object.keys(transaction).length && orderError) {
      this.setStep(step + 2);
    }

    if (orderError) {
      this.setState({ orderError });
    }
  }

  componentWillUnmount() {
    const { sendOrderCancel } = this.props;

    sendOrderCancel();
  }

  clearStore = () => {
    const { clearTransaction, clearOrder, clearSightEntries } = this.props;
    const { orderStatus } = this.state;

    if (orderStatus === PAYMENT_STATUS.SUCCESS) {
      clearOrder();
      clearSightEntries();
    } else {
      clearTransaction();
    }
  };

  getButtonLabel = (step) => {
    const { totalSteps, orderError } = this.state;
    const { isAuthenticated } = this.props;
    let key = step >= totalSteps ? 'tickets' : 'next';

    if (step === 1) {
      key = 'pay';
    }

    if (step >= totalSteps) {
      if (!!orderError) {
        key = 'error';
      } else if (!isAuthenticated) {
        key = 'login';
      }
    }

    return i18n.buttonLabel[key];
  };

  getDetailsFromUser = (profile) => {
    const {
      email,
      firstName,
      lastName,
      location,
      phone,
    } = profile;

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

  getStepComponent = (step) => {
    let Component;

    const {
      isAuthenticated,
      order,
      transaction,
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
            isAuthenticated={isAuthenticated}
            onChangeText={(data) => this.setDetails(data)}
            onMount={this.clearStore}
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
            transaction={transaction}
            onStatusChange={this.handlePaymentStatusChange}
            order={order}
            p24Config={p24Config}
          />
        );

        break;
      case 4:
        Component = (
          <OrderSummary
            isAuthenticated={isAuthenticated}
            error={orderError}
            onMount={this.clearStore}
          />
        );

        break;
      default:
        Component = null;
    }

    return Component;
  };

  handleActionButtonPress = () => {
    const { orderError } = this.state;

    if (!!orderError) {
      this.handleOrderError();
    } else {
      this.handleOrderSuccess();
    }
  };

  handleButtonPress = (nextStep) => {
    const { totalSteps } = this.state;

    if (nextStep > totalSteps) {
      this.handleActionButtonPress();
    } else {
      this.setStep(nextStep);
    }
  };

  handleDetailsValidation = (isDetailsValid) => this.setState({ isDetailsValid });

  handleOrderError = () => {
    const { history, cartViewConfig } = this.props;

    history.push(cartViewConfig.path);
  };

  handleOrderSuccess = () => {
    const { accountViewConfig, history, isAuthenticated, ticketsListConfig } = this.props;
    const path = isAuthenticated ? ticketsListConfig.path : accountViewConfig.path;

    history.push(path);
  };

  handlePaymentStatusChange = (status, error) => {
    const { step } = this.state;

    let state = {
      orderStatus: status,
      step: step + 1,
    };

    if (status === PAYMENT_STATUS.ERROR) {
      state.orderError = {
        message: error,
        status: 500,
      };
    } else if (status === PAYMENT_STATUS.CANCELED) {
      state.step = 1;
    }

    this.setState({ ...state });
  };

  isButtonDisabled = (step) => {
    const { isDetailsValid } = this.state;
    let isDisabled = false;

    if (step === 1 && !isDetailsValid) {
      isDisabled = true;
    }

    return isDisabled;
  };

  prepareDetails = ({ isAuthenticated, details, profile}) => {
    if (profile && isAuthenticated && !Object.keys(details).length) {
      return this.getDetailsFromUser(profile);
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

  setHeaderTitle = (title) => {
    const { setTitle } = this.props;

    setTitle(title);
  };

  setStep = (step) => this.setState({ step });

  render() {
    const {
      step,
      totalSteps,
    } = this.state;

    return (
      <Container style={styles.container} >
        <Content contentContainerStyle={styles.content} >
          {this.getStepComponent(step)}
        </Content>
        {step === 1 || step >= totalSteps ?
          <HumongousButton
            disabled={this.isButtonDisabled(step)}
            float
            onPress={() => this.handleButtonPress(step + 1)}
            text={this.getButtonLabel(step)}
          />
          :
          null
        }
      </Container>
    );
  }
}

OrderView.propTypes = {
  accountViewConfig: PropTypes.shape({}).isRequired,
  cartViewConfig: PropTypes.shape({}).isRequired,
  entries: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  order: PropTypes.shape({}).isRequired,
  orderError: PropTypes.shape({}),
  transaction: PropTypes.shape({}),
  p24Config: PropTypes.shape({}).isRequired,
  sendOrder: PropTypes.func.isRequired,
  sendOrderCancel: PropTypes.func.isRequired,
  setTitle: PropTypes.func.isRequired,
  ticketsListConfig: PropTypes.shape({}).isRequired,
  updateDetails: PropTypes.func.isRequired,
  updateEntries: PropTypes.func.isRequired,
  profile: PropTypes.shape({}),
};

OrderView.defaultProps = {
  orderError: {},
  transaction: null,
  profile: {},
};

export default OrderView;
