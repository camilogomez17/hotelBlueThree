"use client";
import type { Locale } from "../data/locales";

import { translate } from "../data/full-translations";
import HotelNameText from "./HotelNameText";
import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, ZoomControl, useMapEvents } from "react-leaflet";
import { type TouristStop } from "../data/touristGuide";
import "leaflet/dist/leaflet.css";
import "./HotelMap.css";

type MapProps = {
  stops: TouristStop[];
  language: Locale;
  requested: { number: number } | null;
  onSelect: (number: number) => void;
};

function TouristMarkers({ stops, language, requested, onSelect }: MapProps) {
  const markers = useRef(new Map<number, L.Marker>());
  const [zoom, setZoom] = useState(11);
  const map = useMapEvents({ zoomend: () => setZoom(map.getZoom()) });

  useEffect(() => {
    const observer = new ResizeObserver(() => map.invalidateSize({ debounceMoveend: true }));
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map]);

  // A new request lets guests reopen the same popup after closing it.
  useEffect(() => {
    if (!requested) return;
    const marker = markers.current.get(requested.number);
    if (!marker) return;
    map.setView(marker.getLatLng(), requested.number === 7 ? 14 : 17, { animate: false });
    marker.openPopup();
    marker.getPopup()?.getElement()?.scrollIntoView({ block: "nearest" });
  }, [map, requested]);

  return stops.map(stop => {
    // The plaza and museum face each other. Offset their badges at overview zoom.
    const offset = zoom < 16 ? (stop.number === 2 ? 14 : stop.number === 3 ? -14 : 0) : 0;
    const label = `${stop.number}. ${stop.name}${stop.number === 7 ? (language !== "es" ? translate(language, " (approximate area)") : " (zona aproximada)") : ""}`;
    const icon = L.divIcon({
      className: "tourist-marker",
      html: `<span class="tourist-number${stop.number === 7 ? " is-approximate" : ""}" style="background-color:${stop.color}">${stop.number}</span>`,
      iconSize: [28, 28],
      iconAnchor: [14 - offset, 14],
      popupAnchor: [offset, -14],
    });
    return (
      <Marker key={stop.number} position={stop.position} icon={icon} title={label}
        ref={marker => {
          if (marker) markers.current.set(stop.number, marker);
          else markers.current.delete(stop.number);
        }}
        eventHandlers={{ popupopen: () => onSelect(stop.number) }}>
        <Popup className="bluethree-popup">
          <div className="bluethree-popup-content">
            <div>
              <strong>{stop.number}. <HotelNameText text={stop.name} /></strong>
              <span>{stop.details}</span>
              {stop.mapNote && <span>{stop.mapNote}</span>}
              {stop.directions && <a href={stop.directions} target="_blank" rel="noopener noreferrer">{language !== "es" ? translate(language, "Directions ↗") : "Cómo llegar ↗"}</a>}
            </div>
          </div>
        </Popup>
      </Marker>
    );
  });
}

export default function TouristMap(props: MapProps) {
  return (
    <MapContainer className="bluethree-leaflet tourist-map"
      bounds={L.latLngBounds(props.stops.map(stop => stop.position))}
      boundsOptions={{ padding: [36, 36] }} zoomControl={false} scrollWheelZoom={false}>
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' />
      <ZoomControl position="bottomright" zoomInTitle={props.language !== "es" ? translate(props.language, "Zoom in") : "Acercar"} zoomOutTitle={props.language !== "es" ? translate(props.language, "Zoom out") : "Alejar"} />
      <TouristMarkers {...props} />
    </MapContainer>
  );
}
