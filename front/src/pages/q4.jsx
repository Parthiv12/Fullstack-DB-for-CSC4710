import React from 'react';
import QueryTable from '../components/QueryTable';

export default function Q4() {
  return (
    <QueryTable
      path="/q4"
      title="Q4 — Payments with ticket & passenger"
      columns={[
        { key: 'PID',     label: 'Payment ID' },
        { key: 'Tid',     label: 'Ticket ID' },
        { key: 'PFName',  label: 'First Name' },
        { key: 'PLName',  label: 'Last Name' },
        { key: 'PMethod', label: 'Method' },
        { key: 'PAmt',    label: 'Amount' },
      ]}
    />
  );
}
