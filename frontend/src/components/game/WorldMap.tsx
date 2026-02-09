'use client';

interface Location {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlocked: boolean;
  completed?: boolean;
}

interface WorldMapProps {
  locations: Location[];
  currentLocation?: string;
  onLocationClick?: (locationId: string) => void;
}

export default function WorldMap({ locations, currentLocation, onLocationClick }: WorldMapProps) {
  if (!locations || locations.length === 0) {
    return (
      <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-lg shadow-lg border-2 border-green-400">
        <p className="text-gray-600 text-center">Loading locations...</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-lg shadow-lg border-2 border-green-400">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {locations.map((location) => (
          <button
            key={location.id}
            onClick={() => onLocationClick?.(location.id)}
            disabled={!location.unlocked}
            className={`p-4 rounded-lg border-2 transition-all transform ${
              location.unlocked
                ? location.id === currentLocation
                  ? 'bg-blue-200 border-blue-500 scale-105 shadow-lg'
                  : 'bg-white border-gray-300 hover:border-blue-400 hover:scale-105 cursor-pointer'
                : 'bg-gray-100 border-gray-200 opacity-50 cursor-not-allowed'
            } ${location.completed ? 'ring-2 ring-green-400' : ''}`}
          >
            <div className="text-4xl mb-2">{location.icon}</div>
            <div className="font-semibold text-sm">{location.name}</div>
            {location.completed && (
              <div className="text-green-600 text-xs mt-1">✅ Done</div>
            )}
            {!location.unlocked && (
              <div className="text-gray-400 text-xs mt-1">🔒 Locked</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
