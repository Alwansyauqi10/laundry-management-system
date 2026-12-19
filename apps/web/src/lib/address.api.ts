import api from "@/lib/axios";

export interface Address {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  address: string;
  province: string;
  city: string;
  district: string;
  postalCode: string;
  latitude: string;
  longitude: string;
  isPrimary: boolean;
}

export type CreateAddressData = Omit<Address, "id">;

export const getAddresses = async () => {
  const response = await api.get<{ addresses: Address[] }>("/addresses");
  return response.data.addresses;
};

export const createAddress = async (data: CreateAddressData) => {
  const response = await api.post<{ address: Address }>("/addresses", data);
  return response.data.address;
};

export const updateAddress = async (id: string, data: CreateAddressData) => {
  const response = await api.patch<{ address: Address }>(
    `/addresses/${id}`,
    data,
  );
  return response.data.address;
};

export const deleteAddress = async (id: string) => {
  const response = await api.delete(`/addresses/${id}`);
  return response.data;
};
