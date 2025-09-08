import React from "react";
import { Employee, employees } from "../data/employees";

export const EmployeeList: React.FC = () => {
  // Group employees by department
  const departments = employees.reduce((acc: Record<string, Employee[]>, emp) => {
    if (!acc[emp.department]) acc[emp.department] = [];
    acc[emp.department].push(emp);
    return acc;
  }, {});

  return (
    <main>
      <h2>Employee Directory</h2>
      {Object.entries(departments).map(([dept, emps]) => (
        <section key={dept}>
          <h4>{dept}</h4>
          <ul>
            {emps.map(emp => (
              <li key={emp.name}>{emp.name}</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
};
