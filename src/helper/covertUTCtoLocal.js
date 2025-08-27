import { toZonedTime } from 'date-fns-tz';

export function convertUtcToLocal(utcTimeString, tzOffset) {

    const utcDate = new Date(utcTimeString + 'Z');



    const offsetHours = tzOffset / 3600;
    const sign = offsetHours >= 0 ? '+' : '-';
    const formattedHours = String(Math.abs(offsetHours)).padStart(2, '0');
    const offsetString = `${sign}${formattedHours}:00`;

    console.log(offsetString);


    const localDate = toZonedTime(utcDate, offsetString);


    return localDate
}