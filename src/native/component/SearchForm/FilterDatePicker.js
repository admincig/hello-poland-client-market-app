import React, { Component, Fragment } from 'react';
import PropTypes from 'prop-types';
import { Modal, StyleSheet } from 'react-native';
import { Body, Button, Container, Header, Left, Right, Text, Title } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';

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
  state = {
    modalVisible: false,
  };

  toggleModal = () => this.setState(state => ({ modalVisible: !state.modalVisible }));

  render() {
    const { modalVisible } = this.state;
    const { PickerModalProps, placeholder, value } = this.props;

    const hasValue = !!(value && value.length);

    return (
      <Fragment>
        <Button iconLeft style={styles.root} onPress={this.toggleModal}>
          <Icon name='calendar' size={20} style={hasValue ? styles.valueColor : styles.placeholderColor}/>
          <Text style={[styles.text, hasValue ? styles.valueColor : styles.placeholderColor]} >
            {hasValue ? value : placeholder}
          </Text>
        </Button>
        <Modal animationType="slide" visible={modalVisible}>
          <Container>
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
                  onPress={this.toggleModal}
                >
                  <Text>{PickerModalProps.headerBackButtonText || "Back"}</Text>
                </Button>
              </Left>
              <Body>
                <Title>
                  {PickerModalProps.iosHeader || "Select One"}
                </Title>
              </Body>
              <Right />
            </Header>
            <Text>Picker modal</Text>
          </Container>
        </Modal>
      </Fragment>
    );
  }
}

FilterDatePicker.propTypes = {
  placeholder: PropTypes.string,
  PickerModalProps: PropTypes.shape({
    headerBackButtonText: PropTypes.string,
    iosHeader: PropTypes.string,
  })
};

FilterDatePicker.defaultProps = {
  placeholder: '',
};

export default FilterDatePicker;
