import React from 'react';
import PropTypes from 'prop-types';
import { Content, Spinner, Text } from 'native-base';
import styles from './styles';

const Loader = ({ message }) => (
  <Content
    contentContainerStyle={styles.container}
  >
    <Text>{message}</Text>
    <Spinner color='#f92c4f' />
  </Content>
);

Loader.propTypes = {
  message: PropTypes.string,
};

Loader.defaultProps = {
  message: null,
};

export default Loader;
