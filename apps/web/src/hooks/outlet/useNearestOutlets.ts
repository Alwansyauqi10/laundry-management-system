import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import type { Address } from "@/lib/address.api";
import { calculateDistance } from "@/lib/distance";
import { getAllOutlets, type Outlet } from "@/lib/outlet.api";

export interface OutletWithDistance {
  outlet: Outlet;
  distance: number;
  isServiceable: boolean;
}

export function useNearestOutlet(address?: Address) {
  const query = useQuery({
    queryKey: ["available-outlets"],
    queryFn: getAllOutlets,
  });

  const outlets = useMemo<OutletWithDistance[]>(() => {
    if (!address || !query.data?.length) return [];

    const latitude = Number(address.latitude);
    const longitude = Number(address.longitude);

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      return [];
    }

    return query.data
      .map((outlet) => {
        const outletLatitude = Number(outlet.latitude);
        const outletLongitude = Number(outlet.longitude);

        if (
          !Number.isFinite(outletLatitude) ||
          !Number.isFinite(outletLongitude)
        ) {
          return null;
        }

        const distance = calculateDistance(
          { latitude, longitude },
          {
            latitude: outletLatitude,
            longitude: outletLongitude,
          },
        );

        return {
          outlet,
          distance,
          isServiceable: distance <= Number(outlet.serviceRadiusKm),
        };
      })
      .filter((item): item is OutletWithDistance => item !== null)
      .sort((first, second) => first.distance - second.distance);
  }, [address, query.data]);

  return {
    ...query,
    outlets,
    nearest: outlets[0] ?? null,
  };
}
