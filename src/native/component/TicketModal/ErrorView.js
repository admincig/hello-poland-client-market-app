import React, {Fragment} from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Text } from 'native-base';
import theme from '../../services/native-base-theme/variables/platform';
import ModalContent from '../modal-view/content';
import ModalHeader from '../modal-view/header';

const classes = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    backgroundColor: theme.cardDefaultBg,
  },
  message: {
    textAlign: 'center',
  },
});

const ErrorView = ({ message, onClose }) => (
  <Fragment>
    <ModalHeader
      noBorder
      noShadow
      onClosePress={onClose}
      style={classes.header}
    />
    <ModalContent style={classes.content}>
      <Text style={classes.message}>{message}</Text>
    </ModalContent>
  </Fragment>
);

ErrorView.propTypes = {
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func,
};

ErrorView.defaultProps = {
  onClose: null,
};

export default ErrorView;
