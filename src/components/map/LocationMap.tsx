import 'leaflet/dist/leaflet.css';
import { map as createMap, marker, tileLayer } from 'leaflet';
import { useEffect, useRef } from 'react';
import { markerIcon } from './markerIcon';

const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const ATTRIBUTION =
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const MAX_ZOOM = 19;

interface LocationMapProps {
    lat: number;
    lng: number;
    label: string;
    zoom?: number;
}

/**
 * Карта Leaflet із OpenStreetMap і маркером. Створюється в `useEffect` і знищується у cleanup,
 * інакше Leaflet скаржився б на повторну ініціалізацію контейнера.
 */
export function LocationMap({ lat, lng, label, zoom = 15 }: LocationMapProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;

        if (!container) {
            return;
        }

        // Карта лежить усередині сторінки, що прокручується, тому колесо миші має
        // прокручувати сторінку, а не масштабувати карту.
        const instance = createMap(container, { scrollWheelZoom: false }).setView([lat, lng], zoom);

        tileLayer(TILE_URL, { maxZoom: MAX_ZOOM, attribution: ATTRIBUTION }).addTo(instance);

        const popup = document.createElement('span');
        popup.textContent = label;
        marker([lat, lng], { icon: markerIcon, title: label })
            .addTo(instance)
            .bindPopup(popup)
            .openPopup();

        return () => {
            instance.remove();
        };
    }, [lat, lng, label, zoom]);

    return <div ref={containerRef} className="location-map" role="region" aria-label={`Map: ${label}`} />;
}
