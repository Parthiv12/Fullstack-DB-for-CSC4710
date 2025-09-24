import React from 'react';
import QueryTable from '../components/QueryTable';

export default function Q1() {
  return (
    <QueryTable
      path="/q1"
      title="Q1 — Flights with airline & aircraft"
      columns={[
        { key: 'fID',     label: 'Flight ID' },
        { key: 'airline', label: 'Airline' },
        { key: 'aircraft',label: 'Aircraft' },
        { key: 'Fstatus', label: 'Status' },
      ]}
    />
  );
}
