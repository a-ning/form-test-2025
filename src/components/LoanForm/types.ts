import { ReactNode } from 'react';


export enum LoanEntity {
  LOAN = 'Loan',
  BORROWER = 'Borrower'
};

export enum InputType {
  STRING = 'string',
  MONEY = 'money',
  DATE = 'date'
};

export type MoneyInputConditions = {
  minValue: number,
  maxValue: number
};

export type StringInputConditions = {
  regex: string
};

export type Conditions = MoneyInputConditions | StringInputConditions

export type FormModuleConfig = {
  entity: LoanEntity,
  display: string,
  field: string,
  type: InputType,
  conditions?: Conditions
};

export type DateField = {
  month: number,
  day: number,
  year: number
};

export type LoanData = {
  [field: string]: string | number | DateField | null;
};
export type LoanPayload = {
  Loan?: LoanData,
  Borrower?: LoanData
};

// types for use with mantine forms
// https://mantine.dev/form/use-form/
export type FieldValue = string | number | null;
export type FormValues = { [field: string]: FieldValue };
export type Validator = (value: FieldValue ) => ReactNode;
export type TransformValues = (values: FormValues) => LoanData;

export const DATE_FORMAT = 'MM / DD / YYYY';