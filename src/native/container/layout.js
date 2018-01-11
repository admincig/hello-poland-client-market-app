import React from 'react';
// import PropTypes from 'prop-types';
import { Container } from 'native-base';
import withContext from '../../shared/services/context-provider';
import LayoutHeader from './header';
import LayoutFooter from './footer/footer';

export default ({ footer = false, header = true } = {}) => (WrappedComponent) => {
  const Layout = ({ ...props }) => {
    return (
      <Container>
        {header ?
          <LayoutHeader />
          :
          null
        }
        <WrappedComponent {...props} />
        {footer ?
          <LayoutFooter />
          :
          null
        }
      </Container>
    );
  };

  // Layout.propTypes = {
  //   footer: PropTypes.bool,
  //   header: PropTypes.bool,
  // };
  //
  // Layout.defaultProps = {
  //   footer: false,
  //   header: true,
  // };

  return withContext()(Layout);
}
