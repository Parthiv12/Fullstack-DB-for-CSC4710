import React from 'react';
import QueryTable from '../components/QueryTable';

export default function Q2() {
  return (
    <QueryTable
      path="/q2"
      title="Q2 — Reservations with passenger & seat"
      columns={[
        { key: 'Rid',        label: 'Reservation ID' },
        { key: 'PFName',     label: 'First Name' },
        { key: 'PLName',     label: 'Last Name' },
        { key: 'RFlightID',  label: 'Flight ID' },
        { key: 'Seat',       label: 'Seat' },
      ]}
    />
  );
}
