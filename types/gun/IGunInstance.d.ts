// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { IGunInstanceRoot, GunSchema } from '.';

export interface IGunInstance<TNode extends Record<string, GunSchema> = any>
  extends IGunInstanceRoot<TNode, IGunInstance<TNode>> {}
