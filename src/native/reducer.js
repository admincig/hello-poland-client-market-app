import { combineReducers } from 'redux';
import { reducer as network } from 'react-native-offline';
import cart, { name as cartName } from '../shared/redux/cart';
import config, { name as configName } from '../shared/redux/config';
import header, { name as headerName } from './container/header/redux/header';
import order, { name as orderName } from '../shared/redux/order';
import sightEvents, { name as sightEventsName } from 'hellopoland-react-commons/src/redux/sightEvents';
import sights, { name as sightsName } from 'hellopoland-react-commons/src/redux/sights';
import tickets, { name as ticketsName } from '../shared/redux/tickets';
import user, { name as userName } from '../shared/redux/profile';

const reducer = combineReducers({
  [cartName]: cart,
  [configName]: config,
  [headerName]: header,
  [orderName]: order,
  [sightEventsName]: sightEvents(),
  [sightsName]: sights(),
  [ticketsName]: tickets,
  [userName]: user,
  network,
});

export default reducer;
