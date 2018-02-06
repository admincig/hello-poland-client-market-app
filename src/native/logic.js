import _cloneDeep from 'lodash/cloneDeep';
import { logic as cartLogic } from '../shared/redux/cart';
import { logic as configLogic } from '../shared/redux/config';
import { logic as orderLogic } from '../shared/redux/order';
import { logic as sightsLogic } from '../shared/redux/sights';
import { logic as userLogic } from '../shared/redux/user';
import { logic as unauthorizedLogic } from '../shared/redux/unauthorized';

import { parseLogic } from '../shared/services/redux-commons';

const nativeConfigLogic = _cloneDeep(configLogic);
delete nativeConfigLogic.fetchViewsOnAuthChangeLogic;

export default parseLogic({
  ...cartLogic,
  ...nativeConfigLogic,
  ...orderLogic,
  ...sightsLogic,
  ...userLogic,
  ...unauthorizedLogic,
});
