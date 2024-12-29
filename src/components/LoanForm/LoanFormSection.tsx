import { useEffect } from 'react';
import { IMaskInput } from 'react-imask';
import find from 'lodash/find';
import mapValues from 'lodash/mapValues';
import { TextInput, InputBase, NumberInput, Stack } from '@mantine/core';
import { FormValidateInput, UseFormInput, useForm } from '@mantine/form';
import { IconCalendar, IconCurrencyDollar } from '@tabler/icons-react';
import { DATE_FORMAT, DateField, FieldValue, FormModuleConfig, FormValues, InputType, LoanData, TransformValues } from './types';
import {
  dateStrToObj,
  dateObjToStr,
  getDefaultFieldValue,
  getValidatorFromConditions
} from './helpers';


type LoanFormSectionProps = {
  title: string,
  formModules?: Array<FormModuleConfig>,
  initialValues?: LoanData,
  onChange: (values: LoanData, hasErrors: boolean) => unknown
};

const LoanFormSection = (props: LoanFormSectionProps) => {
  const isDateType = (field: string) => {
    const formModule = find(props.formModules, { field });
    return formModule?.type === InputType.DATE;
  }

  const buildForm = (): UseFormInput<FormValues, TransformValues> => {
    const initialValues: FormValues = {};
    const validate: FormValidateInput<FormValues> = {};
    const dateFields: Array<string> = [];

    props.formModules?.forEach((module) => {
      const { display, type, field, conditions } = module;
  
      const fieldValue = getDefaultFieldValue(type);
      initialValues[field] = fieldValue;

      const validator = getValidatorFromConditions(type, display, conditions);
      if (validator) {
        validate[field] = validator;
      };

      // keep track of date fields to transform later
      if (module.type === InputType.DATE) {
        dateFields.push(module.field);
      }
    });

    return {
      mode: 'uncontrolled',
      clearInputErrorOnChange: false,
      initialValues,
      validate,
      transformValues: (values: FormValues) => {
        const transformedValues: LoanData = {};
        Object.entries(values || {}).forEach(([field, value]) => {
          if (dateFields.includes(field)) {
            transformedValues[field] = dateStrToObj(value);
          } else {
            transformedValues[field] = value;
          }
        });
        return transformedValues;
      }
    };
  };

  const setForm = (initialValues?: LoanData) => {
    if (initialValues) {
      form.setValues(mapValues(initialValues, ((value, key) => {
        if (value !== null && isDateType(key)) {
          return dateObjToStr(value as DateField);
        }
        return value as FieldValue;
      })));
    }
  }

  const form = useForm(buildForm());

  const handleBlur = () => {
    const validationResult = form.validate();
    const transformedValues = form.getTransformedValues();
    props.onChange(transformedValues, validationResult.hasErrors);
  };

  const renderFormModule = (module: FormModuleConfig) => {
    const componentProps = {
      ...form.getInputProps(module.field),
      label: module.display,
      onBlur: handleBlur
    };
    switch (module.type) {
      case InputType.STRING:
        return (
          <TextInput
            {...componentProps}
            key={form.key(module.field)}
          />
        );
      case InputType.DATE:
        return (
          <InputBase
            {...componentProps}
            key={form.key(module.field)}
            component={IMaskInput}
            leftSection={<IconCalendar />}
            mask={DATE_FORMAT.replace(/[a-zA-Z]/g, '0')}
            placeholder={DATE_FORMAT}
            onBlur={(e) => {
              // force form to update the new value
              form.setFieldValue(module.field, e.target.value);
              handleBlur();
            }}
          />
        );
      case InputType.MONEY:
        return (
          <NumberInput
            {...componentProps}
            key={form.key(module.field)}
            allowNegative={false}
            decimalScale={2}
            fixedDecimalScale
            leftSection={<IconCurrencyDollar />}
            thousandSeparator=","
          />
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    setForm(props.initialValues);
  }, [props.initialValues]);

  return (
    <>
      <h2>{props.title}</h2>
      <form>
        <Stack>
          {props.formModules?.map(renderFormModule)}
        </Stack>
      </form>
    </>
  );
};

export default LoanFormSection;
