// free signals: https://194-242-56-10.sslip.io/m/gh
import { GunHookCallbackAuth } from '..';

import {} from '../gun/IGunInstanceHookHandler';
declare module '../gun/IGunInstanceHookHandler' {
  export interface IGunInstanceHookHandler {
    /** Called upon successful user authentication */
    on(event: 'auth', callback: GunHookCallbackAuth): void;
  }
}
