import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Input, Item } from 'native-base';
import Icon from 'react-native-vector-icons/Feather';
import styleVariables from '../../services/native-base-theme/variables/platform';

const styles = StyleSheet.create({
  search: {
    flex: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 6,
    marginVertical: styleVariables.listItemPadding,
    paddingHorizontal: styleVariables.listItemPadding,
  },
  icon: {
    color: 'rgba(0, 0, 0, 0.5)',
  },
  text: {
    color: 'rgba(0, 0, 0, 0.5)',
    fontSize: 14,
  },
});

const SearchQueryField = ({
  IconProps, InputProps, onChange, onClear, onSubmit, placeholder, value,
}) => (
  <Item regular style={styles.search}>
    <Icon name='search' size={20} style={styles.icon} onPress={onSubmit} />
    <Input
      placeholder={placeholder}
      placeholderTextColor="rgba(0, 0, 0, 0.5)"
      style={styles.text}
      {...InputProps}
      onChangeText={onChange}
      value={value}
    />
    {value.length
      ? <Icon name='x' size={20} style={styles.icon} {...IconProps} onPress={onClear} />
      : null
    }
  </Item>
);

SearchQueryField.propTypes = {
  IconProps: PropTypes.shape({}),
  InputProps: PropTypes.shape({}),
  onChange: PropTypes.func,
  onClear: PropTypes.func,
  onSubmit: PropTypes.func,
  placeholder: PropTypes.string,
  value: PropTypes.string,
};

SearchQueryField.defaultProps = {
  IconProps: null,
  InputProps: null,
  onChange: null,
  onClear: null,
  onSubmit: null,
  placeholder: '',
  value: '',
};

export default SearchQueryField;
