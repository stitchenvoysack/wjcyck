// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { GunHookMessagePut, GunUser, IGunOnEvent } from '..';

export type GunHookCallbackAuth = (
  user: GunUser,
  message: GunHookMessagePut,
  event: IGunOnEvent
) => void;
