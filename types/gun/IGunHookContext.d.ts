// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export interface IGunHookContext<T> {
  off: () => void;
  to: {
    next: (subject: T) => void;
  };
}
