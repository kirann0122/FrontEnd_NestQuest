import { Routes, Route } from 'react-router-dom';
import Login from './LoginComponent/Login';
import Register from './Register_Componenet/Register';
import CustomerDashboard from './DashboardComponent/CustomerDashboard';

// Temporary dummy components for testing
// const CustomerDashboard = () => <h1>Customer Dashboard (Coming Soon)</h1>;
const OwnerDashboard = () => <h1>Owner Dashboard (Coming Soon)</h1>;

function App() {
  return (
    <div>
      <Routes>
        {/* When the URL is exactly "/", show the Login page */}
        <Route path="/" element={<Login />} />
        
        {/* Other pages */}
        <Route path="/register" element={<Register/>} />
        <Route path="/customer-dashboard" element={<CustomerDashboard />} />
        <Route path="/owner-dashboard" element={<OwnerDashboard />} />
      </Routes>
    </div>
  );
}

export default App;