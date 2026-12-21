type SavedAddressMapProps = {
  latitude: string;
  longitude: string;
};

export default function SavedAddressMap({
  latitude,
  longitude,
}: SavedAddressMapProps) {
  const lat = Number(latitude);
  const lon = Number(longitude);

  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    return (
      <div className="flex h-48 items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-500">
        Map preview unavailable
      </div>
    );
  }

  const offset = 0.005;
  const bounds = [lon - offset, lat - offset, lon + offset, lat + offset].join(
    ",",
  );

  const mapUrl =
    `https://www.openstreetmap.org/export/embed.html?bbox=${bounds}` +
    `&layer=mapnik&marker=${lat},${lon}`;

  return (
    <iframe
      title="Saved address map"
      src={mapUrl}
      loading="lazy"
      className="h-48 w-full rounded-xl border-0"
    />
  );
}
