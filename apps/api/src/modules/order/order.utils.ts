type AddressCoordinates = {
  latitude: string;
  longitude: string;
};

type OutletCoordinates = {
  latitude: string;
  longitude: string;
  serviceRadiusKm: string;
};

type Coordinates = [number, number, number, number, number];

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

export const calculateDistance = (
  latitude1: number,
  longitude1: number,
  latitude2: number,
  longitude2: number,
) => {
  const dLatitude = toRadians(latitude2 - latitude1);
  const dLongitude = toRadians(longitude2 - longitude1);

  const a =
    Math.sin(dLatitude / 2) ** 2 +
    Math.cos(toRadians(latitude1)) *
      Math.cos(toRadians(latitude2)) *
      Math.sin(dLongitude / 2) ** 2;

  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const getCoordinates = (
  address: AddressCoordinates,
  outlet: OutletCoordinates,
): Coordinates => {
  const coordinates = [
    address.latitude,
    address.longitude,
    outlet.latitude,
    outlet.longitude,
    outlet.serviceRadiusKm,
  ].map(Number);

  if (!coordinates.every(Number.isFinite)) {
    throw new Error("Invalid address or outlet coordinates");
  }

  return coordinates as Coordinates;
};

export const validateOutletDistance = (
  address: AddressCoordinates,
  outlet: OutletCoordinates,
) => {
  const [lat1, lon1, lat2, lon2, radius] = getCoordinates(address, outlet);

  if (
    Math.abs(lat1) > 90 ||
    Math.abs(lat2) > 90 ||
    Math.abs(lon1) > 180 ||
    Math.abs(lon2) > 180 ||
    radius < 0
  ) {
    throw new Error("Invalid address or outlet coordinates");
  }

  const distance = calculateDistance(lat1, lon1, lat2, lon2);

  if (distance > radius) {
    throw new Error("Selected outlet does not serve this address");
  }
};
