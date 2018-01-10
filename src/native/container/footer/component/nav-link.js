import React from 'react';
import { withRouter } from 'react-router';
import { Link } from 'react-router-native';

const NavLink = ({ ...rest }) => (
  <Link
    {...rest}
  />
);

export default withRouter(NavLink);
