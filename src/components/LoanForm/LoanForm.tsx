import { useEffect, useState } from 'react';
import { Alert, Center, Grid, Loader } from '@mantine/core';
import { IconAlertHexagon } from '@tabler/icons-react';
import AppError from '@Components/AppError';
import { RequestState } from '@/store/constants';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import LoanFormSection from './LoanFormSection';
import { LoanData, LoanEntity } from './types';
import {
  fetchFormConfig,
  fetchLoanFields,
  selectLoanFields,
  selectLoanFormConfig,
  selectLoanFormStatus,
  selectLoanFormError,
  saveLoanFields,
} from './loanFormSlice';

const LoanForm = () => {
  const dispatch = useAppDispatch();
  const formStatus = useAppSelector(selectLoanFormStatus);
  const formError = useAppSelector(selectLoanFormError);
  const formConfig = useAppSelector(selectLoanFormConfig)
  const formFields = useAppSelector(selectLoanFields);

  const [hasErrors, setHasErrors] = useState(false);

  const getFormModules = (entity: LoanEntity) => (
    formConfig?.filter((module) => module.entity === entity)
  );

  useEffect(() => {
    if (!formConfig) {
      dispatch(fetchFormConfig());
    }
    if (!formFields) {
      dispatch(fetchLoanFields());
    }
  }, []);

  const handleChange = async (
    entity: LoanEntity,
    newValues: LoanData,
    hasErrors: boolean
  ) => {
    setHasErrors(hasErrors);
    if (!hasErrors) {
      if (entity === LoanEntity.LOAN) {
        await dispatch(saveLoanFields({ Loan: newValues }))
      } else if (entity === LoanEntity.BORROWER) {
        await dispatch(saveLoanFields({ Borrower: newValues }))
      }
      dispatch(fetchLoanFields());
    }
  }

  const renderFormSections = () => (
    <>
      <Grid.Col span={1}>
        <LoanFormSection
          title="Loan Information"
          formModules={getFormModules(LoanEntity.LOAN)}
          initialValues={formFields?.Loan}
          onChange={(newValues, hasErrors) =>
            handleChange(LoanEntity.LOAN, newValues, hasErrors)
          }
        />
      </Grid.Col>
      <Grid.Col span={1}>
        <LoanFormSection
          title="Borrower Information"
          formModules={getFormModules(LoanEntity.BORROWER)}
          initialValues={formFields?.Borrower}
          onChange={(newValues, hasErrors) =>
            handleChange(LoanEntity.BORROWER, newValues, hasErrors)
          }
        />
      </Grid.Col>
    </>
  );

  const renderFeedback = () => {
    if (hasErrors) {
      return (
        <Alert
          color="red"
          title="Invalid inputs detected"
          icon={<IconAlertHexagon />}
        >
          Please correct any errors. Your changes have not been saved.
        </Alert>
      );
    }
  };

  switch (formStatus) {
    case RequestState.PENDING:
      return <Center><Loader /></Center>;
    case RequestState.FAILED:
      return <AppError error={formError} />;
    default:
      return (
        <Grid grow columns={2} gutter="xl">
          {renderFormSections()}
          <Grid.Col id="form-feedback" span={2} mih="100px">
            {renderFeedback()}
          </Grid.Col>
        </Grid>
      );
  }
}

export default LoanForm