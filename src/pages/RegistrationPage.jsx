import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerThunk } from "../features/auth/authSlice";
import { createCustomerThunk } from "../features/customer/customerSlice";

function RegistrationPage() {
  const [isRegistered, setIsRegistered] = useState(false);
  const [userData, setUserData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const dispatch = useDispatch();
  const { loading, error, message, user } = useSelector((state) => state.auth);
  console.log(loading, error, message, user);

  const [customerData, setCustomerData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    address: "",
    phone: "",
    userId: "",
  });

  const reset = () => {
    setUserData({
      email: "",
      password: "",
      confirmPassword: "",
    });
  };
  const resetCustomerData = () => {
    setCustomerData({
      firstName: "",
      middleName: "",
      lastName: "",
      address: "",
      phone: "",
      userId: "",
    });
  };
  useEffect(() => {
    if (user) {
      setCustomerData((prevData) => ({
        ...prevData,
        userId: user._id,
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (userData.password !== userData.confirmPassword) {
      alert("Passwords do not match");
    } else {
      dispatch(
        registerThunk({
          email: userData.email,
          password: userData.password,
        }),
      );
      setIsRegistered(true);
    }
    reset();
  };

  const handleCustomerChange = (e) => {
    setCustomerData({ ...customerData, [e.target.name]: e.target.value });
  };

  const handleCustomerSubmit = (e) => {
    e.preventDefault();
    dispatch(createCustomerThunk(customerData));
    resetCustomerData();
  };

  return (
    <div className="container">
      {!isRegistered ? (
        <>
          <h1 className="text-center m-2 p-3">Registration Page</h1>
          <form
            onSubmit={handleSubmit}
            className="mx-auto w-50 my-5 card p-4 shadow"
          >
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter email"
                name="email"
                value={userData.email}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                value={userData.password}
                onChange={handleChange}
                placeholder="Enter password"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="confirmPassword" className="form-label">
                Confirm Password
              </label>
              <input
                type="password"
                className="form-control"
                id="confirmPassword"
                placeholder="Confirm password"
                name="confirmPassword"
                value={userData.confirmPassword}
                onChange={handleChange}
              />
            </div>
            <button type="submit" className="btn mt-5 w-100 btn-primary">
              Register
            </button>
          </form>
        </>
      ) : (
        <form onSubmit={handleCustomerSubmit}>
          <h1 className="text-center m-2 p-3">Fill Customer Details</h1>
          <div className="mb-3">
            <label htmlFor="firstName" className="form-label">
              First Name
            </label>
            <input
              type="text"
              className="form-control"
              id="firstName"
              placeholder="Enter first name"
              name="firstName"
              value={customerData.firstName}
              onChange={handleCustomerChange}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="middleName" className="form-label">
              Middle Name
            </label>
            <input
              type="text"
              className="form-control"
              id="middleName"
              placeholder="Enter middle name"
              name="middleName"
              value={customerData.middleName}
              onChange={handleCustomerChange}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="lastName" className="form-label">
              Last Name
            </label>
            <input
              type="text"
              className="form-control"
              id="lastName"
              placeholder="Enter last name"
              name="lastName"
              value={customerData.lastName}
              onChange={handleCustomerChange}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="address" className="form-label">
              Address
            </label>
            <input
              type="text"
              className="form-control"
              id="address"
              placeholder="Enter address"
              name="address"
              value={customerData.address}
              onChange={handleCustomerChange}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="phone" className="form-label">
              Phone
            </label>
            <input
              type="text"
              className="form-control"
              id="phone"
              placeholder="Enter phone number"
              name="phone"
              value={customerData.phone}
              onChange={handleCustomerChange}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="userId" className="form-label">
              User ID
            </label>
            <input
              disabled="true"
              type="text"
              className="form-control"
              id="userId"
              placeholder="Enter user ID"
              name="userId"
              value={customerData.userId}
            />
          </div>
          <button type="submit" className="btn mt-5 w-100 btn-primary">
            Save Customer Details
          </button>
        </form>
      )}
    </div>
  );
}

export default RegistrationPage;
