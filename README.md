# indian-id-validator

[![npm version](https://img.shields.io/npm/v/indian-id-validator.svg)](https://www.npmjs.com/package/indian-id-validator)
[![license](https://img.shields.io/npm/l/indian-id-validator.svg)](./LICENSE)

A lightweight TypeScript/JavaScript library for validating common Indian identity documents and numbers — Aadhaar, PAN, GST, and mobile numbers — with more document types planned.

Ships as ESM and CommonJS builds with full TypeScript type declarations, so it works in both modern (`import`) and legacy (`require`) Node/browser setups.

## Installation

```bash
npm install indian-id-validator
```

## Usage

```ts
import { ValidateAadhar, validatePanNumber } from 'indian-id-validator';

ValidateAadhar('7014 2424 2674');
// { result: true, input: '701424242674', message: 'Aadhaar number is valid', type: 'AADHAR' }

validatePanNumber('EXDPB4910A');
// { result: true, input: 'EXDPB4910A', message: 'PAN number is valid', type: 'PAN' }
```

Every validator returns a consistent `ResponseMessage` object:

```ts
{
  result: boolean;   // whether the input is valid
  input: string;     // the normalized input that was checked
  message: string;   // human-readable explanation
  type: string;       // document type, e.g. "AADHAR" | "PAN"
}
```

## Validators

| Function | Document | Status |
|---|---|---|
| `ValidateAadhar(aadhar_no)` | Aadhaar number | ✅ Implemented — checks length, digit-only input, and Verhoeff checksum |
| `validatePanNumber(pan_no)` | PAN number | ✅ Implemented — checks length and format (`AAAAA9999A`) |
| `validateGstNumber(gst_no)` | GSTIN | 🚧 Stub — not yet implemented |
| `validateIndianMobileNumber(phone_no)` | Mobile number | 🚧 Stub — not yet implemented |
| Voter ID | Voter ID card | 🗺️ Planned — not started |

## Project status

This is an early-stage, work-in-progress package. Aadhaar and PAN validation are functional; GST and mobile number validation are placeholders (currently return `true` unconditionally) and voter ID validation hasn't been started. Contributions and feedback are welcome.

## Development

```bash
npm install
npm run build       # builds ESM + CJS + type declarations via Vite
npm run type-check  # TypeScript type checking
```

## License

Apache-2.0 © [Maruti Bandagar](https://github.com/MarutiBandagar9121)
