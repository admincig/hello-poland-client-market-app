import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import theme from '../../services/native-base-theme/variables/platform';
import BackButton from '../../container/back-button/back-button';
import { ModalContainer, ModalContent, ModalHeader } from '../modal-view/index'
import TicketModalController from './TicketModalController';
import i18n from '../ticket-modal/i18n/pl';
import Details from "../ticket-modal/details";
import Agreements from "../ticket-modal/agreements";
import ValidationMessage from "../validation-message";

const classes = StyleSheet.create({
  container: {
    backgroundColor: theme.backgroundColor,
  },
  content: {
    paddingBottom: 74,
  },
  header: {
    backgroundColor: theme.secondaryColor,
  },
});

const TicketModal = ({
  poolDefinitions, sightEvent, onClose, onSubmit, ...props
}) => (
  <TicketModalController
    poolDefinitions={poolDefinitions}
    sightEvent={sightEvent}
    onSubmit={onSubmit}
  >
    {({
        activeStep, date, ticketsQty, totalPrice, totalTicketsQty, checkedAgreements,
        handleNextButtonClick, handlePrevButtonClick, handleTicketsQtyChange, handleDateChange,
        handleAgreementChange,
      }) => (
        <ModalContainer
          style={classes.container}
          {...props}
          onRequestClose={onClose}
        >
          <ModalHeader
            leftComponent={activeStep !== 1
              ? <BackButton onPress={handlePrevButtonClick} />
              : null
            }
            noBorder
            noShadow
            onClosePress={onClose}
            style={classes.header}
          />
          <ModalContent style={classes.content} >
            <Details
              date={date}
              location={`${sightEvent.name}, ${sightEvent.city}`}
              title={i18n.title[activeStep]}
            />
          </ModalContent>
      </ModalContainer>
    )}
  </TicketModalController>
);

TicketModal.propTypes = {
  poolDefinitions: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    ticketDefinitions: PropTypes.arrayOf((
      PropTypes.shape({})
    )).isRequired,
    startDate: PropTypes.string.isRequired,
  })).isRequired,
  sightEvent: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    city: PropTypes.string.isRequired,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

TicketModal.defaultProps = {
  onSubmit: null,
};

export default TicketModal;
