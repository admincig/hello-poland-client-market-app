import { StyleSheet } from 'react-native';
import { styles as commonStyles, variables as commonVariables } from './styles.common';

export const styles =  StyleSheet.create({
  ...commonStyles,
  scoreContainer: {
    ...commonStyles.scoreContainer,
    paddingTop: 5,
    paddingBottom: 16,
  }
});

export const variables = commonVariables;
