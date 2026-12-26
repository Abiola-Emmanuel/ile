import { useListings } from "@/context/ListingContext";
import { router } from "expo-router";
import MapView, { Marker } from "react-native-maps";

export default function Map() {
  const { listings } = useListings();

  return (
    <MapView
      style={{ flex: 1 }}
      initialRegion={{
        latitude: 4.8242,
        longitude: 7.0336,
        latitudeDelta: 0.12,
        longitudeDelta: 0.12,
      }}
    >
      {listings
        .filter((l) => l.lat != null && l.lng != null)
        .map((l) => (
          <Marker
            key={l.id}
            coordinate={{ latitude: l.lat!, longitude: l.lng! }}
            title={l.title}
            description={`₦${l.price_ngn.toLocaleString()}`}
            onCalloutPress={() =>
              router.push({ pathname: "/listing/[id]", params: { id: l.id } })
            }
          />
        ))}
    </MapView>
  );
}