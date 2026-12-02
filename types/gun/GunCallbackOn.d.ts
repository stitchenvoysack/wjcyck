// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { GunDataNode, GunHookMessagePut, IGunOnEvent, GunSchema } from '.';

export type GunCallbackOn<V extends GunSchema, K extends string> = (
  data: GunDataNode<V>,
  key: K,
  message: GunHookMessagePut,
  event: IGunOnEvent
) => void;
