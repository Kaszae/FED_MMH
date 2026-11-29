import { useState } from 'react';
import type { Location } from '../domain/types';
import { HeartIcon } from './Icons';

interface LocationCardProps {
    location: Location;
}

export default function LocationCard({ location }: LocationCardProps) {
    const [likes, setLikes] = useState(0);

    // Street, ZIP and city are optional: keep only the parts that exist
    const cityLine = [location.zip, location.city].filter(Boolean).join(' ');
    const address = [location.street, cityLine].filter(Boolean).join(', ');

    return (
        <li data-testid="location-item" className="card flex flex-col">
            <h3 data-testid="location-title" className="text-2xl wrap-anywhere">
                {location.title}
            </h3>
            <p data-testid="location-address" className="mt-1 wrap-anywhere">
                {address}
            </p>
            <p data-testid="location-impact" className="mt-2 font-bold">
                {location.pos_neg_impact}
            </p>
            {/* Only positive locations can be liked; mt-auto + self-end put the button bottom right */}
            {location.pos_neg_impact === 'positive' && (
                <button
                    type="button"
                    data-testid="like-button"
                    className="button button--outline button--small mt-auto self-end"
                    onClick={() => setLikes((current) => current + 1)}
                >
                    <HeartIcon />
                    {/* Hidden visually, but screen readers still announce "Like" */}
                    <span className="sr-only">Like</span>
                    <span data-testid="location-likes">{likes}</span>
                </button>
            )}
        </li>
    );
}
