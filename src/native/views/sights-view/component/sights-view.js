import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import { Link } from 'react-router-native';
import { Text } from 'native-base';

class SightView extends Component {
  componentWillMount() {
    this.fetchSight();
  }

  fetchSight = () => {
    const { fetchItem, match } = this.props;
    const { params } = match;

    fetchItem(params.id);
  };

  render() {
    const { sight } = this.props;
    console.log(this.props);
    return (
      <View>
        <Text>Sight View ({sight.name})</Text>
        <Link to='/sights'>
          <Text>Go to Sights List</Text>
        </Link>
      </View>
    );
  }
}

SightView.propTypes = {
  baseURL: PropTypes.string.isRequired,
  fetchItem: PropTypes.func.isRequired,
  sight: PropTypes.shape({}).isRequired,
};

export default SightView;
