import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchUsers } from '../services/users';
import { LoadingSpinner, ErrorMessage, EmptyState } from './Common';
import { Search, RotateCcw } from 'lucide-react';

export const Users = ({ isDark }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const { data: initialUsers, isLoading, error, refetch } = useQuery({
    queryKey: ['users'],
    queryFn: () => fetchUsers(12),
  });

  const filteredUsers = initialUsers?.filter(
    (user) =>
      user.name.first.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.name.last.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.location.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return <LoadingSpinner isDark={isDark} />;
  if (error) return <ErrorMessage error={error} isDark={isDark} />;

  return (
    <div className="card">
      <h2 className="card-title">👥 Random Users</h2>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="search-wrapper" style={{ flex: 1 }}>
          <Search className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search users by name, email, or country..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <button onClick={() => refetch()} className="btn btn-primary">
          <RotateCcw size={18} />
          Refresh
        </button>
      </div>

      {!filteredUsers || filteredUsers.length === 0 ? (
        <EmptyState message="No users found" isDark={isDark} />
      ) : (
        <div className="users-grid">
          {filteredUsers.map((user) => (
            <div key={user.login.uuid} className="user-card">
              <div className="user-header">
                <img
                  src={user.picture.large}
                  alt={`${user.name.first} ${user.name.last}`}
                  className="user-avatar"
                />
                <h3 className="user-name">
                  {user.name.first} {user.name.last}
                </h3>
              </div>
              <div className="user-info">
                <div className="info-item">
                  <p className="info-label">Email</p>
                  <p className="info-value">{user.email}</p>
                </div>

                <div className="info-item">
                  <p className="info-label">Phone</p>
                  <p className="info-value">{user.phone}</p>
                </div>

                <div className="info-item">
                  <p className="info-label">Location</p>
                  <p className="info-value">
                    {user.location.city}, {user.location.country}
                  </p>
                </div>

                <div className="info-item">
                  <p className="info-label">Username</p>
                  <p className="info-value">@{user.login.username}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
