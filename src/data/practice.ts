export const services = {
  'GST return': ['Sales register', 'Purchase register', 'Credit notes'],
  'Tax audit': ['Trial balance', 'Fixed asset register', 'Bank statements'],
  'Income tax return': ['Form 16', 'Interest statements', 'Investment proofs'],
  'TDS return': ['Deductee list', 'Payment ledger', 'Challan details'],
  'MCA annual filing': ['Financial statements', 'Board report', 'AGM details'],
  'Bookkeeping': ['Bank statements', 'Expense receipts', 'Sales invoices'],
};

export type Service = keyof typeof services;
export const owners = ['Mira', 'Dev', 'Riya', 'Arun'];
export const clients = ['Fern Studio', 'Lotus Textiles', 'Ananya Rao', 'Kite Works', 'Nila Foods', 'River Books'];
export const steps = ['Collecting', 'In review', 'Approved', 'Invoiced', 'Paid'];
export const rupees = (value: number) => '₹' + value.toLocaleString('en-IN');

export interface Job {
  id: number;
  client: string;
  service: Service;
  owner: string;
  target: string;
  received: string[];
  stage: number;
  fee: number;
}

export function makeJob(id: number, client: string, service: Service, owner: string, target: string, fee: number, stage = 0): Job {
  return {id, client, service, owner, target, fee, stage, received: stage ? [...services[service]] : []};
}

export const examples: Job[] = [
  {...makeJob(1, clients[0], 'GST return', 'Mira', '2027-04-05', 3500), received: ['Sales register']},
  makeJob(2, clients[1], 'Tax audit', 'Dev', '2027-04-06', 28000, 1),
  makeJob(3, clients[2], 'Income tax return', 'Riya', '2027-04-09', 5000, 3),
  makeJob(4, clients[3], 'TDS return', 'Arun', '2027-04-11', 4500, 2),
  makeJob(5, clients[4], 'MCA annual filing', 'Mira', '2027-04-15', 9000),
  makeJob(6, clients[5], 'Bookkeeping', 'Dev', '2027-04-16', 7000, 4),
];

export const practiceFaq = [
  {q: 'Who is CA CRM for?', a: 'The prototype is designed for Indian chartered accountants and their teams. It covers sample work for GST, TDS, income tax, audit, bookkeeping and MCA filings.'},
  {q: 'Does CA CRM file returns or collect payments?', a: 'No. The preview lets you organize work, prepare a reminder and track a sample invoice. Nothing is sent, filed or charged. Dates are example internal targets. Checklists are illustrative.'},
  {q: 'Where do my changes go?', a: 'The practice preview keeps your changes in this browser tab until you reload or reset the demo. Use only the fictional clients provided. No upload or bank connection is required.'},
];
