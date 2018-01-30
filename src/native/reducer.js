import { combineReducers } from 'redux';
import auth, { name as authName } from '../shared/redux/auth';
import cart, { name as cartName } from '../shared/redux/cart';
import config, { name as configName } from '../shared/redux/config';
import header, { name as headerName } from './container/header/redux/header';
import order, { name as orderName } from '../shared/redux/order';
import sights, { name as sightsName } from '../shared/redux/sights';
import unauthorized, { name as unauthorizedName } from '../shared/redux/unauthorized';

const reducer = combineReducers({
  [authName]: auth,
  [cartName]: cart,
  [configName]: config,
  [headerName]: header,
  [orderName]: order,
  [sightsName]: sights,
  [unauthorizedName]: unauthorized,
});

export default reducer;
