import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function GoogleSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    if (token) {
      localStorage.setItem('token', token);
      window.history.replaceState({}, document.title, '/google-success');
      navigate('/dashboard');
    } else {
      navigate('/');
    }
  }, [navigate]);

  return (
    <div>
      <h2>Google Login Successful!</h2>
      <p>Redirecting to dashboard...</p>
    </div>
  );
}

export default GoogleSuccess;