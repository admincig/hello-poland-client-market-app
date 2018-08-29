import { createStore, applyMiddleware, compose } from 'redux';
import { createLogicMiddleware } from 'redux-logic';
import { createMigrate, persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import createHTTPClient from './services/httpClient';
import storeMigrations from '../shared/services/redux-migrations';
import rootReducer from './reducer';
import logic from './logic';

export default function configureStore(initialState) {
  const { config: { app: appConfig } } = initialState;
  const { persistance } = appConfig.public;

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

  console.log(persistConfig, rootReducer);
  const persistedReducer = persistReducer(persistConfig, rootReducer);

  const store = createStore(persistedReducer, initialState, composeEnhancers(
    applyMiddleware(
      logicMiddleware,
    ),
  ));

  const persistor = persistStore(store);

  logicMiddleware.addDeps({ httpClient: createHTTPClient(store) });

  // Uncomment to debug redux in browser console
  // logicMiddleware.monitor$.subscribe(o$ => console.log(o$));

  return {
    persistor,
    store,
  };
}
