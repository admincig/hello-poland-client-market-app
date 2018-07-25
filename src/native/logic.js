import _cloneDeep from 'lodash/cloneDeep';
import { logic as cartLogic } from '../shared/redux/cart';
import { logic as configLogic } from '../shared/redux/config';
import { logic as orderLogic } from '../shared/redux/order';
import { logic as sightEventsLogic } from 'hellopoland-react-commons/src/redux/sightEvents';
import { logic as sightsLogic } from 'hellopoland-react-commons/src/redux/sights';
import { logic as ticketsLogic } from '../shared/redux/tickets';
import { logic as userLogic } from '../shared/redux/profile';

import { parseLogic } from '../shared/services/redux-commons';

const nativeConfigLogic = _cloneDeep(configLogic);
delete nativeConfigLogic.fetchViewsOnAuthChangeLogic;

export default parseLogic({
  ...cartLogic,
  ...nativeConfigLogic,
  ...orderLogic,
  ...sightEventsLogic,
  ...sightsLogic,
  ...ticketsLogic,
  ...userLogic,
});
