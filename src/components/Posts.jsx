import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchPosts, searchPosts } from '../services/posts';
import { LoadingSpinner, ErrorMessage, EmptyState } from './Common';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

export const Posts = ({ isDark }) => {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const pageSize = 5;

  const { data, isLoading, error } = useQuery({
    queryKey: ['posts', page],
    queryFn: () => fetchPosts(page, pageSize),
  });

  const { data: searchResults } = useQuery({
    queryKey: ['posts-search', searchTerm],
    queryFn: () => searchPosts(searchTerm),
    enabled: searchTerm.length > 0,
  });

  const displayData = searchTerm ? searchResults : data?.data;
  const totalPages = data ? Math.ceil(data.total / pageSize) : 0;

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setPage(1);
  };

  if (isLoading && !data) return <LoadingSpinner isDark={isDark} />;
  if (error) return <ErrorMessage error={error} isDark={isDark} />;

  return (
    <div className="card">
      <h2 className="card-title">📝 JSONPlaceholder Posts</h2>

      <div className="search-container">
        <div className="search-wrapper">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search posts..."
            value={searchTerm}
            onChange={handleSearch}
            className="search-input"
          />
        </div>
      </div>

      {!displayData || displayData.length === 0 ? (
        <EmptyState message="No posts found" isDark={isDark} />
      ) : (
        <>
          <div>
            {displayData.map((post) => (
              <div key={post.id} className="post-item">
                <h3 className="post-title">{post.title}</h3>
                <p className="post-body">{post.body}</p>
                <p className="post-meta">Post ID: {post.id}</p>
              </div>
            ))}
          </div>

          {!searchTerm && (
            <div className="button-group">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="btn btn-primary"
              >
                <ChevronLeft size={20} />
                Previous
              </button>

              <span className="pagination-text">
                Page {page} of {totalPages}
              </span>

              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="btn btn-primary"
              >
                Next
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
