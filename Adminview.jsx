import { useState } from "react";
import {
  ADMIN_AUTH_KEY,
  ADMIN_PASSCODE,
  DEFAULT_VOLUNTEER_PHOTO,
} from "../data/initialData";

function AdminLogo() {
  return (
    <div className="logo-mark" aria-hidden="true">
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M12 7.5C10.9 5.9 8.5 5.9 7.5 7.5C6.6 8.9 7.2 10.6 12 13.5C16.8 10.6 17.4 8.9 16.5 7.5C15.5 5.9 13.1 5.9 12 7.5Z"
          fill="currentColor"
          stroke="none"
        />
        <path d="M3 15H21C20.5 18.5 17 20.5 12 20.5C7 20.5 3.5 18.5 3 15Z" />
        <path d="M8 20.5H16" />
      </svg>
    </div>
  );
}

export default function AdminView({
  donations,
  volunteers,
  onApproveDonation,
  onMarkPickedUp,
  onDeleteDonation,
  onDeleteVolunteer,
  onResetSampleData,
  onBackToUser,
}) {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(ADMIN_AUTH_KEY) === "true"
  );
  const [passcode, setPasscode] = useState("");
  const [loginError, setLoginError] = useState(false);

  function setUnlockedState(nextUnlocked) {
    sessionStorage.setItem(ADMIN_AUTH_KEY, nextUnlocked ? "true" : "false");
    setUnlocked(nextUnlocked);
  }

  function handleLoginSubmit(e) {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      setLoginError(false);
      setPasscode("");
      setUnlockedState(true);
    } else {
      setLoginError(true);
    }
  }

  function handleResetClick() {
    const shouldReset = window.confirm(
      "Reset all donations and volunteers back to default sample data?"
    );
    if (!shouldReset) return;
    onResetSampleData();
  }

  const totalPosts = donations.length;
  const availableCount = donations.filter((d) => d.status === "Available").length;
  const claimedCount = donations.filter((d) => d.status !== "Available").length;

  return (
    <div className="container">
      <header className="navbar">
        <div className="brand-wrap">
          <AdminLogo />
          <div className="brand-text">
            <span className="brand-title">Admin Control Portal</span>
            <span className="brand-sub">Food Surplus Connector</span>
          </div>
        </div>

        <div className="nav-links">
          <button type="button" className="nav-btn" onClick={onBackToUser}>
            Back to User Site
          </button>
          {unlocked && (
            <>
              <button
                type="button"
                className="secondary-btn"
                onClick={handleResetClick}
              >
                Reset Sample Data
              </button>
              <button
                type="button"
                className="delete-btn"
                onClick={() => setUnlockedState(false)}
              >
                Lock Admin
              </button>
            </>
          )}
        </div>
      </header>

      {!unlocked ? (
        <section className="card admin-login-card">
          <span className="pill-tag">Restricted Access</span>
          <h2>Admin Login</h2>
          <p>Enter admin passcode to manage food donations and volunteers.</p>
          <form className="admin-login-form" onSubmit={handleLoginSubmit}>
            <input
              type="password"
              placeholder="Enter passcode (hint: admin123)"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              required
            />
            <button type="submit" className="primary-btn">
              Unlock Admin Panel
            </button>
          </form>
          {loginError && (
            <p className="error-text">Incorrect passcode. Please try again.</p>
          )}
        </section>
      ) : (
        <section>
          <div className="stats-row">
            <div className="stat-card">
              <h3>Total Posts</h3>
              <p>{totalPosts}</p>
            </div>
            <div className="stat-card">
              <h3>Available</h3>
              <p>{availableCount}</p>
            </div>
            <div className="stat-card">
              <h3>Claimed / Approved / Picked Up</h3>
              <p>{claimedCount}</p>
            </div>
          </div>

          <h2 className="section-title">Manage Food Donations</h2>
          <div className="cards-grid">
            {donations.length === 0 ? (
              <div className="card">
                <p>No food donations found.</p>
              </div>
            ) : (
              donations.map((item) => {
                const safeBadgeClass = item.status.replace(/\s+/g, "-");
                return (
                  <div key={item.id} className="card">
                    <span className={`badge ${safeBadgeClass}`}>{item.status}</span>
                    <h3>{item.title}</h3>
                    <p>
                      <strong>Quantity:</strong> {item.qty}
                    </p>
                    <p>
                      <strong>Location:</strong> {item.location}
                    </p>
                    <p>
                      <strong>Expiry:</strong> {item.expiry}
                    </p>
                    <div className="admin-actions">
                      <button
                        type="button"
                        className="approve-btn"
                        onClick={() => onApproveDonation(item.id)}
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        className="pickup-btn"
                        onClick={() => onMarkPickedUp(item.id)}
                      >
                        Mark Picked Up
                      </button>
                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() => onDeleteDonation(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <h2 className="section-title" style={{ marginTop: "30px" }}>
            Registered Volunteers
          </h2>
          <div className="cards-grid">
            {volunteers.length === 0 ? (
              <div className="card">
                <p>No volunteers registered yet.</p>
              </div>
            ) : (
              volunteers.map((vol) => (
                <div key={vol.id} className="card">
                  <div className="vol-card-top">
                    <img
                      src={vol.photo || DEFAULT_VOLUNTEER_PHOTO}
                      alt={vol.name}
                      className="vol-avatar"
                    />
                    <div>
                      <h3>{vol.name}</h3>
                      <span className="vol-role-tag">Pickup Volunteer</span>
                    </div>
                  </div>
                  <p>
                    <strong>Area:</strong> {vol.area}
                  </p>
                  <p>
                    <strong>Vehicle:</strong> {vol.vehicle}
                  </p>
                  <p>
                    <strong>Phone:</strong> {vol.phone}
                  </p>
                  <div className="admin-actions">
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => onDeleteVolunteer(vol.id)}
                    >
                      Remove Volunteer
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      )}
    </div>
  );
}