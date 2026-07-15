import React from 'react';

const Login = () => {
  return (
    <div className="login-container">
      {/* Left / Form Section */}
      <div className="form-section">
        {/* App Logo */}
        <div className="logo-area">
          <div className="logo-icon">
            <i className="fas fa-graduation-cap"></i>
          </div>
          <div className="logo-text">
            <h2>EduManage</h2>
            <p>Student Management System</p>
          </div>
        </div>

        {/* Form Details */}
        <div className="form-card">
          <h1>Welcome Back! 👋</h1>
          <p className="subtitle">Sign in to continue to your account</p>

          <form onSubmit={(e) => e.preventDefault()}>
            {/* Email Input */}
            <div className="input-group">
              <div className="input-label-row">
                <label htmlFor="email">Email Address</label>
              </div>
              <div className="input-wrapper">
                <input type="email" id="email" defaultValue="admin@edumanage.com" placeholder="Enter your email" required />
              </div>
            </div>

            {/* Password Input */}
            <div className="input-group">
              <div className="input-label-row">
                <label htmlFor="password">Password</label>
                <a href="#" className="forgot-link">Forgot Password?</a>
              </div>
              <div className="input-wrapper">
                <input type="password" id="password" defaultValue="••••••••••••" placeholder="Enter your password" required />
                <i className="far fa-eye-slash"></i>
              </div>
            </div>

            {/* Remember Me */}
            <label className="remember-me">
              <input type="checkbox" defaultChecked />
              Remember Me
            </label>

            {/* Sign In Button */}
            <button type="submit" className="btn-signin">Sign In</button>
          </form>

          {/* Divider */}
          <div className="divider">or continue with</div>

          {/* Social Logins */}
          <div className="social-login">
            <button className="social-btn">
              <img src="https://cdn1.iconfinder.com/data/icons/google_jfk_icons_by_carlosjung/512/google.png" alt="Google" />
            </button>
            <button class="social-btn">
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" />
            </button>
            <button class="social-btn">
              <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple" />
            </button>
          </div>

          {/* Footer Link */}
          <div className="footer-text">
            Don't have an account? <a href="#">Register Now</a>
          </div>
        </div>
      </div>

      {/* Right Illustration Section */}
      <div className="illustration-section">
        <img src="https://storyset.com/images/students.svg" alt="Students Illustration" />
      </div>
    </div>
  );
};

export default Login;