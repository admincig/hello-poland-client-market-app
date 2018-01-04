import React from 'react';

export default contextTypes => (WrappedComponent) => {
  const withContext = (props, context) => <WrappedComponent {...props} {...context} />;

  withContext.contextTypes = contextTypes;
  withContext.displayName = `withContext(${WrappedComponent.displayName || WrappedComponent.name})`;

  return withContext;
};
