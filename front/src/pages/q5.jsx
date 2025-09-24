import React from 'react';
import QueryTable from '../components/QueryTable';

export default function Q5() {
  return (
    <QueryTable
      path="/q5"
      title="Q5 — Flight legs (dep/arr & times)"
      columns={[
        { key: 'flight_id', label: 'Flight ID' },
        { key: 'departure', label: 'Departure' },
        { key: 'arrival',   label: 'Arrival' },
        { key: 'FDeptT',    label: 'Dep Time' },
        { key: 'FArrT',     label: 'Arr Time' },
      ]}
    />
  );
}
