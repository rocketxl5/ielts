import { authValidationSchema } from './authValidationSchema';

export const setSchema = (fields) => Object.fromEntries(
    Object.entries(authValidationSchema).filter(([key]) =>
        fields.some((field) => field.name === key)
    )
);