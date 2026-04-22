export type InvoiceStatus = "draft" | "pending" | "paid";

export type Address = {
  street: string;
  city: string;
  postCode: string;
  country: string;
};

export type InvoiceItem = {
  name: string;
  quantity: number;
  price: number;
  total: number;
};

export type Invoice = {
  id: string;
  createdAt: string;
  paymentTerms: number;
  description: string;
  paymentDue: string;
  clientName: string;
  clientEmail: string;
  status: InvoiceStatus;
  senderAddress: Address;
  clientAddress: Address;
  items: InvoiceItem[];
  total: number;
};

export type InvoiceDraftValues = Omit<Invoice, "paymentDue" | "status" | "total"> & {
  items: Array<Omit<InvoiceItem, "total">>;
};

export const sampleInvoices: Invoice[] = [
  {
    id: "RT3080",
    createdAt: "2021-08-18",
    paymentTerms: 1,
    description: "Re-branding",
    paymentDue: "2021-08-19",
    clientName: "Jensen Huang",
    clientEmail: "jensenh@example.com",
    status: "paid",
    senderAddress: {
      street: "19 Union Terrace",
      city: "London",
      postCode: "E1 3EZ",
      country: "United Kingdom",
    },
    clientAddress: {
      street: "106 Kensington Road",
      city: "Shenzhen",
      postCode: "100200",
      country: "China",
    },
    items: [{ name: "Brand Guidelines", quantity: 1, price: 1800.9, total: 1800.9 }],
    total: 1800.9,
  },
  {
    id: "XM9141",
    createdAt: "2021-08-21",
    paymentTerms: 30,
    description: "Graphic Design",
    paymentDue: "2021-09-20",
    clientName: "Alex Grim",
    clientEmail: "alexgrim@mail.com",
    status: "pending",
    senderAddress: {
      street: "19 Union Terrace",
      city: "London",
      postCode: "E1 3EZ",
      country: "United Kingdom",
    },
    clientAddress: {
      street: "84 Church Way",
      city: "Bradford",
      postCode: "BD1 9PB",
      country: "United Kingdom",
    },
    items: [
      { name: "Banner Design", quantity: 1, price: 156, total: 156 },
      { name: "Email Design", quantity: 2, price: 200, total: 400 },
    ],
    total: 556,
  },
  {
    id: "RG0314",
    createdAt: "2021-09-24",
    paymentTerms: 7,
    description: "Website Redesign",
    paymentDue: "2021-10-01",
    clientName: "John Morrison",
    clientEmail: "johnmorrison@example.com",
    status: "paid",
    senderAddress: {
      street: "71 Harvey St",
      city: "New York",
      postCode: "10001",
      country: "United States",
    },
    clientAddress: {
      street: "14 Madison Street",
      city: "Boston",
      postCode: "02101",
      country: "United States",
    },
    items: [
      { name: "Landing Page Design", quantity: 2, price: 4200, total: 8400 },
      { name: "CMS Integration", quantity: 1, price: 5602.33, total: 5602.33 },
    ],
    total: 14002.33,
  },
  {
    id: "RT2080",
    createdAt: "2021-09-28",
    paymentTerms: 14,
    description: "SEO Optimization",
    paymentDue: "2021-10-12",
    clientName: "Alysa Werner",
    clientEmail: "alysa@example.com",
    status: "pending",
    senderAddress: {
      street: "56 Elm Street",
      city: "Berlin",
      postCode: "10115",
      country: "Germany",
    },
    clientAddress: {
      street: "12 Park Lane",
      city: "Munich",
      postCode: "80331",
      country: "Germany",
    },
    items: [{ name: "Keyword Audit", quantity: 1, price: 102.04, total: 102.04 }],
    total: 102.04,
  },
  {
    id: "AA1449",
    createdAt: "2021-09-14",
    paymentTerms: 30,
    description: "Monthly Retainer",
    paymentDue: "2021-10-14",
    clientName: "Melissa Clarke",
    clientEmail: "melissa@example.com",
    status: "pending",
    senderAddress: {
      street: "8 Devonshire Road",
      city: "Leeds",
      postCode: "LS1 4AP",
      country: "United Kingdom",
    },
    clientAddress: {
      street: "16 Bridge Street",
      city: "Manchester",
      postCode: "M1 2WD",
      country: "United Kingdom",
    },
    items: [
      { name: "Content Calendar", quantity: 1, price: 1232.33, total: 1232.33 },
      { name: "Campaign Assets", quantity: 2, price: 1400, total: 2800 },
    ],
    total: 4032.33,
  },
  {
    id: "TY9141",
    createdAt: "2021-10-01",
    paymentTerms: 30,
    description: "App UI Polish",
    paymentDue: "2021-10-31",
    clientName: "Thomas Wayne",
    clientEmail: "wayne@waynecorp.com",
    status: "pending",
    senderAddress: {
      street: "1007 Mountain Drive",
      city: "Gotham",
      postCode: "12345",
      country: "United States",
    },
    clientAddress: {
      street: "1 Wayne Tower",
      city: "Gotham",
      postCode: "12346",
      country: "United States",
    },
    items: [
      { name: "Research", quantity: 3, price: 955.97, total: 2867.91 },
      { name: "Prototype", quantity: 1, price: 3288, total: 3288 },
    ],
    total: 6155.91,
  },
  {
    id: "FV2353",
    createdAt: "2021-10-13",
    paymentTerms: 30,
    description: "Illustration Pack",
    paymentDue: "2021-11-12",
    clientName: "Anita Wainwright",
    clientEmail: "anita@example.com",
    status: "draft",
    senderAddress: {
      street: "16 Brook Street",
      city: "Bristol",
      postCode: "BS1 5AH",
      country: "United Kingdom",
    },
    clientAddress: {
      street: "77 River Way",
      city: "Liverpool",
      postCode: "L1 3BX",
      country: "United Kingdom",
    },
    items: [{ name: "Poster Concepts", quantity: 4, price: 775.51, total: 3102.04 }],
    total: 3102.04,
  },
];
