
function Header({
  search,
  setSearch,
  cartCount,
  onLogin,
  onCart,
  user,
  onLogout,
}) {
  return (
    <header className="header">
      <div className="header-top">
        <a href="/" className="logo">
          <span>🛒</span> Tokri
        </a>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search for groceries, gadgets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span>🔍</span>
        </div>

        <div className="header-actions">
          {user ? (
            <>
              <span className="user-greeting">
                Hi, {user.name}
              </span>

              <button onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <button onClick={onLogin}>
              Login
            </button>
          )}

          <button
            className="cart-button"
            onClick={onCart}
          >
            🛒 Cart ({cartCount})
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
