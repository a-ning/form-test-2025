import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import objectSupport from 'dayjs/plugin/objectSupport';
import {
  DATE_FORMAT,
  FieldValue,
  InputType,
  Conditions,
  MoneyInputConditions,
  StringInputConditions,
  Validator,
  DateField
} from './types';

dayjs.extend(customParseFormat);
dayjs.extend(objectSupport);

const getDefaultFieldValue = (type: InputType) => {
  switch (type) {
    case InputType.STRING:
      return '';
    case InputType.DATE:
    case InputType.MONEY:
    default:
      return null;
  }
};

const validateString = (conditions: StringInputConditions, display: string):
Validator => {
  const regex = new RegExp(conditions.regex);
  return (value: FieldValue) => {
    if (!value || typeof value !== 'string' || !value.length) {
      return null;
    }
    const isValidString = regex.test(value);
    return isValidString ? null : `Please enter a valid ${display}.`;
  }
};

const validateMoney = (conditions: MoneyInputConditions): Validator => {
  const min = conditions.minValue;
  const max = conditions.maxValue;

  return (value: FieldValue) => {
    if (!value) {
      return null;
    }

    let parsedValue: number;
    if (typeof value !== 'number') {
      parsedValue = parseFloat(value as string);
    } else {
      parsedValue = value;
    }

    if (min > parsedValue || max < parsedValue) {
      return `Please enter an amount between $${min} - $${max}.`;
    }
  }
};

const validateDate = (): Validator => {
  return (value: FieldValue) => {
    if (!value) {
      return null;
    }

    const parsedDate = dayjs(value, DATE_FORMAT, true);

    const isValidDate = parsedDate.isValid();
    if (!isValidDate) {
      return `Invalid date. Dates must be in ${DATE_FORMAT} format.`;
    }

    const isInPast = dayjs().isAfter(parsedDate);
    if (!isInPast) {
      return `Invalid date. Date must be in the past.`;
    }

    return null;
  };
};

const getValidatorFromConditions = (
  type: InputType, display: string, conditions?: Conditions
): Validator | null => {
  switch (type) {
    case InputType.STRING:
      return conditions
        ? validateString(conditions as StringInputConditions, display)
        : null;
    case InputType.MONEY:
      return conditions
        ? validateMoney(conditions as MoneyInputConditions)
        : null;
    case InputType.DATE:
      return validateDate();
    default:
      return null;
  }
};

const dateStrToObj = (value: FieldValue): DateField | null => {
  if (!value) {
    return null;
  }
  try {
    const parsedDate = dayjs(value, DATE_FORMAT);
    if (!parsedDate.isValid()) {
      return null;
    }
    return ({
      month: parsedDate.month() + 1,
      day: parsedDate.date(),
      year: parsedDate.year()
    });
  } catch {
    return null;
  }
};

const dateObjToStr = (date?: DateField): string | null => {
  if (!date) {
    return null;
  }

  if (!date.month || !date.day || !date.year) {
    return null;
  }

  return dayjs({
    ...date,
    month: date.month - 1,
    date: date.day
  }).format(DATE_FORMAT);
};

export {
  dateStrToObj,
  dateObjToStr,
  getDefaultFieldValue,
  getValidatorFromConditions
};