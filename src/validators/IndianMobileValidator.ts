import { DocCheckTypes } from "../constants/DocCheckTypes";
import { ResponseMessage } from "../models/ResponseMessage";

export function validateIndianMobileNumber(phone_no: string | number): ResponseMessage {
    phone_no = phone_no.toString();
    let normalized = phone_no.replace(/[\s-]+/g, '');

    if (normalized.startsWith('+91') && normalized.length === 13) {
        normalized = normalized.slice(3);
    } else if (normalized.startsWith('91') && normalized.length === 12) {
        normalized = normalized.slice(2);
    } else if (normalized.startsWith('0') && normalized.length === 11) {
        normalized = normalized.slice(1);
    }

    if (!/^\d+$/.test(normalized)) {
        return new ResponseMessage(false, normalized, "Mobile number should only contain digits", DocCheckTypes.PHONE);
    }

    if (normalized.length != 10) {
        return new ResponseMessage(false, normalized, "Mobile number should be 10 digits in length", DocCheckTypes.PHONE);
    }

    if (!/^[6-9]\d{9}$/.test(normalized)) {
        return new ResponseMessage(false, normalized, "Mobile number should start with 6, 7, 8 or 9", DocCheckTypes.PHONE);
    }

    return new ResponseMessage(true, normalized, "Mobile number is valid", DocCheckTypes.PHONE);
}
