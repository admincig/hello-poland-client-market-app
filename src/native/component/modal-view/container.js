import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Modal } from 'react-native';
import { Container } from 'native-base';

class ModalContainer extends Component {
  render() {
    const {
      children,
      style,
      ...rest
    } = this.props;

    return (
      <Modal {...rest} >
        <Container style={style} >
          {children}
        </Container>
      </Modal>
    );
  }
}

ModalContainer.propTypes = {
  style: PropTypes.oneOfType([
    PropTypes.array,
    PropTypes.number,
    PropTypes.object,
  ]),
};

ModalContainer.defaultProps = {
  style: [],
};

export default ModalContainer;
