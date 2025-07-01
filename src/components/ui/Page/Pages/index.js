// Pages/index.js
import {PublicPages} from './public';
import {AuthPages} from './auth';

export const Pages = {
    ...PublicPages,
    ...AuthPages
};