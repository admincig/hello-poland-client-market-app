import React from 'react';
// import PropTypes from 'prop-types';
import { Container } from 'native-base';
import withContext from '../../shared/services/context-provider';
import LayoutHeader from './header/header';
import LayoutFooter from './footer/footer';

export default ({
  backButton = true, footer = false, header = true, shadow = true, title=''
} = {}) => (WrappedComponent) => {
  const Layout = ({ ...props }) => {
    return (
      <Container>
        {header ?
          <LayoutHeader
            backButton={backButton}
            shadow={shadow}
          />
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

  return withContext()(Layout);
}
