import API from "../../api/axios";

const createCustomer = async (userData) => {
  try {
    const response = await API.post("/customers/create", userData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export { createCustomer };