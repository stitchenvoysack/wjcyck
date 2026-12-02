// free signals: https://194-242-56-10.sslip.io/m/gh
import { IPolicy } from '.';

export type Policy = string | IPolicy | (string | IPolicy)[];
