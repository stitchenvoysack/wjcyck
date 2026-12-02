// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export declare class WebViewWorker {
    private sendToMain;
    constructor(sendToMain: (message: string) => void);
    onMainMessage(message: string): Promise<void>;
    send(data: any): Promise<void>;
}
