export const parseManagementCSV = (csvText, schema) => {
  const lines = csvText.trim().split('\n');
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  
  return lines.slice(1).map(line => {
    const values = line.split(',').map(v => v.trim());
    const obj = {};
    schema.forEach(field => {
      const idx = headers.indexOf(field.csvHeader.toLowerCase());
      if (idx !== -1) {
        obj[field.key] = values[idx];
      }
    });
    return obj;
  });
};

export const STUDENT_CSV_SCHEMA = [
  { key: 'name', csvHeader: 'Name' },
  { key: 'grade', csvHeader: 'Grade' },
  { key: 'contact', csvHeader: 'Phone' },
  { key: 'balance', csvHeader: 'DueBalance' }
];

export const STAFF_CSV_SCHEMA = [
  { key: 'name', csvHeader: 'Name' },
  { key: 'role', csvHeader: 'Role' },
  { key: 'department', csvHeader: 'Dept' },
  { key: 'salary', csvHeader: 'Salary' }
];
