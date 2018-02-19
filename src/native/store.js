import { createStore, applyMiddleware, compose } from 'redux';
import { createLogicMiddleware } from 'redux-logic';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import createHttpClient from '../shared/services/http-client';
import rootReducer from './reducer';
import logic from './logic';

export default function configureStore(initialState) {
  // eslint-disable-next-line no-underscore-dangle
  const dtConfig = {
    port: 8000,
    realtime: true,
  };
  const persistConfig = {
    debug: true,
    key: 'root',
    storage,
  };

  const composeEnhancers = compose;
  const logicMiddleware = createLogicMiddleware(logic);

  const persistedReducer = persistReducer(persistConfig, rootReducer);

  const store = createStore(persistedReducer, initialState, composeEnhancers(
    applyMiddleware(
      logicMiddleware,
    ),
  ));

  const persistor = persistStore(store);

  const { http } = initialState.config.app;

  logicMiddleware.addDeps({ httpClient: createHttpClient(store, http) });

  return {
    persistor,
    store,
  };
}
