import mockData from '../data/mockData.json';

const SHEET_ID = import.meta.env.VITE_SHEET_ID;
const API_KEY = import.meta.env.VITE_API_KEY;
const USE_MOCK = !SHEET_ID || !API_KEY || SHEET_ID === 'your_google_sheet_id_here';

function parseSheetData(values) {
  if (!values || values.length < 2) return [];
  const headers = values[0];
  return values.slice(1).map(row =>
    headers.reduce((obj, header, i) => {
      obj[header] = row[i] ?? '';
      return obj;
    }, {})
  );
}

async function fetchSheet(sheetName) {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${sheetName}?key=${API_KEY}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch sheet "${sheetName}": ${res.status} ${res.statusText}`);
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return parseSheetData(data.values);
}

export async function getEmployees() {
  if (USE_MOCK) return mockData.employees;
  return fetchSheet('Employees');
}

export async function getCourses() {
  if (USE_MOCK) return mockData.courses;
  return fetchSheet('Courses');
}

export async function getEnrollments() {
  if (USE_MOCK) return mockData.enrollments;
  return fetchSheet('Enrollment');
}

export async function fetchAllData() {
  const [employees, courses, enrollments] = await Promise.all([
    getEmployees(),
    getCourses(),
    getEnrollments(),
  ]);
  return { employees, courses, enrollments };
}

export { USE_MOCK };
