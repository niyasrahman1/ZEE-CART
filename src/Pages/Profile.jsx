import React, { useEffect, useState } from "react";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
  }, []);

  if (!user) {
    return (
      <div className="page">
        <h2>Please login first</h2>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="profile-card glass">

        <span className="page-badge">ZEE CART</span>

        <h1>My Profile</h1>

        <div className="profile-details">

          <div>
            <span>Name</span>
            <h3>{user.name}</h3>
          </div>

          <div>
            <span>Email</span>
            <h3>{user.email}</h3>
          </div>

          <div>
            <span>Phone</span>
            <h3>{user.phone}</h3>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;