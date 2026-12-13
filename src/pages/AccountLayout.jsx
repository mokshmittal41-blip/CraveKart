import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function AccountLayout() {
  const { user } = useAppContext();

  let firstName = 'Foodie';
  if (user && user.name) {
    firstName = user.name.split(' ')[0];
  }

  return (
    <main className="account-page">
      <section className="orders-header">
        <div className="section-container">
          <span className="section-tag">Account Dashboard</span>
          <h1 className="page-title">Welcome, {firstName}</h1>
          <p className="page-subtitle">
            Manage your profile, saved delivery address, and past food orders.
          </p>

          <nav className="account-tabs" aria-label="Account Sections">
            <NavLink
              to="/account"
              end
              className={({ isActive }) => {
                if (isActive) {
                  return 'account-tab-link active';
                }
                return 'account-tab-link';
              }}
            >
              👤 My Profile
            </NavLink>
            <NavLink
              to="/account/orders"
              className={({ isActive }) => {
                if (isActive) {
                  return 'account-tab-link active';
                }
                return 'account-tab-link';
              }}
            >
              📦 My Orders
            </NavLink>
          </nav>
        </div>
      </section>

      <section className="account-content-section">
        <div className="section-container">
          <Outlet />
        </div>
      </section>
    </main>
  );
}
