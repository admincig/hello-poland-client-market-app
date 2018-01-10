import React from 'react';
import PropTypes from 'prop-types';
import { Container } from 'native-base';
import withContext from '../../shared/services/context-provider';
import LayoutHeader from './header';
import LayoutFooter from './footer/footer';

export default ({ menu, navbar }) => (Component) => {
  const Layout = ({ menu, navbar, ...props }) => {
    return (
      <Container>
        <LayoutHeader />
        <Component {...props} />
        <LayoutFooter />
      </Container>
    );
  };

  Layout.propTypes = {
    menu: PropTypes.bool,
    navbar: PropTypes.bool,
  };

  Layout.defaultProps = {
    menu: false,
    navbar: false,
  };

  return withContext()(Layout);
}
