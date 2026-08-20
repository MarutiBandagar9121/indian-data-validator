import { DocCheckTypes } from "../constants/DocCheckTypes";
import { ResponseMessage } from "../models/ResponseMessage";

// EPIC number: 3 letters (state/registrar code) + 7 digits.
const VOTER_ID_REGEX = /^[A-Z]{3}[0-9]{7}$/;

export function validateVoterId(voter_id: string): ResponseMessage {
    voter_id = voter_id.trim().toUpperCase();

    if (voter_id.length != 10) {
        return new ResponseMessage(false, voter_id, "Voter ID (EPIC) number should be 10 characters in length", DocCheckTypes.VOTER_ID);
    }

    if (!VOTER_ID_REGEX.test(voter_id)) {
        return new ResponseMessage(false, voter_id, "Voter ID (EPIC) number is not valid", DocCheckTypes.VOTER_ID);
    }

    return new ResponseMessage(true, voter_id, "Voter ID (EPIC) number is valid", DocCheckTypes.VOTER_ID);
}
