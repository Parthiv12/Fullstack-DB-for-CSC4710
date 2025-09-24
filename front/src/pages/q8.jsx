import React from 'react';
import QueryTable from '../components/QueryTable';

export default function Q8() {
  return (
    <QueryTable
      path="/q8"
      title="Q8 — Flight ticket prices (joined via reservations)"
      columns={[
        { key: 'Fid',          label: 'Flight ID' },
        { key: 'ticket_price', label: 'Ticket Price' },
      ]}
    />
  );
}
