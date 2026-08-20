import { DocCheckTypes } from "../constants/DocCheckTypes";
import { ResponseMessage } from "../models/ResponseMessage";

// GSTIN check-digit alphabet, per the algorithm published on the GSTN portal.
const GSTIN_CODEPOINT_CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// State code (00-38) + 10-char PAN + entity code + 'Z' + checksum.
const GSTIN_REGEX = /^([0-2][0-9]|3[0-8])[A-Z]{3}[ABCFGHLJPTK][A-Z]\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/;

// Luhn mod-36 checksum, walked right-to-left over the first 14 characters.
function calculateGstChecksum(gstinBody: string): string {
    const mod = GSTIN_CODEPOINT_CHARS.length;
    let factor = 2;
    let sum = 0;

    for (let i = gstinBody.length - 1; i >= 0; i--) {
        const codePoint = GSTIN_CODEPOINT_CHARS.indexOf(gstinBody[i]);
        let digit = factor * codePoint;
        factor = factor === 2 ? 1 : 2;
        digit = Math.floor(digit / mod) + (digit % mod);
        sum += digit;
    }

    const checkCodePoint = (mod - (sum % mod)) % mod;
    return GSTIN_CODEPOINT_CHARS[checkCodePoint];
}

export function validateGstNumber(gst_no: string): ResponseMessage {
    gst_no = gst_no.trim().toUpperCase();

    if (gst_no.length != 15) {
        return new ResponseMessage(false, gst_no, "GST number should be 15 characters in length", DocCheckTypes.GST);
    }

    if (!GSTIN_REGEX.test(gst_no)) {
        return new ResponseMessage(false, gst_no, "GST number is not valid", DocCheckTypes.GST);
    }

    if (calculateGstChecksum(gst_no.slice(0, 14)) != gst_no[14]) {
        return new ResponseMessage(false, gst_no, "GST number is not valid. Checksum validation failed.", DocCheckTypes.GST);
    }

    return new ResponseMessage(true, gst_no, "GST number is valid", DocCheckTypes.GST);
}
