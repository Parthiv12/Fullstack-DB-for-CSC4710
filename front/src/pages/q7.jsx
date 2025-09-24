import React from 'react';
import QueryTable from '../components/QueryTable';

export default function Q7() {
  return (
    <QueryTable
      path="/q7"
      title="Q7 — First-class reservations & flight status"
      columns={[
        { key: 'PFName', label: 'First Name' },
        { key: 'PLName', label: 'Last Name' },
        { key: 'RFid',   label: 'Flight ID' },
        { key: 'RClass', label: 'Class' },
        { key: 'FStatus',label: 'Flight Status' },
      ]}
    />
  );
}
