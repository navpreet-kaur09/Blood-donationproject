export const GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export function validateDonor({ name, age, email, phone, group, city }) {
  if (!name.trim()) return 'Please enter your name.';
  if (Number(age) < 18 || Number(age) > 65) return 'Age must be between 18 and 65.';
  if (!/^\S+@\S+\.\S+$/.test(email)) return 'Please enter a valid email.';
  if (!/^\d{10}$/.test(phone)) return 'Phone must be 10 digits.';
  if (!group || !city.trim()) return 'Choose a blood group and enter a city.';
  return '';
}
