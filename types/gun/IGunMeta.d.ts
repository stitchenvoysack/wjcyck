// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export interface IGunMeta<T extends object> {
  _: {
    '#': string;
    '>': {
      [key in keyof T]: number;
    };
  };
}
