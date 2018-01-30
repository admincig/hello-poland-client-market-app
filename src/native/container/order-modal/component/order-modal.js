import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { ModalContainer, ModalContent, ModalHeader } from '../../../component/modal-view/index';
import BackButton from '../../back-button/back-button';
import HumongousButton from '../../../component/humongous-button';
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
    totalSteps: 3,
  };

  componentDidMount() {
    const { entries } = this.props;

    this.prepareDetails();
    this.setEntries(entries);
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
    const key = step >= totalSteps ? 'last' : 'next';

    return i18n.buttonLabel[key];
  };

  getHeaderTitle = (step) => i18n.stepTitle[step] ? i18n.stepTitle[step] : '';

  getStepComponent = (step) => {
    let Component;

    switch (step) {
      case 1:
        const { orderDetails } = this.props;
        Component = (
          <OrderDetails
            details={orderDetails}
            onChangeText={(data) => this.setDetails(data)}
            onValidate={(isValid) => this.handleDetailsValidation(isValid)}
          />
        );
        break;
      default:
        Component = null;
    }

    return Component;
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

  handleRequestClose = () => {
    const { onRequestClose } = this.props;

    if (onRequestClose) {
      this.setStep(1);

      onRequestClose();
    }
  };

  prepareDetails = () => {
    const { orderDetails, user } = this.props;

    if (!Object.keys(orderDetails).length) {
      const details = {
        ...user,
      };

      this.setDetails(details);
    }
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
      isDetailsValid,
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
          disabled={!isDetailsValid}
          float
          onPress={() => this.handleButtonPress(step + 1)}
          text={this.getButtonLabel(step)}
        />
      </ModalContainer>
    );
  }
}

OrderModal.propTypes = {
  orderDetails: PropTypes.shape({}).isRequired,
  orderEntries: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  sendOrder: PropTypes.func.isRequired,
  updateDetails: PropTypes.func.isRequired,
  updateEntries: PropTypes.func.isRequired,
  user: PropTypes.shape({}),
};

OrderModal.defaultProps = {
  user: {},
};

export default OrderModal;
