import { createStore, applyMiddleware, compose } from 'redux';
import { createLogicMiddleware } from 'redux-logic';
import { createMigrate, persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import createHttpClient from '../shared/services/http-client';
import storeMigrations from '../shared/services/redux-migrations';
import rootReducer from './reducer';
import logic from './logic';

export default function configureStore(initialState) {
  // eslint-disable-next-line no-underscore-dangle
  const dtConfig = {
    port: 8000,
    realtime: true,
  };
  const { config: { app: appConfig } } = initialState;
  const { http, persistance } = appConfig;

  let persistConfig = {
    debug: __DEV__,
    key: 'root', // AsyncStorage key
    migrate: createMigrate(storeMigrations, {
      debug: __DEV__,
    }),
    storage,
  };

  if (persistance && Object.keys(persistance).length) {
    persistConfig = {
      ...persistConfig,
      ...persistance,
    };
  }

  const composeEnhancers = compose;
  const logicMiddleware = createLogicMiddleware(logic);

  const persistedReducer = persistReducer(persistConfig, rootReducer);

  const store = createStore(persistedReducer, initialState, composeEnhancers(
    applyMiddleware(
      logicMiddleware,
    ),
  ));

  const persistor = persistStore(store);

  logicMiddleware.addDeps({ httpClient: createHttpClient(store, http) });

  return {
    persistor,
    store,
  };
}
