// free signals: https://194-242-56-10.sslip.io/m/gh
export type GunCallbackUserCreate = (
  ack: { ok: 0; pub: string } | { err: string }
) => void;
