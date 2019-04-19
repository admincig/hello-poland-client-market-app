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

    this.state = {
      markedDates: null,
      modalVisible: false,
      selectedValue: null,
      value: value || null,
    };
  }

  componentDidUpdate(prevProps) {
    const { value: prevValue } = prevProps;
    const { value } = this.props;

    if (value !== prevValue) {
      this.setValue(value);
    }
  }

  getFormattedValue = (value) => {
    if (value) {
      return format(value, 'YYYY-MM-DD');
    }

    return null
  };

  setModalVisible = (modalVisible) => {
    const state = {
      modalVisible,
    };

    if (!modalVisible) {
      state.markedDates = null;
      state.selectedValue = null;
    }

    this.setState(state);
  };

  setValue = value => this.setState({ value: value || null });

  handleChange = () => {
    const { selectedValue } = this.state;
    const { name, onChange } = this.props;

    this.setValue(selectedValue);
    this.setModalVisible(false);

    if (onChange) {
      onChange({ name, value: selectedValue });
    }
  };

  handleDayPress = (event) => {
    const selectedValue = this.getFormattedValue(event.dateString);

    this.setState({
      markedDates: {
        [selectedValue]: { selected: true },
      },
      selectedValue,
    });
  };

  render() {
    const { markedDates, modalVisible, selectedValue, value } = this.state;
    const { PickerModalProps, placeholder } = this.props;

    const hasValue = !!(value && value.length);

    return (
      <Fragment>
        <Button iconLeft style={styles.root} onPress={() => this.setModalVisible(true)}>
          <Icon name='calendar' size={20} style={hasValue ? styles.valueColor : styles.placeholderColor}/>
          <Text style={[styles.text, hasValue ? styles.valueColor : styles.placeholderColor]} >
            {hasValue ? format(value, 'DD.MM.YYYY') : placeholder}
          </Text>
        </Button>
        <Modal
          animationType="slide"
          visible={modalVisible}
          onRequestClose={() => this.setModalVisible(false)}>
          <Container style={styles.modalContainer}>
            <Header>
              <Left>
                <Button
                  style={{
                    shadowOffset: null,
                    shadowColor: null,
                    shadowRadius: null,
                    shadowOpacity: null,
                    marginLeft: 3,
                  }}
                  transparent
                  onPress={() => this.setModalVisible(false)}
                >
                  <Text>{PickerModalProps.headerBackButtonText || "Back"}</Text>
                </Button>
              </Left>
              <Body>
                <Title>
                  {PickerModalProps.iosHeader || "Select One"}
                </Title>
              </Body>
              <Right>
                <Button
                  style={{
                    shadowOffset: null,
                    shadowColor: null,
                    shadowRadius: null,
                    shadowOpacity: null,
                    marginLeft: 3,
                  }}
                  transparent
                  onPress={this.handleChange}
                >
                  <Text>{PickerModalProps.headerSelectButtonText || "Select"}</Text>
                </Button>
              </Right>
            </Header>
            <Content style={styles.modalContent}>
              <Calendar
                current={selectedValue}
                firstDay={1}
                markedDates={markedDates}
                minDate={new Date()}
                onDayPress={this.handleDayPress}
                theme={calendarTheme}
              />
            </Content>
          </Container>
        </Modal>
      </Fragment>
    );
  }
}

FilterDatePicker.propTypes = {
  onChange: PropTypes.func,
  placeholder: PropTypes.string,
  PickerModalProps: PropTypes.shape({
    headerBackButtonText: PropTypes.string,
    headerSelectButtonText: PropTypes.string,
    iosHeader: PropTypes.string,
  })
};

FilterDatePicker.defaultProps = {
  onChange: null,
  placeholder: '',
  PickerModalProps: {},
};

export default FilterDatePicker;
