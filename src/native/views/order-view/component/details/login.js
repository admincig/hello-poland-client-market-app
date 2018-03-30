import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'native-base';
import { withRouter } from 'react-router';
import i18n from '../../i18n/pl';

const styles = StyleSheet.create({
  button: {
    alignSelf: 'center',
    backgroundColor: '#f92c4f',
  },
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
  },
  text: {
    width: '50%',
  },
});

const LoginHelper = ({ history, match }) => (
  <View style={styles.container}>
    <Text style={styles.text}>{i18n.pleaseLogin}</Text>
    <Button
      onPress={() => history.push(`/login?redirect=${match.path}&order=true`)}
      style={styles.button}
    >
      <Text>{i18n.login}</Text>
    </Button>
  </View>
);

export default withRouter(LoginHelper);
