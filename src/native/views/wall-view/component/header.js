import React from 'react';
import { Card, Text } from 'native-base';
import i18n from '../i18n/pl';
import { styles } from './styles.common';

const ListHeader = () => (
  <Card style={styles.header}>
    <Text style={styles.headline}>{i18n.headline}</Text>
  </Card>
);

export default ListHeader;
