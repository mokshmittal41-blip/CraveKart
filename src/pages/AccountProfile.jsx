import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import ActionButton from '../components/ActionButton';

export default function AccountProfile() {
  const { user, savedAddress, updateSavedAddress, logout } = useAppContext();

  const [addressForm, setAddressForm] = useState({
    street: savedAddress?.street || '',
    city: savedAddress?.city || 'Mumbai',
    state: savedAddress?.state || 'Maharashtra',
    pincode: savedAddress?.pincode || '',
  });
  const [formError, setFormError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddressForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    setFormError('');
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();

    if (!addressForm.street.trim() || !addressForm.city.trim() || !addressForm.state.trim()) {
      setFormError('Please enter your street address, city, and state.');
      return;
    }

    if (!/^\d{6}$/.test(addressForm.pincode.trim())) {
      setFormError('Please enter a valid 6-digit pincode.');
      return;
    }

    updateSavedAddress({
      street: addressForm.street.trim(),
      city: addressForm.city.trim(),
      state: addressForm.state.trim(),
      pincode: addressForm.pincode.trim(),
    });
  };

  return (
    <div className="account-profile-grid">
      <section className="checkout-card account-info-card">
        <h2 className="card-heading">Account Details</h2>
        <div className="profile-details-list">
          <div className="profile-detail-row">
            <span className="profile-label">Full Name</span>
            <strong>{user?.name || 'CraveKart User'}</strong>
          </div>
          <div className="profile-detail-row">
            <span className="profile-label">Email</span>
            <strong>{user?.email || 'Not provided'}</strong>
          </div>
          {user?.phone && (
            <div className="profile-detail-row">
              <span className="profile-label">Phone</span>
              <strong>{user.phone}</strong>
            </div>
          )}
        </div>

        <ActionButton
          type="button"
          variant="secondary"
          onClick={logout}
          className="account-logout-btn"
        >
          Sign Out
        </ActionButton>
      </section>

      <section className="checkout-card">
        <h2 className="card-heading">Saved Delivery Address</h2>

        {formError && (
          <div className="account-form-error" role="alert">
            ⚠️ {formError}
          </div>
        )}

        <form onSubmit={handleSaveAddress} className="account-address-form">
          <div className="form-group">
            <label className="form-label" htmlFor="profile-street">Street Address / Flat *</label>
            <input
              id="profile-street"
              name="street"
              type="text"
              className="form-input"
              placeholder="e.g. Flat 4B, Green Avenue"
              value={addressForm.street}
              onChange={handleChange}
            />
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="profile-city">City *</label>
              <input
                id="profile-city"
                name="city"
                type="text"
                className="form-input"
                placeholder="City"
                value={addressForm.city}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="profile-state">State *</label>
              <input
                id="profile-state"
                name="state"
                type="text"
                className="form-input"
                placeholder="State"
                value={addressForm.state}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="profile-pincode">Pincode *</label>
            <input
              id="profile-pincode"
              name="pincode"
              type="text"
              maxLength={6}
              className="form-input"
              placeholder="6-digit pincode"
              value={addressForm.pincode}
              onChange={handleChange}
            />
          </div>

          <ActionButton type="submit" variant="primary">
            Save Address
          </ActionButton>
        </form>
      </section>
    </div>
  );
}
