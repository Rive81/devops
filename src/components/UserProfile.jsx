import { use } from 'react';
import { AuthContext } from './AuthContext';

function UserProfile() {
  const { user, logout } = use(AuthContext);

  if (!user) {
    return <p>No user logged in</p>;
  }

  return (
    <div>
      <h2>Welcome, {user}</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default UserProfile;