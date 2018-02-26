import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Content, Text } from 'native-base';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
});

const Offline = () => (
  <Content contentContainerStyle={styles.container}>
    <Text>Brak połączenia</Text>
  </Content>
);

Offline.propTypes = {
  message: PropTypes.string,
};

Offline.defaultProps = {
  message: null,
};

export default Offline;
