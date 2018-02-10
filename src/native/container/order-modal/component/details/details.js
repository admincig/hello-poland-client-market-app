import React, { Component } from 'react'
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Form, Input, Item, Label, Text } from 'native-base';
import _isEqual from 'lodash/isEqual';
import i18n from '../../i18n/pl';
import validate from '../../../../../shared/services/validator';
import ValidationMessage from '../../../../component/validation-message';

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
  wrapper: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
});

const fields = [
  'firstName',
  'lastName',
  'phone',
  'email',
  'country',
  'city',
];

const textConstr = {
  lengthMin: {
    value: 3,
    message: 'Wartość musi miec więcej niż {value} znaków'
  },
  lengthMax: {
    value: 100,
    message: 'Wartość musi miec mniej niż {value} znaków'
  },
};

const requiredConstr = {
  required: {
    value: true,
    message: 'Pole jest wymagane',
  },
};

const constraints = {
  firstName: {
    ...textConstr,
    ...requiredConstr,
  },
  lastName: {
    ...textConstr,
    ...requiredConstr,
  },
  email: {
    ...requiredConstr,
  },
};

class OrderDetails extends Component {
  state = {
    email: {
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
  };

  componentDidMount() {
    const { details } = this.props;

    this.mapDetailsToState(details);
  }

  componentDidUpdate(prevProps, prevState) {
    const state = this.state;
    const { details } = this.props;
    const { details: prevDetails } = prevProps;

    if (!_isEqual(details, prevDetails)) {
      this.mapDetailsToState(details);
    } else if (!_isEqual(state, prevState)) {
      this.handleValidate(this.state);
    }
  }

  getFormItem = ({ key, value }) => {
    const { [key]: validation } = this.state;
    const validationMessage = validation && validation.messages[0] || '';

    return (
      <View
        key={key}
        style={styles.wrapper}
      >
        <Text style={styles.label}>{i18n[key]}</Text>
        <Item
          style={styles.item}
          regular
        >
          <Input
            onChangeText={(nextValue) => this.handleChangeText(key, nextValue)}
            value={value}
          />
        </Item>
        <ValidationMessage error text={validationMessage} />
      </View>
    );
  };

  handleChangeText = (key, value) => {
    const { onChangeText } = this.props;

    this.revalidate(key, value, constraints[key]);

    onChangeText({ [key]: value });
  };

  handleValidate = (state) => {
    const { onValidate } = this.props;
    const isValid = Object.values(state).every((prop) => prop.valid === true);

    onValidate(isValid);
  };

  mapDetailsToState = (details) => {
    const keys = Object.keys(details);

    if (keys.length) {
      keys.forEach((key) => this.revalidate(key, details[key], constraints[key]));
    }
  };

  revalidate = (key, value, constraints) => {
    const result = validate(value, constraints);

    this.setState({
      [key]: result,
    });
  };

  render() {
    const { details } = this.props;

    return (
      <Form>
        {fields.map((key) => {
          const value = details[key];

          return this.getFormItem({key, value});
        })}
      </Form>
    );
  }
}

OrderDetails.propTypes = {
  details: PropTypes.shape({}),
  onValidate: PropTypes.func,
};

OrderDetails.defaultProps = {
  details: {},
  onValidate: () => {},
};

export default OrderDetails;
