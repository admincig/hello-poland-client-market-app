import { StyleSheet } from 'react-native';
import {
  styles as commonStyles,
  variables as commonVariables,
} from './styles.common';

export const styles = StyleSheet.create({
  ...commonStyles,
  border: {
    ...commonStyles.border,
    borderStyle: 'solid',
    borderWidth: 0.5,
  }
});

export const variables = commonVariables;
