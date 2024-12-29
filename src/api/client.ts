import { FormModuleConfig, LoanPayload } from '@Components/LoanForm/types';
import defaultConfig from '@Resources/form-config.json'

export default class MyServiceClient {
  static getLoanFormConfig = async (): Promise<Array<FormModuleConfig>> => {
    // TODO: get form config. placeholder config below
    return new Promise((resolve, reject) => {
      try {
        resolve(defaultConfig as Array<FormModuleConfig>);
      } catch (e) {
        reject(`Failed to load the form configuration: ${e}`)
      }
    });
  };

  static getLoan = async (loanId?: string): Promise<LoanPayload | null> => {
    if (loanId) {
      console.log(`getting loan information for loan ${loanId}...`);
      // TODO: retrieve loan info from backing store
    }
    return new Promise((resolve, reject) => {
      try {
        const storedFields = localStorage.getItem('loanFields');
        if (storedFields !== null) {
          resolve(JSON.parse(storedFields) as LoanPayload);
        }
      } catch (e) {
        reject(`Failed to load saved loan information: ${e}`)
      }
      resolve(null);
    });
  };

  static patchLoanFields = async (fieldValues: LoanPayload, loanId?: string):
  Promise<void> => {
    if (loanId) {
      console.log(`putting loan information for loan ${loanId}...`);
      // TODO: put loan info to backing store
    }

    const loanToUpdate = await MyServiceClient.getLoan(loanId) || {};
    const patchedLoan = { ...loanToUpdate, ...fieldValues };

    return new Promise((resolve, reject) => {
      try {
        localStorage.setItem('loanFields', JSON.stringify(patchedLoan));
        console.log('saved!');
        console.dir(localStorage.getItem('loanFields'));
      } catch (e) {
        reject(`Failed to save loan information: ${e}`);
      }
      resolve();
    });
  };
}