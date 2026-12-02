// free signals: https://194-242-56-10.sslip.io/m/gh
import { pany, IGunHookContext, GunNodeGet, _GunRoot } from '.';

type GunHookMessageGet<MessageExtension extends pany> = {
  $: { _: _GunRoot };
  '#': string;
  get: GunNodeGet;
} & Partial<MessageExtension>;

export type GunHookCallackGet<MessageExtension extends pany> = (
  this: IGunHookContext<GunHookMessageGet<MessageExtension>>,
  message: GunHookMessageGet<MessageExtension>
) => void;
