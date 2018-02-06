import { combineReducers } from 'redux';
import cart, { name as cartName } from '../shared/redux/cart';
import config, { name as configName } from '../shared/redux/config';
import header, { name as headerName } from './container/header/redux/header';
import order, { name as orderName } from '../shared/redux/order';
import sights, { name as sightsName } from '../shared/redux/sights';
import user, { name as userName } from '../shared/redux/user';
import unauthorized, { name as unauthorizedName } from '../shared/redux/unauthorized';

const reducer = combineReducers({
  [cartName]: cart,
  [configName]: config,
  [headerName]: header,
  [orderName]: order,
  [sightsName]: sights,
  [userName]: user,
  [unauthorizedName]: unauthorized,
});

export default reducer;
