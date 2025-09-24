import React from 'react';
import QueryTable from '../components/QueryTable';

export default function Q10() {
  return (
    <QueryTable
      path="/q10"
      title="Q10 — Flights to Atlanta (with airline)"
      columns={[
        { key: 'Fid',           label: 'Flight ID' },
        { key: 'airline',       label: 'Airline' },
        { key: 'FStat',         label: 'Status' },
        { key: 'departure_city',label: 'Departure City' },
      ]}
    />
  );
}
