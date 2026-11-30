import type { ReactNode } from 'react';
import { cantina } from '../content/cantina';
import { groupedHours } from '../lib/hours';

function AddressLine({ children }: { children: ReactNode }) {
  return <span className="block">{children}</span>;
}

const addressLines: ReactNode = (
  <>
    <AddressLine>Main Plaza, 115 N Main Ave</AddressLine>
    <AddressLine>San Antonio, TX 78205</AddressLine>
    <AddressLine>On Main Plaza, between Commerce Street and Dolorosa Street, in front of San Fernando Cathedral</AddressLine>
  </>
);

export function CantinaAddress({ className }: { className?: string }) {
  if (!addressLines) return null;
  return <address className={className}>{addressLines}</address>;
}

const schedule = groupedHours(cantina.hours);

export function CantinaHours() {
  if (!schedule.length) return null;
  return (
    <ul className="mt-2 text-[.95rem]">
      {schedule.map(group => (
        <li key={group.label} className="grid grid-cols-[minmax(5.5rem,auto)_1fr] gap-x-4 border-b-2 border-dotted border-band-line py-2.5">
          <span className="font-bold">{group.label}</span>
          <span className="grid gap-0.5">
            {group.services.length ? group.services.map(service => (
              <span key={service.label} className="flex flex-wrap justify-between gap-x-3">
                <span className="text-band-muted">{service.label}</span><span className="tabular-nums">{service.hours}</span>
              </span>
            )) : <span className="text-band-muted">Closed</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}
