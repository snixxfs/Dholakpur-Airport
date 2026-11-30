/**
 * Real-time diurnal flight scheduling engine for BLR / VDLP
 * Adjusts arrival flow based on realistic peak arrival waves
 * (Morning domestic bank 06:00-09:30, evening international bank 20:00-23:30).
 */

export interface ScheduledFlightSlot {
  slotTime: string; // e.g. "08:15"
  flightNumber: string;
  airlineCode: string;
  destinationCode: string;
  aircraftModel: string;
}

export function getDiurnalTrafficFactor(simClockSeconds: number): number {
  // Map simulated clock to 24-hour cycle
  const hour = (Math.floor(simClockSeconds / 60) % 24);
  // Morning bank (6-10) or Evening bank (19-23)
  if ((hour >= 6 && hour <= 10) || (hour >= 19 && hour <= 23)) {
    return 1.45; // High rush hour
  }
  if (hour >= 1 && hour <= 5) {
    return 0.55; // Late night cargo lull
  }
  return 1.0; // Normal daytime flow
}

export function generateFlightSlots(): ScheduledFlightSlot[] {
  return [
    { slotTime: '06:15', flightNumber: '6E-204', airlineCode: '6E', destinationCode: 'DEL', aircraftModel: 'Airbus A321' },
    { slotTime: '07:30', flightNumber: 'AI-502', airlineCode: 'AI', destinationCode: 'BOM', aircraftModel: 'Boeing 787-9' },
    { slotTime: '08:45', flightNumber: 'EK-501', airlineCode: 'EK', destinationCode: 'DXB', aircraftModel: 'Airbus A380' },
    { slotTime: '11:20', flightNumber: 'SQ-503', airlineCode: 'SQ', destinationCode: 'SIN', aircraftModel: 'Airbus A350-900' },
    { slotTime: '14:10', flightNumber: '6E-412', airlineCode: '6E', destinationCode: 'GOI', aircraftModel: 'Airbus A320' },
    { slotTime: '18:50', flightNumber: 'BA-118', airlineCode: 'BA', destinationCode: 'LHR', aircraftModel: 'Boeing 777-300ER' },
  ];
}
