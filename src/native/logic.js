import _cloneDeep from 'lodash/cloneDeep';
import { parseReduxLogic } from '@hello-poland/commons/utils/redux';
import { logic as cartLogic } from '@hello-poland/commons/redux/cart';
import { logic as configLogic } from '../shared/redux/config';
import { logic as newsLogic } from '../shared/redux/news';
import { logic as orderLogic } from '@hello-poland/commons/redux/order';
import { logic as sightEventsLogic } from '@hello-poland/commons/redux/sightEvents';
import { logic as sightEventsFiltersLogic } from '../shared/redux/sightEventsFilters';
import { logic as sightsLogic } from '@hello-poland/commons/redux/sights';
import { logic as ticketsLogic } from '../shared/redux/tickets';
import { logic as profileLogic } from '@hello-poland/commons/redux/profile';

const nativeConfigLogic = _cloneDeep(configLogic);
delete nativeConfigLogic.fetchViewsOnAuthChangeLogic;

export default parseReduxLogic({
  cartLogic,
  nativeConfigLogic,
  newsLogic,
  orderLogic,
  sightEventsLogic,
  sightEventsFiltersLogic,
  sightsLogic,
  ticketsLogic,
  profileLogic,
});
