import React from 'react';
import QueryTable from '../components/QueryTable';

export default function Q9() {
  return (
    <QueryTable
      path="/q9"
      title="Q9 — Passengers & their reservations"
      columns={[
        { key: 'PFName', label: 'First Name' },
        { key: 'PLName', label: 'Last Name' },
        { key: 'Rid',    label: 'Reservation ID' },
        { key: 'RFid',   label: 'Flight ID' },
      ]}
    />
  );
}
