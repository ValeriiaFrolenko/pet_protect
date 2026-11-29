import { lazy, Suspense } from 'react';
import { ErrorBoundary } from '../../components/ErrorBoundary';
import { LoadingState } from '../../components/LoadingState';
import { SHELTER } from '../../app/shelter';
import { toOpenStreetMapHref } from '../../lib/contacts';

// Leaflet має значний розмір, тому завантажується окремим чанком лише на сторінці контактів.
const LocationMap = lazy(() =>
    import('../../components/map/LocationMap').then((module) => ({ default: module.LocationMap })),
);

const { lat, lng } = SHELTER.location;

function MapUnavailable() {
    return (
        <p className="state state--error" role="alert">
            The map could not be loaded.{' '}
            <a href={toOpenStreetMapHref(lat, lng)} target="_blank" rel="noreferrer">
                Open it on OpenStreetMap
            </a>
            .
        </p>
    );
}

/**
 * Карта притулку з обробкою помилки завантаження: замість карти показується посилання на
 * OpenStreetMap, а решта сторінки залишається доступною.
 */
export function ShelterMap() {
    return (
        <ErrorBoundary fallback={<MapUnavailable />}>
            <Suspense fallback={<LoadingState />}>
                <LocationMap lat={lat} lng={lng} label={SHELTER.name} />
            </Suspense>
        </ErrorBoundary>
    );
}
