import type { Location } from '../domain/types';

interface LocationCardProps {
    location: Location;
}

export default function LocationCard({ location }: LocationCardProps) {
    // Street, ZIP and city are optional: keep only the parts that exist
    const cityLine = [location.zip, location.city].filter(Boolean).join(' ');
    const address = [location.street, cityLine].filter(Boolean).join(', ');

    return (
        <li data-testid="location-item" className="card">
            <h3 data-testid="location-title" className="text-2xl">
                {location.title}
            </h3>
            <p data-testid="location-address" className="mt-1">
                {address}
            </p>
            <p data-testid="location-impact" className="mt-2 font-bold">
                {location.pos_neg_impact}
            </p>
        </li>
    );
}
