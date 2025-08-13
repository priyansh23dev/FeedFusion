// src/utils/validationSchema.js
import * as Yup from 'yup';

export const loginValidationSchema = Yup.object().shape({
  username: Yup.string()
    .required('Username is required')
    .min(3, 'Username should be at least 3 characters'),
  password: Yup.string()
    .required('Password is required')
    .min(6, 'Password should be at least 6 characters'),
});
