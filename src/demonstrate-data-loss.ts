import { StringEnumWithDecimalVarnames } from './generated/types.gen.js';

const keys = Object.keys(StringEnumWithDecimalVarnames);
console.log('Schema x-enum-varnames: ["101.147", "90.20", "90.35"]');
console.log('Object.keys(...):       ', JSON.stringify(keys));
console.log();
console.log('"90.20" preserved?', keys.includes('90.20'));
console.log('"90.2"  present?  ', keys.includes('90.2'));
