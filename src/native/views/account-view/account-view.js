import React from 'react';
import { View } from 'react-native';
import { Link } from 'react-router-native';
import { Text } from 'native-base';
import Layout from '../../container/layout';

const AccountView = () => (
  <View>
    <Text>Account View</Text>
    <Link to='/sights'>
      <Text>Sights List</Text>
    </Link>
  </View>
);

export default Layout({})(AccountView);
