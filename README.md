# indian-id-validator

[![npm version](https://img.shields.io/npm/v/indian-id-validator.svg)](https://www.npmjs.com/package/indian-id-validator)
[![license](https://img.shields.io/npm/l/indian-id-validator.svg)](./LICENSE)

A lightweight TypeScript/JavaScript library for validating common Indian identity documents and numbers — Aadhaar, PAN, GST, mobile numbers, and Voter ID (EPIC).

Ships as ESM and CommonJS builds with full TypeScript type declarations, so it works in both modern (`import`) and legacy (`require`) Node/browser setups.

## Installation

```bash
npm install indian-id-validator
```

## Usage

```ts
import { ValidateAadhar, validatePanNumber, validateGstNumber, validateIndianMobileNumber, validateVoterId } from 'indian-id-validator';

ValidateAadhar('7014 2424 2674');
// { result: true, input: '701424242674', message: 'Aadhaar number is valid', type: 'AADHAR' }

validatePanNumber('EXDPB4910A');
// { result: true, input: 'EXDPB4910A', message: 'PAN number is valid', type: 'PAN' }

validateGstNumber('27AAGCG4576J1Z6');
// { result: true, input: '27AAGCG4576J1Z6', message: 'GST number is valid', type: 'GST' }

validateIndianMobileNumber('+91 98765 43210');
// { result: true, input: '9876543210', message: 'Mobile number is valid', type: 'PHONE' }

validateVoterId('ABC1234567');
// { result: true, input: 'ABC1234567', message: 'Voter ID (EPIC) number is valid', type: 'VOTER_ID' }
```

Every validator returns a consistent `ResponseMessage` object:

```ts
{
  result: boolean;   // whether the input is valid
  input: string;     // the normalized input that was checked
  message: string;   // human-readable explanation
  type: string;       // document type, e.g. "AADHAR" | "PAN" | "GST" | "PHONE" | "VOTER_ID"
}
```

## Validators

| Function | Document | Status |
|---|---|---|
| `ValidateAadhar(aadhar_no)` | Aadhaar number | ✅ Implemented — checks length, digit-only input, and Verhoeff checksum |
| `validatePanNumber(pan_no)` | PAN number | ✅ Implemented — checks length and format (`AAAAA9999A`) |
| `validateGstNumber(gst_no)` | GSTIN | ✅ Implemented — checks format and the GSTN mod-36 checksum digit |
| `validateIndianMobileNumber(phone_no)` | Mobile number | ✅ Implemented — normalizes `+91`/`91`/`0` prefixes and checks length + leading digit |
| `validateVoterId(voter_id)` | Voter ID (EPIC number) | ✅ Implemented — checks format (3 letters + 7 digits) |

## Project status

Aadhaar, PAN, GST, mobile number, and Voter ID validation are all implemented and covered by tests.

## Development

```bash
npm install
npm run build       # builds ESM + CJS + type declarations via Vite
npm run type-check  # TypeScript type checking
npm test            # builds, then runs the test suite (Node's built-in test runner)
```

## License

Apache-2.0 © [Maruti Bandagar](https://github.com/MarutiBandagar9121)
