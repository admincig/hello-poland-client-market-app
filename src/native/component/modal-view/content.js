import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Content } from 'native-base';

class ModalContent extends Component {
  render() {
    const {
      children,
      style,
      ...rest,
    } = this.props;

    return (
      <Content
        contentContainerStyle={style}
        {...rest}
      >
        {children}
      </Content>
    );
  }
}

ModalContent.propTypes = {
  style: PropTypes.oneOfType([
    PropTypes.array,
    PropTypes.number,
    PropTypes.object,
  ]),
};

ModalContent.defaultProps = {
  style: [],
};

export default ModalContent;
