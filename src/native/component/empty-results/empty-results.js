import React from 'react';
import PropTypes from 'prop-types';
import { Button, Content, Icon, Text } from 'native-base';
import styles from './styles';

const EmptyResults = ({ message, refreshHandler }) => (
  <Content
    contentContainerStyle={styles.container}
  >
    <Text>{message}</Text>
    {refreshHandler
      ? <Button
          block
          transparent
          onPress={() => refreshHandler()}
        >
          <Icon
            name="refresh"
            style={styles.icon}
          />
        </Button>
      : null
    }
  </Content>
);

EmptyResults.propTypes = {
  message: PropTypes.string,
  refreshHandler: PropTypes.func,
};

EmptyResults.defaultProps = {
  message: null,
  refreshHandler: null,
};

export default EmptyResults;
