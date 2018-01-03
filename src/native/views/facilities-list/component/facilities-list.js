import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Text, View } from 'react-native';
import styles from './styles';

class FacilitiesList extends Component {
  componentWillMount() {
    this.props.fetchList();
  }

  render() {
    const { facilities } = this.props;

    return (
      <View style={styles.container}>
        {facilities.length ?
          facilities.map(facility => {
            return (
              <Text key={facility.id}>
                {facility.name}
              </Text>
            );
          })
          :
          <Text>Brak wynikow</Text>
        }
      </View>
    );
  }
}

FacilitiesList.propTypes = {
  facilities: PropTypes.arrayOf(PropTypes.object).isRequired,
  fetchList: PropTypes.func.isRequired,
};

export default FacilitiesList;
