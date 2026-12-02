// free signals: https://194-242-56-10.sslip.io/m/gh
import { IGunHookContext, GunPeer } from '.';

export type GunHookCallbackBye = (
  this: IGunHookContext<GunPeer>,
  peer: GunPeer
) => void;
