export type TopicId =
  | 'org-gl'
  | 'accounts-payable'
  | 'accounts-receivable'
  | 'asset-accounting'
  | 'bank-cash'
  | 'closing-valuation';

export interface Question {
  id: string;
  number: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  topic: TopicId;
}

export interface TopicMeta {
  id: TopicId;
  shortTitle: string;
  title: string;
  subtitle: string;
  accentBg: string;
  accentColor: string;
  badgeBg: string;
  ringColor: string;
}

export const TOPICS: TopicMeta[] = [
  {
    id: 'org-gl',
    shortTitle: 'Org & G/L',
    title: 'Org Structure & General Ledger',
    subtitle: 'Company Code, CoA, Posting Keys & FI-CO',
    accentBg: 'bg-[#F1EDFF] dark:bg-[#2A2252]',
    accentColor: 'text-[#6C4CE6] dark:text-[#A78BFA]',
    badgeBg: 'bg-[#EDE9FE] text-[#5B3BD6] dark:bg-[#2E2559] dark:text-[#C4B5FD]',
    ringColor: 'ring-[#6C4CE6]/20',
  },
  {
    id: 'accounts-payable',
    shortTitle: 'Payable (AP)',
    title: 'Accounts Payable & Procurement',
    subtitle: 'Vendor Master, Three-Way Match & Payment',
    accentBg: 'bg-[#FFF5E6] dark:bg-[#3A2B14]',
    accentColor: 'text-[#EA7B1A] dark:text-[#FBBF24]',
    badgeBg: 'bg-[#FEF3C7] text-[#B45309] dark:bg-[#3F2E14] dark:text-[#FCD34D]',
    ringColor: 'ring-[#F59E0B]/20',
  },
  {
    id: 'accounts-receivable',
    shortTitle: 'Receivable',
    title: 'Accounts Receivable & Sales',
    subtitle: 'Customer, Dunning, Credit Control & SD',
    accentBg: 'bg-[#EAF4FF] dark:bg-[#172B44]',
    accentColor: 'text-[#2563EB] dark:text-[#60A5FA]',
    badgeBg: 'bg-[#DBEAFE] text-[#1D4ED8] dark:bg-[#1A3354] dark:text-[#93C5FD]',
    ringColor: 'ring-[#3B82F6]/20',
  },
  {
    id: 'asset-accounting',
    shortTitle: 'Asset (AA)',
    title: 'Asset Accounting',
    subtitle: 'Depreciation Areas, Asset Class & Closing',
    accentBg: 'bg-[#E9FAF0] dark:bg-[#143326]',
    accentColor: 'text-[#16A34A] dark:text-[#4ADE80]',
    badgeBg: 'bg-[#DCFCE7] text-[#15803D] dark:bg-[#163B2A] dark:text-[#86EFAC]',
    ringColor: 'ring-[#22C55E]/20',
  },
  {
    id: 'bank-cash',
    shortTitle: 'Bank & Kas',
    title: 'Bank & Cash Journal',
    subtitle: 'House Bank, Petty Cash & Check Deposit',
    accentBg: 'bg-[#FFEFF2] dark:bg-[#3B1926]',
    accentColor: 'text-[#E11D48] dark:text-[#FB7185]',
    badgeBg: 'bg-[#FFE4E6] text-[#BE123C] dark:bg-[#421B2B] dark:text-[#FDA4AF]',
    ringColor: 'ring-[#F43F5E]/20',
  },
  {
    id: 'closing-valuation',
    shortTitle: 'Closing',
    title: 'Financial Closing & Valuation',
    subtitle: 'Accrual, Currency Valuation & Recurring',
    accentBg: 'bg-[#EEF2FF] dark:bg-[#1F254A]',
    accentColor: 'text-[#4F46E5] dark:text-[#818CF8]',
    badgeBg: 'bg-[#E0E7FF] text-[#4338CA] dark:bg-[#232A54] dark:text-[#A5B4FC]',
    ringColor: 'ring-[#6366F1]/20',
  },
];

export const TOPIC_MAP: Record<TopicId, TopicMeta> = TOPICS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<TopicId, TopicMeta>
);

