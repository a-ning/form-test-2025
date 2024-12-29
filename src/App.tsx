import { Provider } from 'react-redux';
import { Container, MantineProvider, Stack } from '@mantine/core';
import '@mantine/core/styles.css';

import LoanForm from '@Components/LoanForm/LoanForm'
import { store } from '@/store/store';

function App() {
  return (
    <Provider store={store}>
      <MantineProvider>
        <Container h="100vh">
          <Stack h="100%" justify="center">
            <LoanForm />
          </Stack>
        </Container>
      </MantineProvider>
    </Provider>
  )
}

export default App
