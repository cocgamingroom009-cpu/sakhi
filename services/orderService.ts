
import { CustomOrder } from '../types';

const STORAGE_KEY = 'sakhi_orders';

export const saveOrder = (order: Omit<CustomOrder, 'id' | 'date' | 'status'>): CustomOrder => {
  const existingOrdersStr = localStorage.getItem(STORAGE_KEY);
  const existingOrders: CustomOrder[] = existingOrdersStr ? JSON.parse(existingOrdersStr) : [];

  const newOrder: CustomOrder = {
    ...order,
    id: Math.random().toString(36).substr(2, 9),
    date: new Date().toISOString(),
    status: 'pending'
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify([newOrder, ...existingOrders]));
  return newOrder;
};

export const getOrders = (): CustomOrder[] => {
  const existingOrdersStr = localStorage.getItem(STORAGE_KEY);
  return existingOrdersStr ? JSON.parse(existingOrdersStr) : [];
};
