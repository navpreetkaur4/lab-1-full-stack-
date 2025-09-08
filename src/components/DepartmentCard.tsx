import React from 'react';

interface Props { name: string; employees: string[]; }

const DepartmentCard: React.FC<Props> = ({ name, employees }) => (
  <section className="department">
    <h4>{name}</h4>
    <ul>
      {employees.map(emp => <li key={emp}>{emp}</li>)}
    </ul>
  </section>
);

export default DepartmentCard;
