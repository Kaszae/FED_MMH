import type { Role } from '../domain/types';
import { LogoutIcon, PlusIcon } from './Icons';

interface NavBarProps {
    role: Role;
    onLogout: () => void;
}

export default function NavBar({ role, onLogout }: NavBarProps) {
    return (
        <nav className="ml-auto flex flex-wrap gap-3">
            {/* Only admins see "Add Location"; it stays disabled until the feature exists */}
            {role === 'admin' && (
                <button type="button" className="button button--small" disabled>
                    <PlusIcon />
                    Add Location
                </button>
            )}
            <button
                type="button"
                className="button button--outline button--small"
                onClick={onLogout}
            >
                <LogoutIcon />
                Logout
            </button>
        </nav>
    );
}
