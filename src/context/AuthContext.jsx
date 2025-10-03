import React, { createContext, useState, useEffect } from "react";
import api from "../services/api";
import * as authService from "../services/authService";

export const AuthContext = createContext();

/*
  Behavior:
  - on mount: call refresh() to check cookie-based refresh (if any) and then get /auth/me
  - login: call authService.login -> server sets refresh cookie, returns accessToken -> set token in axios header and fetch /auth/me
  - logout: call authService.logout -> clear local user
*/

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // helper to set axios Authorization header
  const setAccessToken = (token) => {
    if (token) api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    else delete api.defaults.headers.common["Authorization"];
  };

  // try to refresh on mount (if refresh cookie present)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const r = await authService.refresh(); // calls /auth/refresh using cookie (withCredentials)
        if (r?.accessToken) {
          setAccessToken(r.accessToken);
          const me = await authService.getMe();
          if (mounted) setUser(me.user || me);
        }
      } catch (err) {
        // no session
        setUser(null);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, []);

  // const handleLogin = async ({ email, password }) => {
  //   const res = await authService.login({ email, password });
  //   console.log("login", res);
    
  //   // Fix: Check for the correct token path
  //   const accessToken = res?.result?.AccessToken || res?.accessToken;
    
  //   if (accessToken) {
  //     setAccessToken(accessToken);
      
  //     const me = await authService.getMe();
  //     setUser(me.user || me);
  //   }
  //   return res;
  // };

  
// const handleLogin = async ({ email, password }) => {
//   try {
//     const res = await authService.login({ email, password });
//     console.log("logintry", res);

//     // If backend says login failed, throw manually
//     if (res?.success === false) {
//       throw { status: 400, message: res.error || "Login failed" };
//     }

//     const accessToken = res?.result?.AccessToken || res?.accessToken;

//     if (accessToken) {
//       setAccessToken(accessToken);
//       const me = await authService.getMe();
//       setUser(me.user || me);
//     }

//     return res;
//   } catch (err) {
//     console.log("login catch", err);

//     if (err.response) {
//       throw {
//         status: err.response.status,
//         message: err.response.data?.message || "Login failed",
//       };
//     } else {
//       throw { status: err.status || 0, message: err.message || "Unexpected error" };
//     }
//   }
// };

const handleLogin = async ({ email, password }) => {
  try {
    const res = await authService.login({ email, password });
    // console.log("logintry", res);
    

    if (res?.success === false) {
      throw { status: 400, message: res.error || "Login failed" };
    }

    const accessToken = res?.result?.AccessToken || res?.accessToken;
    // alert("login"+accessToken);

    if (accessToken) {
      setAccessToken(accessToken);
      
      // Get user data
      const me = await authService.getMe();
      const userData = me.user || me;
      
      // Store in App 1 (optional)
      setUser(userData);
      console.log(userData.user_info.email);
      
      // Redirect to App 2 with token
      const dashboardUrl = 'http://localhost:3000'; // Your Next.js app URL
      const redirectUrl = `${dashboardUrl}/auth/callback?token=${accessToken}&email=${userData.user_info.email}`;
      window.location.href = redirectUrl;
    }

    return res;
  } catch (err) {
    console.log("login catch", err);

    if (err.response) {
      throw {
        status: err.response.status,
        message: err.response.data?.message || "Login failed",
      };
    } else {
      throw { status: err.status || 0, message: err.message || "Unexpected error" };
    }
  }
};




  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch (e) {
      // ignore
    }
    setUser(null);
    setAccessToken(null);
  };

  const handleSignup = async ({ email, password, confirm_password }) => {
    return authService.signup({ email, password, confirm_password });
  };

  const handleConfirm = async ({ email, confirmation_code }) => {
    return authService.confirmSignup({ email, confirmation_code });
  };

  const handleForgotPassword = async ({ email }) => {
    return authService.forgotPassword({ email });
  };

  const handleResetPassword = async ({ email, code, new_password }) => {
    return authService.resetPassword({ email, code, new_password });
  };
  const handleResendConfirmationCode = async ({ email }) => {
  return authService.resendConfirmationCode({ email });
};

  return (
    <AuthContext.Provider
      value={{ 
        user, 
        loading, 
        login: handleLogin, 
        logout: handleLogout, 
        signup: handleSignup, 
        confirm: handleConfirm,
        forgotPassword: handleForgotPassword,
        resetPassword: handleResetPassword,
        resendConfirmationCode: handleResendConfirmationCode
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
export default AuthProvider;