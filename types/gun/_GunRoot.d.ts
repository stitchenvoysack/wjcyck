// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { GunOptions, IGunInstanceHookHandler } from '.';

export interface _GunRoot extends IGunInstanceHookHandler {
  $: { _: _GunRoot };

  /**
   * Current GUN options
   */
  opt: GunOptions;
}
