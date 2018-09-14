import React, { Fragment } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import theme from '../../services/native-base-theme/variables/platform';
import ModalContent from '../modal-view/content';
import ModalHeader from '../modal-view/header';
import Loader from '../loader/loader';

const classes = StyleSheet.create({
  content: {
    flex: 1,
  },
  header: {
    backgroundColor: theme.cardDefaultBg,
  },
});

const LoaderView = ({ onClose }) => (
  <Fragment>
    <ModalHeader
      noBorder
      noShadow
      onClosePress={onClose}
      style={classes.header}
    />
    <ModalContent style={classes.content}>
      <Loader />
    </ModalContent>
  </Fragment>
);

LoaderView.propTypes = {
  onClose: PropTypes.func,
};

LoaderView.defaultProps = {
  onClose: null,
};

export default LoaderView
