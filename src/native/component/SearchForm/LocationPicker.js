import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import { Icon, Picker, Text } from 'native-base';

const styles = StyleSheet.create({
  picker: {
    backgroundColor: '#fff',
    borderColor: 'rgba(0,0,0,0.1)',
    borderWidth: 1,
    width: '100%'
  },
});

const LocationPicker = ({ items, onChange, value }) => (
  <Picker
    mode="dropdown"
    iosHeader="Miasto"
    headerBackButtonText="Anuluj"
    placeholder="Miasto"
    style={styles.picker}
    iosIcon={<Icon name="arrow-down" />}
    selectedValue={value}
    onValueChange={onChange}
  >
    {items.map(item => (
      <Picker.Item key={item} label={item} value={item} />
    ))}
  </Picker>
);

LocationPicker.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string),
  onChange: PropTypes.func.isRequired,
  value: PropTypes.string,
};

LocationPicker.defaultProps = {
  items: [],
  value: null,
};

export default LocationPicker;
