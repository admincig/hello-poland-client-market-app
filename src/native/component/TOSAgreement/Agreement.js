import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, View } from 'react-native';
import { Text } from 'native-base';
import Agreement from '../agreement';
import Hyperlink from '../hyperlink';

const styles = StyleSheet.create({
  agreement: {
    lineHeight: 18,
  },
  consent: {
    padding: 15,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  pleaseLogin: {
    color: '#757575',
    fontFamily: 'OpenSans',
    fontSize: 15,
    lineHeight: 25,
    textAlign: 'center',
  },
  userInfo: {
    paddingLeft: 15,
  },
});

const TOSAgreement = ({ checked, name, onPress }) => (
  <Agreement
    checked={checked}
    onPress={(event, isChecked) => onPress({ [name]: isChecked })}
  >
    <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
      <Text style={styles.agreement}>
        Akceptuję&nbsp;
      </Text>
      <Text style={styles.agreement}>
        <Hyperlink url='https://hello-poland.pl/about/terms-of-use'>Regulamin </Hyperlink>
      </Text>
      <Text style={styles.agreement}>
        oraz&nbsp;
      </Text>
      <Text style={styles.agreement}>
        <Hyperlink url="https://hello-poland.pl/about/privacy-policy">Politykę </Hyperlink>
      </Text>
      <Text style={styles.agreement}>
        <Hyperlink url="https://hello-poland.pl/about/privacy-policy">Prywatności </Hyperlink>
      </Text>
      <Text style={styles.agreement}>
        platformy&nbsp;
      </Text>
      <Text style={styles.agreement}>
        Hello!&nbsp;
      </Text>
      <Text style={styles.agreement}>
        Poland
      </Text>
    </View>
    {/*<Text style={styles.agreement}>*/}
    {/*Akceptuję <Hyperlink url='https://hello-poland.pl/about/terms-of-use'> Regulamin </Hyperlink> oraz <Hyperlink url="https://hello-poland.pl/about/privacy-policy"> Politykę Prywatności </Hyperlink> platformy Hello! Poland.*/}
    {/*</Text>*/}
  </Agreement>
);

TOSAgreement.propTypes = {
  checked: PropTypes.bool,
  name: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
};

TOSAgreement.defaultProps = {
  checked: false,
};

export default TOSAgreement;
