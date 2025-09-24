import React from 'react';
import QueryTable from '../components/QueryTable';

export default function Q6() {
  return (
    <QueryTable
      path="/q6"
      title="Q6 — Crew on flights"
      columns={[
        { key: 'Fid',     label: 'Flight ID' },
        { key: 'CFName',  label: 'Crew First' },
        { key: 'CLName',  label: 'Crew Last' },
        { key: 'CRole',   label: 'Role' },
      ]}
    />
  );
}
