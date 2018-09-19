import { StyleSheet } from 'react-native';
import { variables, styles } from "./styles.common";

export default {
  styles: StyleSheet.create({
    ...styles,
    headline: {
      paddingBottom: 32 - (32 * 0.75),
    }
  }),
  variables
};
