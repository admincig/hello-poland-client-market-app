import { createStore, applyMiddleware, compose } from 'redux';
import { createLogicMiddleware } from 'redux-logic';
import createHttpClient from '../shared/services/http-client';
import rootReducer from './reducer';
import logic from './logic';

export default function configureStore(initialState) {
  // eslint-disable-next-line no-underscore-dangle
  const dtConfig = {
    port: 8000,
    realtime: true,
  };
  const composeEnhancers = compose;
  const logicMiddleware = createLogicMiddleware(logic);

  const store = createStore(rootReducer, initialState, composeEnhancers(
    applyMiddleware(
      logicMiddleware,
    ),
  ));

  const { http } = initialState.config.app;

  logicMiddleware.addDeps({ httpClient: createHttpClient(store, http) });

  return store;
}
