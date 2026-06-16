import { Aperture, Camera, MapPin, Smile } from 'lucide-react';

const stats = [
  { label: 'Projects Completed', value: '250+', icon: Camera },
  { label: 'Happy Clients', value: '150+', icon: Smile },
  { label: 'Years Experience', value: '5+', icon: Aperture },
  { label: 'Locations Covered', value: '10+', icon: MapPin }
];

export default function Stats({ dark = false }) {
  return (
    <div className={`stats-grid ${dark ? 'stats-grid-dark' : ''}`}>
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="stat-card">
            <Icon size={32} />
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        );
      })}
    </div>
  );
}
