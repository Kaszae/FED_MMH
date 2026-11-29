import { useEffect, useState } from 'react';
import LocationCard from '../components/LocationCard';
import { getLocations } from '../domain/API';
import type { Location } from '../domain/types';

interface LocationsPageProps {
    token: string;
}

export default function LocationsPage({ token }: LocationsPageProps) {
    // null = still loading
    const [locations, setLocations] = useState<Location[] | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Ignores the answer of an outdated request (e.g. after logout or a new token)
        let ignore = false;

        async function load() {
            try {
                const data = await getLocations(token);
                if (!ignore) setLocations(data);
            } catch (err) {
                if (!ignore) setError(err instanceof Error ? err.message : 'Unknown error');
            }
        }

        load();

        return () => {
            ignore = true;
        };
    }, [token]);

    if (error) return <p className="card">{error}</p>;
    if (locations === null) return <p className="card">Loading locations…</p>;

    return (
        <section>
            <h2 className="text-3xl">Locations</h2>
            <ul data-testid="location-list" className="mt-4 grid gap-4 sm:grid-cols-2">
                {locations.map((location) => (
                    <LocationCard key={location.id} location={location} />
                ))}
            </ul>
        </section>
    );
}
