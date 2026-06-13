import { faker } from '@faker-js/faker';

export const ENV = {
  baseUrl: process.env.BASE_URL ?? 'https://opensource-demo.orangehrmlive.com',
  adminUser: process.env.ADMIN_USERNAME ?? 'Admin',
  adminPass: process.env.ADMIN_PASSWORD ?? 'admin123',
};

export const LoginData = {
  valid: { username: 'Admin', password: 'admin123' },
  invalidUser: { username: 'invalid_xyz_999', password: 'admin123' },
  invalidPass: { username: 'Admin', password: 'WrongPass@999' },
  bothWrong: { username: 'baduser', password: 'badpass' },
  empty: { username: '', password: '' },
  sqlInjection: { username: "' OR '1'='1", password: "' OR '1'='1" },
};

export const AdminData = {
  newUser: {
    role: 'ESS',
    employeeHint: 'Peter',          // must partially match an existing employee
    status: 'Enabled',
    username: () => `auto_${faker.internet.userName().toLowerCase().slice(0, 10)}`,
    password: 'AutoTest@1234',
  },
  searchExisting: 'Admin',
  searchNonExistent: 'xxxxNoSuchUser9999xxxx',
};

export const PIMData = {
  newEmployee: {
    firstName: 'AutoFirst',
    middleName: 'Mid',
    lastName: () => `Last${faker.string.alphanumeric(5)}`,
  },
  searchHint: 'Peter',
  nonExistentId: 'EMP-ZZZZ-9999',
};

export const LeaveData = {
  type: 'CAN - FMLA',
  fromDate: '2025-08-04',
  toDate: '2025-08-05',
  comment: 'Automation test leave application',
};

export const RecruitmentData = {
  jobTitle: 'Software Engineer',
  vacancyName: () => `AutoVacancy_${faker.string.alphanumeric(6)}`,
  hiringManagerHint: 'Admin',
  positions: '2',
  description: 'Created by Playwright automation',
};

export const MyInfoData = {
  updatedNickname: 'AutoNick',
  street: '42 Automation Lane',
  city: 'TestCity',
  mobile: '9876543210',
  workEmail: () => faker.internet.email({ provider: 'autotest.com' }),
};

export const TimeData = {
  date: '2025-06-01',
  timeIn: '09:00 AM',
  timeOut: '06:00 PM',
  noteIn: 'Punch In – Playwright automation',
  noteOut: 'Punch Out – Playwright automation',
};
