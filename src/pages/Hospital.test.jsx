import { fireEvent, render, screen } from '@testing-library/react';
import { DonorProvider } from '../context/DonorContext.jsx';
import Hospital from './Hospital.jsx';

test('verifying a hospital opens the dashboard tabs', () => {
  global.fetch = () => new Promise(() => {});
  render(<DonorProvider><Hospital /></DonorProvider>);
  fireEvent.change(screen.getByLabelText('Government Hospital ID'), { target: { value: 'HOSP-101' } });
  fireEvent.click(screen.getByText('Verify Hospital'));
  expect(screen.getByText('Total Blood Units')).toBeTruthy();
  for (const tab of [/Donation Camps/, /Donor Status/, /Blood Requests/, /Live Stock/, /Manage Blood/]) {
    fireEvent.click(screen.getByRole('button', { name: tab }));
  }
  expect(screen.getByText('Save Blood Stock')).toBeTruthy();
});
