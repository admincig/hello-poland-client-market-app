import { combineReducers } from 'redux';
import { reducer as network } from 'react-native-offline';
import cart, { name as cartName } from '@hello-poland/commons/redux/cart';
import config, { name as configName } from '../shared/redux/config';
import header, { name as headerName } from './container/header/redux/header';
import news, { name as newsName } from '../shared/redux/news';
import order, { name as orderName } from '@hello-poland/commons/redux/order';
import sightEvents, { name as sightEventsName } from '@hello-poland/commons/redux/sightEvents';
import sightEventsFilters, { name as sightEventsFiltersName } from '../shared/redux/sightEventsFilters';
import sights, { name as sightsName } from '@hello-poland/commons/redux/sights';
import tickets, { name as ticketsName } from '../shared/redux/tickets';
import profile, { name as profileName } from '@hello-poland/commons/redux/profile';

const reducer = combineReducers({
  [cartName]: cart(),
  [configName]: config,
  [headerName]: header,
  [newsName]: news(),
  [orderName]: order(),
  [sightEventsName]: sightEvents(),
  [sightEventsFiltersName]: sightEventsFilters,
  [sightsName]: sights(),
  [ticketsName]: tickets,
  [profileName]: profile(),
  network,
});

export default reducer;
