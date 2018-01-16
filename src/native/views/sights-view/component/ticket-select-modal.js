import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Card, Content, Text } from 'native-base';
import ModalView from '../../../component/modal-view';
import TicketSelectDate from './ticket-select-date';
import i18n from '../i18n/pl';

const variables = {
  padding: 24,
  primaryColor: '#f92c4f',
  borderRadius: 8,
  palanquinDark: 'PalanquinDark_semibold',
  secondaryColor: '#f50e67',
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 0,
    borderTopWidth: 0,
    marginTop: 0,
    marginRight: 0,
    marginBottom: 0,
    marginLeft: 0,
    paddingLeft: variables.padding,
    paddingRight: variables.padding,
  },
  content: {
    backgroundColor: '#fcfcfc',
  },
  header: {
    backgroundColor: '#fff',
    borderBottomWidth: 0,
  },
  row: {
    flexDirection: 'row',
  },
  title: {
    color: variables.primaryColor,
    fontFamily: variables.palanquinDark,
    fontSize: 32,
  },
});

export default class TicketSelectModal extends Component {
  state = {
    data: {},
    step: 1,
  };

  getStepComponent = (step) => {
    let Component;
    const props = {

    };

    switch (step) {
      case 1:
        Component = <TicketSelectDate setStateData={this.setStateData} />;
        break;
      default:
        Component = null;
    }

    return Component;
  };

  setStateData = (nextData) => {
    const { data } = this.state;

    this.setState({
      data: {
        ...data,
        ...nextData,
      }
    });
  };

  render() {
    const { closeModal, visible } = this.props;
    const { step } = this.state;

    return (
      <ModalView
        closeModalHandler={closeModal}
        noShadow
        style={styles.header}
        visible={visible}
      >
        <Content contentContainerStyle={styles.content}>
          <Card style={styles.card}>
            <Text style={styles.title}>{i18n.modalTitle[step]}</Text>
            <View style={styles.row}>

            </View>
          </Card>
          {this.getStepComponent(step)}
        </Content>
      </ModalView>
    );
  }
};

TicketSelectModal.propTypes = {
  city: PropTypes.string.isRequired,
  closeModal: PropTypes.func.isRequired,
  sightName: PropTypes.string.isRequired,
  // tickets: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  visible: PropTypes.bool,
};

TicketSelectModal.defaultProps = {
  visible: false,
};
