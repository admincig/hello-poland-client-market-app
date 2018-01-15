import React from 'react';
import PropTypes from 'prop-types';
import { Text, View, Button, StyleSheet } from 'react-native';
import ModalView from '../../../component/modal';

const styles = StyleSheet.create({
  innerContainer: {
    alignItems: 'center',
  },
});

const SelectDateModal = ({ closeModal, modalVisible }) => {
  return (
    <ModalView
      visible={modalVisible}
      closeModalHandler={closeModal}
    >
      <View style={styles.innerContainer}>
        <Text>This is content inside of modal component</Text>
        <Button
            onPress={() => closeModal()}
            title="Close modal"
        >
        </Button>
      </View>
    </ModalView>
  );
};

SelectDateModal.propTypes = {
  closeModal: PropTypes.func.isRequired,
  modalVisible: PropTypes.bool,
};

SelectDateModal.defaultProps = {
  modalVisible: false,
};

export default SelectDateModal;
