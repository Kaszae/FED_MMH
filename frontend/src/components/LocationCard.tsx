import { useState } from 'react';
import type { Location } from '../domain/types';

interface LocationCardProps {
    location: Location;
}

export default function LocationCard({ location }: LocationCardProps) {
    // Likes are counted in the UI only and start at 0 (not saved in the backend yet)
    const [likes, setLikes] = useState(0);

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
            {/* Only positive locations can be liked */}
            {location.pos_neg_impact === 'positive' && (
                <div className="mt-4 flex items-center gap-3">
                    <button
                        type="button"
                        data-testid="like-button"
                        className="button button--outline"
                        onClick={() => setLikes((current) => current + 1)}
                    >
                        Like
                    </button>
                    <span data-testid="location-likes">{likes}</span>
                </div>
            )}
        </li>
    );
}
