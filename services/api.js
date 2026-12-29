import axios from 'axios';

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_ANON_KEY;

export const api =
  url && key
    ? axios.create({
        baseURL: `${url}/rest/v1`,
        headers: { apikey: key, authorization: `Bearer ${key}` },
      })
    : null;
