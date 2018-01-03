import React from 'react';
import { defaultMemoize } from 'reselect';

/**
 * Creates redirects for specified paths
 *
 * @method
 * @param {Object} router - ReactRouter components
 * @param {Object[]} redirects - map of available redirection configurations
 * @returns {Object[]} - array of <Redirect/> elements
 */
export const parseRedirects = (router, redirects) => {
  const { Redirect } = router;

  return redirects.reduce((next, { id, from, to, push = true }) => {
    if (to) {
      next.push(
        <Redirect
          from={from}
          to={to}
          push={push}
          key={id}
        />
      );
    } else {
      // eslint-disable-next-line no-console
      console.error(`Could not create redirect with id ${id}.`);
    }

    return next;
  }, []);
};

/**
 * Creates routes for specified views
 *
 * @method
 * @param {Object} router - ReactRouter components
 * @param {Object} Pages - map of available view components
 * @param {Object[]} views - map of available view configurations
 * @returns {Object[]} - array of <Route/> elements
 */
export const parseRoutes = (router, Pages, views) => {
  const { Route } = router;

  return views.reduce((next, { id, path, component, exact = true }) => {
    const Component = Pages[component];

    if (Component) {
      next.push(
        <Route
          exact={exact}
          path={path}
          component={Component}
          key={id || component}
        />
      );
    } else {
      // eslint-disable-next-line no-console
      console.error(`Could not create route for ${component} (id: ${id}).`);
    }

    return next;
  }, []);
};

export default defaultMemoize(
  (router, Pages, config) => {
    const { Switch } = router;

    return (
      <Switch>
        {parseRoutes(router, Pages, config.views)}
        {config.redirects && parseRedirects(router, config.redirects)}
      </Switch>
    );
  },
);


