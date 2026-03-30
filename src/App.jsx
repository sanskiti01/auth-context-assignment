import { useAuth } from "./context/useAuth";

function App() {
  const { user, login, logout, isAuthenticated } = useAuth();

  const handleLogin = () => {
    const dummyUser = { name: "Sankriti" };
    const dummyToken = "abc123";

    login(dummyUser, dummyToken);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Auth Test</h1>

      {!isAuthenticated ? (
        <button onClick={handleLogin}>Login</button>
      ) : (
        <>
          <h2>Welcome {user?.name}</h2>
          <button onClick={logout}>Logout</button>
        </>
      )}
    </div>
  );
}

export default App;