import React, { Component, Fragment } from 'react';
import PropTypes from 'prop-types';
import { Modal, StyleSheet } from 'react-native';
import {
  Body, Button, Container, Content, Header, Left, Right, Text, Title,
} from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import format from 'date-fns/format';
import theme from '../../services/native-base-theme/variables/platform';

const calendarTheme = {
  arrowColor: theme.secondaryColor,
  calendarBackground: '#fcfcfc',
  selectedDayTextColor: '#fff',
  selectedDayBackgroundColor: theme.brandPrimary,
  'stylesheet.calendar.header': {
    dayHeader: {
      color: theme.secondaryColor,
      fontFamily: theme.fontFamily,
      fontSize: 14,
      fontWeight: '500',
    },
    monthText: {
      color: theme.secondaryColor,
      fontFamily: theme.fontFamily,
      fontSize: 22,
      fontWeight: '500',
    },
  },
  'stylesheet.day.basic': {
    text: {
      backgroundColor: 'rgba(255, 255, 255, 0)',
      color: '#757575',
      fontFamily: theme.fontFamily,
      fontSize: 15,
      marginTop: 6,
    },
    todayText: {
      color: theme.brandPrimary,
    },
  },
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: '#fff',
    borderColor: 'rgba(0,0,0,0.1)',
    borderRadius: 5,
    borderWidth: 1,
    flex: 1,
    justifyContent: 'flex-start',
    paddingHorizontal: 16,
  },
  headerButton: {
    shadowOffset: null,
    shadowColor: null,
    shadowRadius: null,
    shadowOpacity: null,
    marginLeft: 3,
  },
  modalContainer: {
    backgroundColor: '#fcfcfc',
  },
  modalContent: {
    marginTop: 24,
  },
  placeholderColor: {
    color: '#a7a7a7',
  },
  text: {
    fontSize: 16,
  },
  valueColor: {
    color: '#000',
  },
});

class FilterDatePicker extends Component {
  constructor(props) {
    super(props);

    const { value } = props;
    const calendarProps = this.getCalendarProps(value);

    this.state = {
      modalVisible: false,
      ...calendarProps,
    };
  }

  componentDidUpdate(prevProps) {
    const { value: prevValue } = prevProps;
    const { value } = this.props;

    if (value !== prevValue) {
      this.setSelectedValue(value);
    }
  }

  getCalendarProps = (selectedValue) => {
    if (selectedValue) {
      return {
        markedDates: {
          [selectedValue]: { selected: true },
        },
        selectedValue,
      };
    }

    return {
      markedDates: null,
      selectedValue: null,
    }
  };

  getFormattedValue = (value, options) => {
    const { dateFormat } = this.props;
    const { dateFormat: optionalDateFormat } = options || {};

    if (value) {
      return format(value, optionalDateFormat ? optionalDateFormat : dateFormat);
    }

    return null
  };

  setModalVisible = modalVisible => this.setState({ modalVisible });

  setSelectedValue = (selectedValue) => {
    const calendarProps = this.getCalendarProps(selectedValue);

    this.setState(calendarProps);
  };

  handleChange = () => {
    const { selectedValue } = this.state;
    const { name, onChange } = this.props;

    this.setModalVisible(false);

    if (onChange) {
      onChange({ name, value: selectedValue });
    }
  };

  handleDayPress = (event) => {
    const selectedValue = this.getFormattedValue(event.dateString, { dateFormat: 'YYYY-MM-DD'});

    this.setSelectedValue(selectedValue);
  };

  handleModalClose = () => this.setModalVisible(false);

  handleModalOpen = () => this.setModalVisible(true);

  render() {
    const { markedDates, modalVisible, selectedValue } = this.state;
    const { CalendarProps, PickerModalProps, placeholder, value } = this.props;

    const hasValue = !!value;

    return (
      <Fragment>
        <Button iconLeft style={styles.root} onPress={this.handleModalOpen}>
          <Icon name='calendar' size={20} style={hasValue ? styles.valueColor : styles.placeholderColor}/>
          <Text style={[styles.text, hasValue ? styles.valueColor : styles.placeholderColor]} >
            {hasValue ? this.getFormattedValue(value) : placeholder}
          </Text>
        </Button>
        <Modal
          animationType="slide"
          visible={modalVisible}
          onRequestClose={() => this.setModalVisible(false)}
        >
          <Container style={styles.modalContainer}>
            <Header>
              <Left>
                <Button style={styles.headerButton} transparent onPress={this.handleModalClose}>
                  <Text>{PickerModalProps.headerBackButtonText || "Back"}</Text>
                </Button>
              </Left>
              <Body>
                <Title>
                  {PickerModalProps.iosHeader || "Select date"}
                </Title>
              </Body>
              <Right>
                <Button style={styles.headerButton} transparent onPress={this.handleChange}>
                  <Text>{PickerModalProps.headerSelectButtonText || "Select"}</Text>
                </Button>
              </Right>
            </Header>
            <Content style={styles.modalContent}>
              <Calendar
                {...CalendarProps}
                current={selectedValue}
                markedDates={markedDates}
                onDayPress={this.handleDayPress}
              />
            </Content>
          </Container>
        </Modal>
      </Fragment>
    );
  }
}

FilterDatePicker.propTypes = {
  CalendarProps: PropTypes.shape({
    firstDay: PropTypes.number,
    minDate: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({}),
    ]),
  }),
  dateFormat: PropTypes.string,
  onChange: PropTypes.func,
  placeholder: PropTypes.string,
  PickerModalProps: PropTypes.shape({
    headerBackButtonText: PropTypes.string,
    headerSelectButtonText: PropTypes.string,
    iosHeader: PropTypes.string,
  }),
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.shape({}),
  ])
};

FilterDatePicker.defaultProps = {
  CalendarProps: {
    firstDay: 1,
    minDate: new Date(),
    theme: calendarTheme,
  },
  dateFormat: 'DD.MM.YYYY',
  onChange: null,
  placeholder: '',
  PickerModalProps: {},
  value: null,
};

export default FilterDatePicker;
