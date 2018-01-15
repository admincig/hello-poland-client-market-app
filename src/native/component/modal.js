import React from 'react';
import PropTypes from 'prop-types';
import { Modal } from 'react-native';
import { Body, Container, Header, Left, Right, Title } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';

import BackButton from '../container/back-button/back-button';

// store reference for comparison
backButtonHandlerDefault = () => {};

const ModalView = ({
  animationType,
  backButtonHandler,
  closeModalHandler,
  title,
  visible,
  ...props
}) => {
  const { children } = props;

  return (
    <Modal
      visible={visible}
      animationType={animationType}
      onRequestClose={() => closeModalHandler()}
    >
      <Container>
        <Header>
          <Left>
            {backButtonHandler !== backButtonHandlerDefault ?
              <BackButton onPress={backButtonHandler} />
              :
              null
            }
          </Left>
          <Body>
            <Title>{title}</Title>
          </Body>
          <Right>
            <Icon
              color='#000'
              onPress={() => closeModalHandler()}
              name='x'
              size={20}
            />
          </Right>
        </Header>
        {children}
      </Container>
    </Modal>
  );
};

ModalView.propTypes = {
  animationType: PropTypes.string,
  backButtonHandler: PropTypes.func,
  closeModalHandler: PropTypes.func.isRequired,
  title: PropTypes.string,
  visible: PropTypes.bool,
};

ModalView.defaultProps = {
  animationType: 'slide',
  backButtonHandler: backButtonHandlerDefault,
  title: '',
  visible: false,
};

export default ModalView;
