import { ReservationDTO, ReservationStatus } from '../dto/reservation.dto';

export function transformOtaHotelResNotif(
  xmlObj: any,
  hotelId: string,
): ReservationDTO[] {
  const reservations =
    xmlObj?.OTA_HotelResNotifRS?.HotelReservations?.HotelReservation ||
    xmlObj?.HotelReservations?.HotelReservation ||
    [];

  const list = Array.isArray(reservations) ? reservations : [reservations];

  return list.filter(Boolean).map((res: any) => {
    const uniqueId = res?.UniqueID?.['@ID'] ?? res?.UniqueID?.[0]?.['@ID'];

    const roomStay = res?.RoomStays?.RoomStay?.[0] ?? res?.RoomStays?.RoomStay;
    const timeSpan = roomStay?.TimeSpan;
    const guestCounts = roomStay?.GuestCounts?.GuestCount || [];
    const total = roomStay?.Total;

    const adults = Number(
      guestCounts.find((g: any) => g?.['@AgeQualifyingCode'] === '10')?.[
        '@Count'
      ] ?? 0,
    );
    const children = Number(
      guestCounts.find((g: any) => g?.['@AgeQualifyingCode'] === '8')?.[
        '@Count'
      ] ?? 0,
    );

    const dto: ReservationDTO = {
      source: 'BOOKING_COM',
      bookingId: String(uniqueId ?? ''),
      status: mapStatus(res?.['@ResStatus']),
      hotelId,
      checkIn: timeSpan?.['@Start'] ?? '',
      checkOut: timeSpan?.['@End'] ?? '',
      guestName: extractPrimaryGuestName(res),
      adults,
      children,
      totalAmount: total?.['@AmountAfterTax']
        ? Number(total['@AmountAfterTax'])
        : undefined,
      currency: total?.['@CurrencyCode'],
      roomExternalId: getRoomExternalId(roomStay) || undefined,
      raw: res,
    };
    return dto;
  });
}

function mapStatus(val?: string): ReservationStatus {
  switch ((val || '').toLowerCase()) {
    case 'modify':
      return 'MODIFIED';
    case 'cancel':
      return 'CANCELLED';
    case 'noshow':
      return 'NO_SHOW';
    default:
      return 'NEW';
  }
}

function getRoomExternalId(roomStay: any): string | null {
  const roomType = roomStay?.RoomTypes?.RoomType?.['@RoomTypeCode'];
  const ratePlan = roomStay?.RatePlans?.RatePlan?.['@RatePlanCode'];
  const id = [roomType, ratePlan].filter(Boolean).join(':');
  return id || null;
}

function extractPrimaryGuestName(res: any): string {
  const guest = res?.ResGuests?.ResGuest?.[0] ?? res?.ResGuests?.ResGuest;
  const name = guest?.Profiles?.Profile?.Customer?.PersonName;
  const given = name?.GivenName ?? '';
  const surname = name?.Surname ?? '';
  return `${given} ${surname}`.trim() || 'Guest';
}
