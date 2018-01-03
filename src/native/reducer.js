import { combineReducers } from 'redux';
import auth, { name as authName } from '../shared/redux/auth';
import config, { name as configName } from '../shared/redux/config';
import unauthorized, { name as unauthorizedName } from '../shared/redux/unauthorized';

const reducer = combineReducers({
  [authName]: auth,
  [configName]: config,
  [unauthorizedName]: unauthorized,
});

export default reducer;
