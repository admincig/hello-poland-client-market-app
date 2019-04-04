import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Platform, StyleSheet, View } from 'react-native';
import { Form, Input, Item, Text } from 'native-base';
import _isEqual from 'lodash/isEqual';
import i18n from '../../i18n/pl';
import validate from '../../../../../shared/services/validator';
import LoginHelper from './login';
import RegistrationHelper from './registration';
import ValidationMessage from '../../../../component/validation-message';
import TOSAgreement from '../../../../component/TOSAgreement';

import theme from '../../../../services/native-base-theme/variables/platform';
console.log('Platform', Platform);

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#fff',
    borderRadius: 4,
  },
  label: {
    color: '#3e3e3e',
    fontFamily: 'OpenSans',
    fontSize: 12,
    paddingBottom: 5,
  },
  paymentDisclaimer: {
    color: theme.secondaryColor,
    fontSize: 12,
    marginTop: 20,
    marginHorizontal: 15,
    marginBottom: 10,
    textAlign: 'justify',
  },
  tosError: {
    marginTop: 8,
  },
  wrapper: {
    paddingHorizontal: 15,
  },
});

const fields = [
  'firstName',
  'lastName',
  'phone',
  'email',
  'street',
  'city',
  'zipCode',
  'country',
];

const textConstr = {
  lengthMin: {
    value: 3,
    message: 'Wartość musi mieć więcej niż {value} znaków'
  },
  lengthMax: {
    value: 100,
    message: 'Wartość musi mieć mniej niż {value} znaków'
  },
};

const requiredConstr = {
  required: {
    value: true,
    message: 'Pole jest wymagane',
  },
};

const constraints = {
  agreed: {
    ...requiredConstr,
  },
  email: {
    ...requiredConstr,
  },
  city: {
    ...textConstr,
    ...requiredConstr,
  },
  country: {
    ...textConstr,
    ...requiredConstr,
  },
  firstName: {
    ...textConstr,
    ...requiredConstr,
  },
  lastName: {
    ...textConstr,
    ...requiredConstr,
  },
  street: {
    ...textConstr,
    ...requiredConstr,
  },
  zipCode: {
    ...requiredConstr,
  },
};

class OrderDetails extends Component {
  state = {
    agreed: {
      messages: [requiredConstr.required.message],
      valid: false,
    },
    email: {
      extraProps: {
        autoCapitalize: 'none',
        keyboardType: 'email-address',
      },
      messages: [requiredConstr.required.message],
      valid: false,
    },
    city: {
      messages: [requiredConstr.required.message],
      valid: false,
    },
    country: {
      messages: [requiredConstr.required.message],
      valid: false,
    },
    firstName: {
      messages: [requiredConstr.required.message],
      valid: false,
    },
    lastName: {
      messages: [requiredConstr.required.message],
      valid: false,
    },
    street: {
      messages: [requiredConstr.required.message],
      valid: false,
    },
    zipCode: {
      messages: [requiredConstr.required.message],
      valid: false,
    },
  };

  componentDidMount() {
    const { details, onChangeText, onMount } = this.props;

    this.mapDetailsToState(details);

    onMount();

    if (onChangeText && (!details.platform || !details.platform.length)) {
      onChangeText({ platform: Platform.OS === 'ios' ? 'IOS' : 'ANDROID' });
    }
  }

  componentDidUpdate(prevProps) {
    const { details } = this.props;
    const { details: prevDetails } = prevProps;

    if (!_isEqual(details, prevDetails)) {
      this.mapDetailsToState(details);
    }
  }

  getFormItem = ({ key, value }) => {
    const { [key]: item } = this.state;
    const { onChangeText } = this.props;
    const validationMessage = item && item.messages[0] || '';
    const extraProps = item && item.extraProps || {};

    return (
      <View key={key} style={styles.wrapper}>
        <Text style={styles.label}>{i18n[key]}</Text>
        <Item style={styles.item} regular>
          <Input
            onChangeText={(nextValue) => this.handleChangeText(key, nextValue, onChangeText)}
            value={value}
            {...extraProps}
          />
        </Item>
        <ValidationMessage error text={validationMessage} />
      </View>
    );
  };

  handleChangeText = (key, value, callback) => {
    this.revalidate(key, value, constraints[key]);

    if (callback) {
      callback({ [key]: value });
    }
  };

  handleValidate = (state) => {
    const { onValidate } = this.props;
    const isValid = Object.values(state).every(({ valid }) => valid === true);

    onValidate(isValid);
  };

  mapDetailsToState = (details) => {
    const keys = Object.keys(details);

    if (keys.length) {
      keys.forEach((key) => this.revalidate(key, details[key], constraints[key]));
    }
  };

  revalidate = (key, value, constraints) => {
    const prevResult = this.state[key];
    const result = validate(value, constraints);

    if (!_isEqual(prevResult, result)) {
      this.setState({
        [key]: result,
      }, () => this.handleValidate(this.state));
    }
  };

  render() {
    const { agreed: agreedValidation } = this.state;
    const { details, isAuthenticated, onChangeText } = this.props;

    return (
      <Form>
        {!isAuthenticated
          ? <LoginHelper />
          : null
        }
        {!isAuthenticated
          ? <RegistrationHelper />
          : null
        }
        {fields.map((key) => {
          let value = details[key];

          return this.getFormItem({ key, value });
        })}
        <View style={styles.wrapper}>
          <TOSAgreement
            checked={details.agreed}
            name="agreed"
            onPress={(vo) => {
              const key = Object.keys(vo)[0];

              this.handleChangeText(key, vo[key], onChangeText)
            }}
          />
          {!agreedValidation.valid
            ? (
              <View style={styles.tosError}>
                <ValidationMessage error text={agreedValidation.messages[0]} />
              </View>
            )
            : null
          }
        </View>
        <Text style={styles.paymentDisclaimer}>
          Płatność jest obsługiwana przez serwis Przelewy24 i&nbsp;w celu jej realizacji zostaniesz przeniesiony na bezpieczne strony operatora.
        </Text>
      </Form>
    );
  }
}

OrderDetails.propTypes = {
  details: PropTypes.shape({}),
  isAuthenticated: PropTypes.bool,
  onMount: PropTypes.func,
  onValidate: PropTypes.func,
};

OrderDetails.defaultProps = {
  details: {},
  isAuthenticated: false,
  onMount: () => {},
  onValidate: () => {},
};

export default OrderDetails;
