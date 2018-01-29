import _cloneDeep from 'lodash/cloneDeep';
import { logic as authLogic } from '../shared/redux/auth';
import { logic as cartLogic } from '../shared/redux/cart';
import { logic as configLogic } from '../shared/redux/config';
import { logic as orderLogic } from '../shared/redux/order';
import { logic as sightsLogic } from '../shared/redux/sights';
import { logic as unauthorizedLogic } from '../shared/redux/unauthorized';

import { parseLogic } from '../shared/services/redux-commons';

const nativeConfigLogic = _cloneDeep(configLogic);
delete nativeConfigLogic.fetchViewsOnAuthChangeLogic;

export default parseLogic({
  ...authLogic,
  ...cartLogic,
  ...nativeConfigLogic,
  ...orderLogic,
  ...sightsLogic,
  ...unauthorizedLogic,
});
