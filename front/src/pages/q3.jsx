import React from 'react';
import QueryTable from '../components/QueryTable';

export default function Q3() {
  return (
    <QueryTable
      path="/q3"
      title="Q3 — Tickets with passenger & flight status"
      columns={[
        { key: 'Tid',     label: 'Ticket ID' },
        { key: 'PFName',  label: 'First Name' },
        { key: 'PLName',  label: 'Last Name' },
        { key: 'FStatus', label: 'Flight Status' },
        { key: 'Tprice',  label: 'Price' },
      ]}
    />
  );
}