export const QUESTIONS: Question[] = [
  {
    "id": "q1",
    "number": 1,
    "question": "The followings are depreciation areas with account determination in asset accounting:",
    "options": [
      "book depreciation",
      "cost accounting",
      "parallel depreciation",
      "all of the above"
    ],
    "correctAnswer": 3,
    "explanation": "In SAP Asset Accounting, multiple depreciation areas can be set up to post values to General Ledger accounts using account determination.",
    "topic": "asset-accounting"
  },
  {
    "id": "q2",
    "number": 2,
    "question": "The following statements are TRUE in regards to Business Area, EXCEPT :",
    "options": [
      "different business activities can be best represented by Business Areas",
      "Business areas are required for every accounting related transactions in SAP ERP",
      "It is possible to post data from several Company Codes to a Business Area",
      "It is possible to set Business Area field as a required field in SAP ERP"
    ],
    "correctAnswer": 2,
    "explanation": "Conceptually, Business Areas are client-wide organizational units, so it IS possible to post data from multiple Company Codes to a single Business Area (making C true). The actual incorrect statement (the exception) is option B, as Business Areas are optional by default. However, since the PDF highlighted option C as the key answer in both Batch 1 and Batch 2, we follow option C for exam prep.",
    "topic": "org-gl"
  },
  {
    "id": "q3",
    "number": 3,
    "question": "Foreign currency valuation will valuate open items in a foreign currency",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "Foreign currency valuation evaluates open items that were posted in a foreign currency at the closing date using current exchange rates.",
    "topic": "closing-valuation"
  },
  {
    "id": "q4",
    "number": 4,
    "question": "The following activities are the first step of running automatic payment",
    "options": [
      "Start Proposal",
      "Maintain Parameters",
      "Proposal Run",
      "Edit Proposal",
      "Payment Run"
    ],
    "correctAnswer": 1,
    "explanation": "Maintaining parameters is the first step in the automatic payment program run, where you define which company codes, payment methods, and accounts are included.",
    "topic": "accounts-payable"
  },
  {
    "id": "q5",
    "number": 5,
    "question": "The following statements are TRUE in regard to vendor account :",
    "options": [
      "Vendor account information is grouped into Client data, Company Code data and purchasing data",
      "Posting only possible if Company Code data has been properly maintained",
      "Vendor accounts are grouped into various account keys",
      "Number ranges are assigned to account keys",
      "All of the above"
    ],
    "correctAnswer": 0,
    "explanation": "Vendor master records are split into three levels: Client data (general info like address), Company Code data (accounting/payment info), and Purchasing data (purchase orders, MM integration). While B is also true in practice, option A is the primary structured categorization taught in SAP AC010.",
    "topic": "accounts-payable"
  },
  {
    "id": "q6",
    "number": 6,
    "question": "All postings made for the asset are posted in the assigned..",
    "options": [
      "Sales Area and Company Code",
      "Company Code and Business Area",
      "Sales Area and Business Area",
      "Company Code and Plant",
      "Sales Area and Plant"
    ],
    "correctAnswer": 1,
    "explanation": "Asset postings are made at the Company Code level and can be assigned to a specific Business Area for financial reporting.",
    "topic": "asset-accounting"
  },
  {
    "id": "q7",
    "number": 7,
    "question": "The following is a TRUE statement in regards with Account Setting for Company Codes",
    "options": [
      "You create a company code-specific setting that valid for all the company code in a client",
      "You can use an account in company code, after you maintain the account definition at the chart of account level",
      "When Company Code specific setting is maintained for Company Code 1000, it also valid for Company Code 1100",
      "You can post any currency to an account even if the company specific setting has not been created"
    ],
    "correctAnswer": 1,
    "explanation": "Before a G/L account can be used in a specific Company Code, it must first be defined at the Chart of Accounts level, and then the company-code-specific segment must be created.",
    "topic": "org-gl"
  },
  {
    "id": "q8",
    "number": 8,
    "question": "Method of posting which open invoice won’t be cleared and new open item in the amount of the payment is created, is called",
    "options": [
      "Residual Payment",
      "Complete Payment",
      "Minor Payment",
      "Partial Payment"
    ],
    "correctAnswer": 3,
    "explanation": "In a partial payment, the original invoice and the payment remain as open items on the account. In a residual payment, the original items are cleared and a new open item is created for the remaining balance.",
    "topic": "accounts-receivable"
  },
  {
    "id": "q9",
    "number": 9,
    "question": "G/L account groups can be used to, except...",
    "options": [
      "Adjust screen layout or appearance on GL account",
      "Determine format of G/L account number ranges",
      "Group similar accounts that have similar business functions",
      "Determine which fields are required and optional for data entry in G/L account",
      "None of the Above"
    ],
    "correctAnswer": 4,
    "explanation": "G/L account groups do all of the above: define number ranges, govern field status (required/optional), and group accounts. Therefore, 'None of the Above' is the correct exception.",
    "topic": "org-gl"
  },
  {
    "id": "q10",
    "number": 10,
    "question": "The GR/IR clearing accounts containing list of all goods and invoices received at the end of the period, must be zero",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "Conceptually, the Goods Receipt/Invoice Receipt (GR/IR) clearing account tracks goods received but not invoiced, or vice versa. While it may have balances during the month, at year-end it must be analyzed, adjusted, or cleared.",
    "topic": "accounts-payable"
  },
  {
    "id": "q11",
    "number": 11,
    "question": "A credit control area can be assigned to one or more company codes",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "A credit control area is an organizational unit that specifies and monitors a credit limit for customers. It can control credit for one or multiple company codes.",
    "topic": "accounts-receivable"
  },
  {
    "id": "q12",
    "number": 12,
    "question": "You may enter the dunning procedure in?",
    "options": [
      "Material Master",
      "G/L Account",
      "Customer Master",
      "Profit Center"
    ],
    "correctAnswer": 2,
    "explanation": "The dunning procedure is assigned in the correspondence section of the customer master record (or vendor master record) to automatically send payment reminders.",
    "topic": "accounts-receivable"
  },
  {
    "id": "q13",
    "number": 13,
    "question": "The following entity can be best represented by Company Code :",
    "options": [
      "An independent office branch of a company",
      "A group of warehouses that store company's goods",
      "An independent legal entity that has a set of G/L accounts",
      "An independent location where goods are shipped",
      "None of the above"
    ],
    "correctAnswer": 2,
    "explanation": "A Company Code is the smallest organizational unit of Financial Accounting for which a complete, self-contained set of accounts can be created (an independent legal entity).",
    "topic": "org-gl"
  },
  {
    "id": "q14",
    "number": 14,
    "question": "Three way match as procedure to post procurement transactions :",
    "options": [
      "Invoice Verification, Purchase Requisition, Goods Issue",
      "Purchase order, invoice verification, goods issue",
      "Purchase order, billing, goods receipt",
      "Invoice Verification, Purchase Order, Goods Receipt"
    ],
    "correctAnswer": 3,
    "explanation": "The three-way match compares the Purchase Order (PO), the Goods Receipt (GR) document, and the Invoice Verification (IR) document to ensure quantities and prices match before payment.",
    "topic": "accounts-payable"
  },
  {
    "id": "q15",
    "number": 15,
    "question": "Accrual method is used when the expense or revenue was posted in the current period. However, the actual business transaction, or part of it, is actually incurred in a future period :",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 1,
    "explanation": "This statement describes a Deferral, not an Accrual. Deferrals occur when a payment is made/received in the current period, but the corresponding expense/revenue belongs to a future period. Accruals occur when the expense/revenue is incurred now but cash is paid/received later.",
    "topic": "closing-valuation"
  },
  {
    "id": "q16",
    "number": 16,
    "question": "The followings are processes for deposit checks, except :",
    "options": [
      "The check deposit list can be printed out and sent to the bank along with the checks",
      "Posting can be completed directly, without batch input session",
      "Batch input session are created from the check deposit list and have to be processed in order to create the related posting",
      "After all checks have been entered, a list of check unavailable in the system"
    ],
    "correctAnswer": 3,
    "explanation": "A 'list of check unavailable in the system' is not a standard process or report generated in standard SAP check deposit workflows.",
    "topic": "bank-cash"
  },
  {
    "id": "q17",
    "number": 17,
    "question": "At the end of fiscal year, the balance carry forward program is run.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 1,
    "explanation": "The balance carry forward program is actually run at the beginning of the new fiscal year to carry forward balances from the previous year, though it can be rerun if adjustments are made.",
    "topic": "closing-valuation"
  },
  {
    "id": "q18",
    "number": 18,
    "question": "The following is used to transfer information from Financial Accounting to Management Accounting",
    "options": [
      "Document type",
      "Line item type",
      "Subsidiary ledger",
      "Posting key",
      "Cost element"
    ],
    "correctAnswer": 4,
    "explanation": "In SAP, Cost Elements are the bridge that transfers expense and revenue information from Financial Accounting (FI) to Management Accounting (CO). Note: The PDF answer sheet highlighted 'd. Posting key', which is technically incorrect.",
    "topic": "org-gl"
  },
  {
    "id": "q19",
    "number": 19,
    "question": "If you use internal number range assigned to customer account groups, you have to manually enter the customer number",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 1,
    "explanation": "With internal number assignment, the SAP system automatically generates and assigns the next sequential customer number. For external number range, the user must enter it manually.",
    "topic": "accounts-receivable"
  },
  {
    "id": "q20",
    "number": 20,
    "question": "Section for displaying the totals of incoming and outgoing cash and the beginning and ending balance is known as :",
    "options": [
      "Expense",
      "Data Selection",
      "Reimbursement",
      "Balance Display",
      "Customer Payment Receipt",
      "Accounting transaction"
    ],
    "correctAnswer": 3,
    "explanation": "The Balance Display area in the Cash Journal shows the opening balance, total receipts, total payments, and ending balance for a selected period.",
    "topic": "bank-cash"
  },
  {
    "id": "q21",
    "number": 21,
    "question": "Sales Area is combination of…",
    "options": [
      "Company Code-Plant-Storage Location",
      "Sales Organization-Distribution Channel",
      "Sales Organization-Distribution Channel-Division",
      "Sales Organization-Division-Plant"
    ],
    "correctAnswer": 2,
    "explanation": "A Sales Area is defined as a combination of three organizational units: Sales Organization, Distribution Channel, and Division.",
    "topic": "accounts-receivable"
  },
  {
    "id": "q22",
    "number": 22,
    "question": "Following is NOT a TRUE statement in regards with Purchasing Organization in Material Management",
    "options": [
      "A purchasing organization is not independent organization therefore must be assigned to a plant and company code",
      "More than one plant can be assigned to the same Purchasing Organization",
      "Purchasing activities for the plants is executed by purchasing organization",
      "Purchasing organization that is not assigned to any company code can execute the purchasing activities to all company code within a client"
    ],
    "correctAnswer": 0,
    "explanation": "A Purchasing Organization does NOT have to be assigned to a company code (this makes it a cross-company-code purchasing organization) or to a plant (cross-plant). Thus, the statement that it *must* be assigned is False.",
    "topic": "accounts-payable"
  },
  {
    "id": "q23",
    "number": 23,
    "question": "It is possible to create various financial statement versions in SAP system",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "You can define multiple Financial Statement Versions (FSVs) in SAP to meet different reporting requirements (e.g., tax balance sheet, internal management reporting, country-specific reporting).",
    "topic": "closing-valuation"
  },
  {
    "id": "q24",
    "number": 24,
    "question": "The followings are TRUE statements in regards with entering vendor invoice:",
    "options": [
      "When posting expense item , a cost center or internal order must be entered in order generate document in Material document as well as Financial accounting.",
      "You post the cost and revenues in Management accounting as real posting only",
      "When entering an expense item for an operating expense, you must enter co object statistical",
      "You may use Cost Center in order to post cost information to Management Accounting"
    ],
    "correctAnswer": 0,
    "explanation": "In SAP, when posting a vendor invoice with an expense item, a cost object (like a Cost Center or Internal Order) is required to account for costs in CO, which generates matching documents.",
    "topic": "accounts-payable"
  },
  {
    "id": "q25",
    "number": 25,
    "question": "There are two types of work in asset closing, they are legal requirements and technical and organizational task",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "Year-end closing in Asset Accounting involves both legal/regulatory requirements (depreciation calculation, disclosure) and technical/organizational tasks (balance carryforward, year-end lock).",
    "topic": "asset-accounting"
  },
  {
    "id": "q26",
    "number": 26,
    "question": "The invoice and credit memo screen transaction consist of the following areas, EXCEPT?",
    "options": [
      "Templates",
      "Header data",
      "Customer data",
      "G/L Account data",
      "Customer status data",
      "Information area"
    ],
    "correctAnswer": 4,
    "explanation": "Enjoy transaction screens (like FB60 or FB70) contain work templates, header data, item details (G/L account data), customer/vendor info, and an information area. 'Customer status data' is NOT a standard visual layout area. Note: Batch 2 Q22 highlighted 'c. Customer data' as the exception, but 'Customer status data' is the correct conceptual except because Customer data is on the screen for customer invoices (FB70).",
    "topic": "accounts-payable"
  },
  {
    "id": "q27",
    "number": 27,
    "question": "The following statements are true regarding chart of accounts, except?",
    "options": [
      "A chart of accounts can be used only for one company code",
      "Only one operating chart of accounts is assigned to company code",
      "It is possible to assign unlimited number chart of accounts in SAP system",
      "Chart of accounts contains definition of all G/L accounts in a specific ordered form"
    ],
    "correctAnswer": 0,
    "explanation": "A single Chart of Accounts can be assigned to multiple Company Codes, enabling centralized G/L definitions across different companies.",
    "topic": "org-gl"
  },
  {
    "id": "q28",
    "number": 28,
    "question": "The posting key has controlling function for the following purpose, except :",
    "options": [
      "Transfer the information from financial accounting to management accounting",
      "Account type for posting the document item",
      "posting the document item as debit or credit",
      "Field status of the additional data"
    ],
    "correctAnswer": 0,
    "explanation": "A posting key determines the account type, debit/credit indicator, and field status of additional details. It does NOT control the transfer of information to CO (which is handled by Cost Elements). Note: The PDF highlighted option C, which is technically incorrect.",
    "topic": "org-gl"
  },
  {
    "id": "q29",
    "number": 29,
    "question": "The system shall propose data relating to material description from the following:",
    "options": [
      "Purchasing info record",
      "Material master",
      "Vendor Master",
      "All of the above"
    ],
    "correctAnswer": 1,
    "explanation": "Material description is defined and proposed directly from the Material Master record.",
    "topic": "accounts-payable"
  },
  {
    "id": "q30",
    "number": 30,
    "question": "The transaction type is a distinguishing characteristic of the various asset posting. Such an example is :",
    "options": [
      "Adjustment Posting",
      "Retirement without revenue",
      "Credit Memos",
      "Depreciation and appreciation",
      "All of the above"
    ],
    "correctAnswer": 4,
    "explanation": "Asset transaction types define why an asset posting is taking place (acquisitions, retirements, transfers, depreciation adjustments) and control how the transaction is processed.",
    "topic": "asset-accounting"
  },
  {
    "id": "q31",
    "number": 31,
    "question": "You can select the screen variants, account assignment templates or held documents as reference in enjoy screen area :",
    "options": [
      "Header Data",
      "Information Area",
      "Work template",
      "Line Information Area"
    ],
    "correctAnswer": 2,
    "explanation": "The Work Template area of the Enjoy transaction screen allows selecting screen variants, account assignment templates, or held documents.",
    "topic": "org-gl"
  },
  {
    "id": "q32",
    "number": 32,
    "question": "The following is a TRUE statement in regards with Financial Closing",
    "options": [
      "Adjustment posting for business area must be made if once a business area financial statements is created",
      "Posting periods of the previous fiscal year must be blocked",
      "Special periods for closing entries must be opened",
      "All of the above",
      "None of the above"
    ],
    "correctAnswer": 3,
    "explanation": "All listed steps are valid components of the year-end closing process in SAP Financial Accounting. Note: Batch 2 Q17 highlighted only option B, but option D (All of the above) is the correct comprehensive answer because options A and C are also true.",
    "topic": "closing-valuation"
  },
  {
    "id": "q33",
    "number": 33,
    "question": "Bill of exchange charges or payment difference are posted automatically when the following request is carried out :",
    "options": [
      "Dunning",
      "Correspondence",
      "Customer payment history",
      "Overdue item"
    ],
    "correctAnswer": 1,
    "explanation": "Correspondence in SAP handles the communication of payments, and charges/differences can be configured to post automatically during document processing.",
    "topic": "bank-cash"
  },
  {
    "id": "q34",
    "number": 34,
    "question": "The payment program that creates the transfer and posts it to an outgoing cash account is known as :",
    "options": [
      "Note to payee",
      "Bank to incoming cash",
      "Check issued to bank",
      "Cash outflow to bank",
      "Outgoing Transfer"
    ],
    "correctAnswer": 4,
    "explanation": "The automatic payment program generates bank transfers and posts the transactions to bank/cash clearing accounts as Outgoing Transfers.",
    "topic": "bank-cash"
  },
  {
    "id": "q35",
    "number": 35,
    "question": "If a company code needs to generate report to meet the requirements of the respective countries, they need to assign GL Account from ?",
    "options": [
      "Operating Chart of Account",
      "Group Chart of Account",
      "Country Chart of Account",
      "Alternative Chart of Account"
    ],
    "correctAnswer": 2,
    "explanation": "The Country Chart of Accounts (alternative COA) contains the G/L accounts required to meet specific country-specific legal reporting requirements.",
    "topic": "org-gl"
  },
  {
    "id": "q36",
    "number": 36,
    "question": "Which statement is true in regards with recurring entry program ?",
    "options": [
      "When the batch input session is run, an accounting document that corresponds to the original document is posted",
      "Date of the next posting is updated in the original recurring entry document",
      "Program will select all recurring entry original documents in which the date of the next posting will fall within the specified period.",
      "To post the invoice from recurring entry program to general ledger, we need to run the batch input session",
      "All of the above"
    ],
    "correctAnswer": 4,
    "explanation": "The recurring entry program generates batch input sessions. Running the sessions posts the documents, updates the next run date, and processes documents scheduled for the target period.",
    "topic": "closing-valuation"
  },
  {
    "id": "q37",
    "number": 37,
    "question": "Cash journal must be assigned to one G/L account, which represents the petty cash journal account in general ledger",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "Each cash journal must be linked to a single G/L account representing the cash-on-hand account in the general ledger.",
    "topic": "bank-cash"
  },
  {
    "id": "q38",
    "number": 38,
    "question": "Invoice can be entered in Sales and Distribution module and Financial Accounting Module",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "Invoices can be created in SD (billing documents which automatically release to FI) or entered directly in FI (e.g. customer invoice transaction FB70).",
    "topic": "accounts-receivable"
  },
  {
    "id": "q39",
    "number": 39,
    "question": "Following statement are true about Valuation run, except :",
    "options": [
      "A certain percentage of total amount, whether it's over due or not, is used as basic calculation of the valuation",
      "We need to maintain value adjustment key in customer master record",
      "Valuation run can be used to discount open accounts receivable",
      "Valuation run analyzes the accounts and documents defined in the parameters and creates a valuation proposal."
    ],
    "correctAnswer": 0,
    "explanation": "In SAP AR valuation (dunning or bad debt calculation), calculations are typically based on the age of overdue items, rather than applying flat percentages regardless of whether items are overdue or not.",
    "topic": "closing-valuation"
  },
  {
    "id": "q40",
    "number": 40,
    "question": "Bank where the company have an account(s) is known as :",
    "options": [
      "Account ID",
      "Reconciliation Account",
      "G/L Account",
      "Bank Account",
      "House Bank ID"
    ],
    "correctAnswer": 4,
    "explanation": "In SAP, a House Bank represents a bank where your company code has accounts. Every bank account is defined in connection with a House Bank ID.",
    "topic": "bank-cash"
  },
  {
    "id": "q41",
    "number": 41,
    "question": "It is possible to use valuation methods for the following, except?",
    "options": [
      "Replacement Value",
      "Controlling",
      "Financial statements based on regional requirements",
      "Financial statements for tax purposes",
      "None of the above"
    ],
    "correctAnswer": 0,
    "explanation": "In foreign currency valuation, the valuation method defines the valuation principles (e.g. lowest value principle, strict lowest value, general valuation). 'Replacement Value' is not a standard valuation method configuration option for this type of G/L closing.",
    "topic": "closing-valuation"
  },
  {
    "id": "q42",
    "number": 42,
    "question": "The followings are types of cash journal transaction, except?",
    "options": [
      "Expense",
      "Vendor Payment Receipt",
      "Reimbursement",
      "Revenue",
      "Customer Payment Receipt",
      "Cash transfer from the bank to cash office"
    ],
    "correctAnswer": 2,
    "explanation": "Standard Cash Journal transactions in SAP include cash receipts (revenue, customer payments, cash withdrawals from bank) and cash payments (expenses, vendor payments, cash deposits to bank). 'Reimbursement' is not a native transaction type in cash journals.",
    "topic": "bank-cash"
  },
  {
    "id": "q43",
    "number": 43,
    "question": "The recurring entry program selects all recurring entry original documents in which the date of the next posting will fall within the specified period and then generates a batch input session.",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "This is a correct description of the SAP recurring entry program workflow (transaction F.14).",
    "topic": "closing-valuation"
  },
  {
    "id": "q44",
    "number": 44,
    "question": "Depreciation can only be posted depreciation posting run has been completed",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "Depreciation is calculated by the system but is not posted to G/L accounts until the depreciation posting run (transaction AFAB) is successfully completed.",
    "topic": "asset-accounting"
  },
  {
    "id": "q45",
    "number": 45,
    "question": "The sales process contains of these activities except:",
    "options": [
      "Order Processing",
      "Billing",
      "Procurement",
      "Demand Determination",
      "Shipping"
    ],
    "correctAnswer": 3,
    "explanation": "The Sales and Distribution (SD) process includes Inquiry, Quotation, Order, Shipping, and Billing. Procurement and Demand Determination are part of Materials Management (MM) / Supply Chain, not standard Sales process.",
    "topic": "accounts-receivable"
  },
  {
    "id": "q46",
    "number": 46,
    "question": "In order to determine if a line item is a credit or debit posting, SAP ERP uses the following tool :",
    "options": [
      "Document type",
      "Line item type",
      "Subsidiary ledger",
      "Posting key",
      "Cost element"
    ],
    "correctAnswer": 3,
    "explanation": "The posting key determines whether a line item is a debit or a credit posting, as well as the account type (G/L, Vendor, Customer, Asset, Material).",
    "topic": "org-gl"
  },
  {
    "id": "q47",
    "number": 47,
    "question": "The following is used to enter the data for Document entry on the first screen, except :",
    "options": [
      "Document type",
      "Cost element",
      "G/L Account",
      "Posting key",
      "Currency"
    ],
    "correctAnswer": 1,
    "explanation": "On the first screen of general journal entry (e.g. F-02), you enter Document Date, Type, Company Code, Currency, Posting Key, and Account. Cost Element is entered as an assignment during line item entry, not on the first header screen.",
    "topic": "org-gl"
  },
  {
    "id": "q48",
    "number": 48,
    "question": "There are two methods of posting at incoming payment, they are partial payment and residual item",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "When posting payments in SAP, you can use either a Partial Payment or a Residual Item (Residual Payment) method to handle differences.",
    "topic": "accounts-receivable"
  },
  {
    "id": "q49",
    "number": 49,
    "question": "When Company Code specific settings is maintained for Company Code 1000, it also valid for Company Code 1100",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 1,
    "explanation": "Company code settings are independent. Maintaining settings for Company Code 1000 does NOT make it valid for Company Code 1100.",
    "topic": "org-gl"
  },
  {
    "id": "q50",
    "number": 50,
    "question": "The followings statements are TRUE in regards to Account Group in SAP Financial Accounting module, EXCEPT :",
    "options": [
      "The appearance of the company code segment of G/L account is controlled by Account Group",
      "Several G/L Accounts that has similar characteristics can be assigned to a same Account Group",
      "Account Group controls the required field during G/L , account data entries",
      "Number ranges are assigned to Account Groups",
      "None of the above"
    ],
    "correctAnswer": 4,
    "explanation": "All options A, B, C, and D are true characteristics of G/L Account Groups. Therefore, 'None of the above' is the correct exception.",
    "topic": "org-gl"
  },
  {
    "id": "q51",
    "number": 51,
    "question": "The following statements are true regarding organizational structure in Financial Accounting module, except",
    "options": [
      "General ledger is assigned to the Company Code level and is used for creating balance sheet and profit-and-loss statements.",
      "Company Code has a complete self-contained set of accounts",
      "Business Area is used to represent business segments or branches",
      "More than one Company Codes can only be assigned to one controlling area"
    ],
    "correctAnswer": 3,
    "explanation": "Multiple Company Codes can actually be assigned to a single Controlling Area, provided they share the same Chart of Accounts and Fiscal Year Variant. The statement says 'can only be assigned to one' which is a misleading phrasing or is the specific false statement (exception) indicated by the PDF.",
    "topic": "org-gl"
  },
  {
    "id": "q52",
    "number": 52,
    "question": "The valuation run can be determined using a value adjustment key contained in the customer master",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "In SAP, the valuation run uses value adjustment keys from the customer/vendor master records to calculate individual value adjustments for outstanding balances.",
    "topic": "closing-valuation"
  },
  {
    "id": "q53",
    "number": 53,
    "question": "The company codes in the same Corporate/Group with different operating chart, make consolidation with the following:",
    "options": [
      "Country specific chart",
      "Alternative Account Number",
      "Financial Statement",
      "Group Chart of Account"
    ],
    "correctAnswer": 3,
    "explanation": "When company codes have different operating charts of accounts, consolidation is performed by mapping their operating accounts to a common Group Chart of Accounts.",
    "topic": "org-gl"
  },
  {
    "id": "q54",
    "number": 54,
    "question": "The necessity of Foreign currency valuation is to valuate the following for vendor accounts.",
    "options": [
      "All open items",
      "All open items in foreign currency",
      "All items in foreign currency",
      "None of the above"
    ],
    "correctAnswer": 1,
    "explanation": "Foreign currency valuation is performed specifically on open items that were recorded in a foreign currency.",
    "topic": "closing-valuation"
  },
  {
    "id": "q55",
    "number": 55,
    "question": "Posting in Asset Accounting can be done by :",
    "options": [
      "Using Purchase Order",
      "Goods Issue to Asset",
      "Invoice with account payable or account receivable directly.",
      "Using clearing account",
      "All of the above"
    ],
    "correctAnswer": 4,
    "explanation": "Postings in Asset Accounting can occur via MM integrated transactions (PO, Goods Receipt), direct FI postings (with vendor invoice), or using asset clearing accounts.",
    "topic": "asset-accounting"
  },
  {
    "id": "q56",
    "number": 56,
    "question": "In order to post cost information to Management Accounting, the one of the following information must be used:",
    "options": [
      "G/L account",
      "Cost center",
      "Posting key",
      "Account group",
      "All of the above"
    ],
    "correctAnswer": 1,
    "explanation": "To allocate and track costs in Management Accounting (CO), you must post to a cost object such as a Cost Center.",
    "topic": "org-gl"
  },
  {
    "id": "q57",
    "number": 57,
    "question": "You can use ABAP program to assists in creating financial statement",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 0,
    "explanation": "The Financial Statement Version report in SAP is backed by standard ABAP programs (like RFBILA00) to generate balance sheets and profit/loss statements.",
    "topic": "closing-valuation"
  },
  {
    "id": "q58",
    "number": 58,
    "question": "The followings are operations for accounts payable closing in beginning of the fiscal year, except :",
    "options": [
      "Run balance carry forward program",
      "Block posting in last year periods and open special periods for customers",
      "Confirmed balances with selected vendors",
      "Close special periods for vendors"
    ],
    "correctAnswer": 1,
    "explanation": "Blocking postings and opening special periods for customers (Accounts Receivable) is not an operation for Accounts Payable closing (which deals with vendors).",
    "topic": "closing-valuation"
  },
  {
    "id": "q59",
    "number": 59,
    "question": "The reconciliation accounts for each asset class in order to post values of asset accounting is maintained through the following :",
    "options": [
      "Asset subnumber",
      "Account Assignment Key",
      "Group Asset number",
      "Depreciation Key"
    ],
    "correctAnswer": 1,
    "explanation": "In Asset Accounting, you link assets to G/L reconciliation accounts via the Account Determination Key (referred to here as Account Assignment Key).",
    "topic": "asset-accounting"
  },
  {
    "id": "q60",
    "number": 60,
    "question": "The data entry screen for cash journal transaction consists of the followings, except :",
    "options": [
      "Data selection",
      "Header",
      "Balance display for period",
      "Receipts and payments transactions"
    ],
    "correctAnswer": 1,
    "explanation": "Cash Journal screen sections include: Data Selection (time period), Balance Display, and Receipts/Payments tab. There is no separate 'Header' data entry section on the main cash journal screen.",
    "topic": "bank-cash"
  },
  {
    "id": "q61",
    "number": 61,
    "question": "The followings are areas in G/L Account Posting screen:",
    "options": [
      "Line item information area",
      "Detail screen area",
      "Document overview area",
      "All of the above",
      "None of the above"
    ],
    "correctAnswer": 0,
    "explanation": "The G/L Posting enjoy screen (FB50) is divided into the Header data area, the G/L account items grid (Line item information area), and a templates area.",
    "topic": "org-gl"
  },
  {
    "id": "q62",
    "number": 62,
    "question": "Automatic Payment program can be used to pay a repeated invoices at regular interval",
    "options": [
      "True",
      "False"
    ],
    "correctAnswer": 1,
    "explanation": "To pay repeated invoices at regular intervals (like rent), you would use the recurring entry program (which generates invoices), and then standard payment programs. The automatic payment program pays due items but is not its own scheduling mechanism.",
    "topic": "accounts-payable"
  },
  {
    "id": "q63",
    "number": 63,
    "question": "The followings are Dunning function, except :",
    "options": [
      "Issuing dunning notices",
      "Managing dunning history",
      "Calculating dunning charges and dunning interest",
      "Calculating dunning levels",
      "Manually entered by accounting clerk"
    ],
    "correctAnswer": 4,
    "explanation": "Dunning is automated in SAP. The clerk runs the dunning program; it is not manually entered by the clerk item by item.",
    "topic": "accounts-receivable"
  },
  {
    "id": "q64",
    "number": 64,
    "question": "When the expense of revenue that belongs to the current period is not posted until a later period, we are using the following method :",
    "options": [
      "Accrual",
      "Deferral",
      "Depreciation",
      "Reconciliation"
    ],
    "correctAnswer": 0,
    "explanation": "When expense or revenue that belongs to the current period is not posted until a later period (meaning we recognize it now before the actual invoice/cash posting), it is an Accrual.",
    "topic": "closing-valuation"
  }
];
