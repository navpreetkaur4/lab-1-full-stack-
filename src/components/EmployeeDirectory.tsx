import React from "react";
import type { Employee } from "../data/employees";
import { employees } from "../data/employees";

export const EmployeeList: React.FC = () => {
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
            {emps.map((emp: Employee) => (
              <li key={emp.name}>{emp.name}</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
};
