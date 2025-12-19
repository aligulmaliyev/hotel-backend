import { XMLParser } from 'fast-xml-parser';

export const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@',
  allowBooleanAttributes: true,
  parseAttributeValue: false,
  parseTagValue: false,
  trimValues: true,
  isArray: (name) =>
    [
      'HotelReservation', 'RoomStays', 'RoomStay',
      'ResGuests', 'ResGuest', 'GuestCounts', 'GuestCount',
    ].includes(name),
});
