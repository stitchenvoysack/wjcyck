// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export declare function parse(text: string): Promise<any>;
export declare function stringify(value: any, waitForArrayBufferView?: boolean): Promise<string>;
export interface IArrayBufferViewWithPromise extends ArrayBufferView {
    _promise?: Promise<ArrayBufferView>;
}
