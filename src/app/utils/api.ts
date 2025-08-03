import axios from 'axios';

const API_KEY = process.env.NEXT_PUBLIC_COINGECKO_API_KEY;
const BASE_URL = 'https://api.coingecko.com/api/v3';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'x-cg-demo-api-key': API_KEY,
  },
});

export const coinGeckoAPI = {
  getCoins: async (page: number = 1, perPage: number = 50) => {
    const response = await api.get('/coins/markets', {
      params: {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: perPage,
        page,
        sparkline: false,
      },
    });
    return response.data;
  },

  getCoinDetail: async (id: string) => {
    const response = await api.get(`/coins/${id}`, {
      params: {
        localization: false,
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false,
        sparkline: false,
      },
    });
    return response.data;
  },

  getCoinChart: async (id: string, days: string = '7') => {
    const response = await api.get(`/coins/${id}/market_chart`, {
      params: {
        vs_currency: 'usd',
        days,
      },
    });
    return response.data;
  },

  searchCoins: async (query: string) => {
    const response = await api.get('/search', {
      params: { query },
    });
    return response.data;
  },
};
