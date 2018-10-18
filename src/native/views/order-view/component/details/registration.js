import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'native-base';
import variables from '../../../../services/native-base-theme/variables/platform';
import i18n from '../../i18n/pl';

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-around',
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  text: {
    color: variables.brandPrimary,
  },
});

const RegistrationHelper = () => (
  <View style={styles.container}>
    <Text style={styles.text}>{i18n.register}</Text>
  </View>
);

export default RegistrationHelper;
