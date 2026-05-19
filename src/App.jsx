import { ThemeProvider } from './components/ThemeContext';
import ThemeButton from './components/ThemeButton';
import { AuthProvider } from './components/AuthContext';
import UserProfile from './components/UserProfile';

function App() {
  return (
    <>
    <ThemeProvider>
      <div>
        <h1>Context API Example</h1>
        <ThemeButton />
      </div>
    </ThemeProvider>
     <AuthProvider>
      <div>
        <h1>User Authentication Example</h1>
        <UserProfile />
      </div>
    </AuthProvider>
    </>
  );
}

export default App;