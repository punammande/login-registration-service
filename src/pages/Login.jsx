// // import React, { useState, useContext } from "react";
// // import { useNavigate, Link } from "react-router-dom";
// // import { AuthContext } from "../context/AuthContext";
// // import { ArrowLeft } from "lucide-react"; // Add this import

// // export default function Login() {
// //   const { login } = useContext(AuthContext);
// //   const [form, setForm] = useState({ email: "", password: "" });
// //   const [loading, setLoading] = useState(false);
// //   const navigate = useNavigate();

// //   const submit = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);
// //     try {
// //       await login(form);
// //       navigate("/dashboard");
// //     } catch (err) {
// //       alert(err?.response?.data?.message || "Login failed");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };


// //    // Navigation functions
// //   const handleNavigateToSignup = () => {
// //     navigate("/signup");
// //   };

// //   const handleNavigateToHome = () => {
// //     navigate("/"); // or whatever your landing page route is
// //   };

// //   return (
// //      <div className="min-h-screen flex">
// //       {/* Left Side - Blue Welcome Section */}
// //       <div className="flex-1 bg-gradient-to-br from-indigo-600 to-blue-700 flex flex-col justify-center items-start p-12 lg:p-20 text-white">
// //         <h1 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
// //           Welcome Back!
// //         </h1>
// //         <p className="text-xl opacity-90 leading-relaxed max-w-md">
// //           Sign in to access your dashboard, manage projects, and stay ahead.
// //         </p>
// //       </div>

// //       {/* Right Side - Login Form */}
// //       <div className="flex-1 bg-slate-50 flex flex-col justify-center items-center p-8">
// //         <div className="bg-white p-12 rounded-2xl shadow-2xl w-full max-w-md">
// //           <h2 className="text-3xl font-semibold text-gray-900 mb-10 text-center">
// //             Login
// //           </h2>

// //           <form onSubmit={submit} className="space-y-6">
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700 mb-2">
// //                 Email
// //               </label>
// //               <input
// //                 required
// //                 value={form.email}
// //                 onChange={(e) => setForm({ ...form, email: e.target.value })}
// //                 type="email"
// //                 placeholder="Email"
// //                 className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none transition-colors"
// //               />
// //             </div>

// //             <div>
// //               <label className="block text-sm font-medium text-gray-700 mb-2">
// //                 Password
// //               </label>
// //               <input
// //                 required
// //                 value={form.password}
// //                 onChange={(e) => setForm({ ...form, password: e.target.value })}
// //                 type="password"
// //                 placeholder="Password"
// //                 className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none transition-colors"
// //               />
// //             </div>

// //             {/* <button
// //               type="submit"
// //               className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200 hover:transform hover:-translate-y-0.5"
// //             >
// //               Login
// //             </button> */}
// //             <button disabled={loading}  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200 hover:transform hover:-translate-y-0.5">
// //               {loading ? "Logging in…" : "Login"}
// //             </button>

// //             <div className="text-center">
// //               <span className="text-gray-600 text-sm">Don't have an account? </span>
// //               <button
// //                 type="button"
// //                 onClick={handleNavigateToSignup}
// //                 className="text-indigo-600 hover:text-indigo-700 font-medium text-sm underline"
// //               >
// //                 Register
// //               </button>
// //             </div>
// //           </form>

// //           {/* <div className="text-center mt-6">
// //             <button
// //               onClick={handleNavigateToHome}
// //               className="text-gray-500 hover:text-gray-700 text-sm flex items-center justify-center mx-auto transition-colors"
// //             >
// //               <ArrowLeft className="w-4 h-4 mr-1" />
// //               Back to Home
// //             </button>
// //           </div> */}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// import React, { useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";
// import { ArrowLeft, Mail, Key, CheckCircle, Building2, Zap, Layers3 } from "lucide-react";

// export default function Login() {
//   const { login, forgotPassword, resetPassword } = useContext(AuthContext);
//   const [currentStep, setCurrentStep] = useState("login"); // "login", "forgot", "reset", "success"
//   const [loginForm, setLoginForm] = useState({ email: "", password: "" });
//   const [forgotForm, setForgotForm] = useState({ email: "" });
//   const [resetForm, setResetForm] = useState({ 
//     email: "", 
//     code: "", 
//     new_password: "",
//     confirm_password: ""
//   });
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await login(loginForm);
//       navigate("/dashboard");
//     } catch (err) {
//       alert(err?.response?.data?.message || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleForgotPassword = async (e) => {
//     e.preventDefault();
//     setLoading(true);
    
//     try {
//       await forgotPassword(forgotForm);
//       setResetForm({ ...resetForm, email: forgotForm.email });
//       setCurrentStep("reset");
//     } catch (err) {
//       alert(err?.response?.data?.message || "Failed to send reset code");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleResetPassword = async (e) => {
//     e.preventDefault();
    
//     if (resetForm.new_password !== resetForm.confirm_password) {
//       alert("Passwords do not match");
//       return;
//     }

//     if (resetForm.new_password.length < 6) {
//       alert("Password must be at least 6 characters long");
//       return;
//     }
    
//     setLoading(true);
    
//     try {
//       await resetPassword({
//         email: resetForm.email,
//         code: resetForm.code,
//         new_password: resetForm.new_password
//       });
//       setCurrentStep("success");
//     } catch (err) {
//       console.error("Reset password error:", err);
      
//       let errorMessage = "Password reset failed";
//       if (err?.response?.data?.detail) {
//         if (Array.isArray(err.response.data.detail)) {
//           errorMessage = err.response.data.detail.map(d => d.msg || d).join(", ");
//         } else {
//           errorMessage = err.response.data.detail;
//         }
//       } else if (err?.response?.data?.message) {
//         errorMessage = err.response.data.message;
//       }
      
//       alert(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleNavigateToSignup = () => {
//     navigate("/signup");
//   };

//   const handleShowForgotPassword = () => {
//     setForgotForm({ email: loginForm.email });
//     setCurrentStep("forgot");
//   };

//   const handleBackToLogin = () => {
//     setCurrentStep("login");
//     setForgotForm({ email: "" });
//     setResetForm({ email: "", code: "", new_password: "", confirm_password: "" });
//   };

//   const handleBackToForgot = () => {
//     setCurrentStep("forgot");
//     setResetForm({ ...resetForm, code: "", new_password: "", confirm_password: "" });
//   };

//   const handleSuccessToLogin = () => {
//     setCurrentStep("login");
//     setLoginForm({ email: "", password: "" });
//     setForgotForm({ email: "" });
//     setResetForm({ email: "", code: "", new_password: "", confirm_password: "" });
//   };

//   const handleResendResetCode = async () => {
//     setLoading(true);
//     try {
//       await forgotPassword({ email: resetForm.email });
//       alert("Reset code resent to your email");
//     } catch (err) {
//       alert("Failed to resend reset code");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
//       {/* Left Side - NeevIQ Branding & Info */}
//       <div className="order-1 flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center items-start p-6 sm:p-8 lg:p-12 xl:p-20 text-white relative overflow-hidden">
//         {/* Background Pattern */}
//         <div className="absolute inset-0 opacity-10">
//           <div className="absolute top-20 left-20 w-32 h-32 border border-slate-600 rotate-45"></div>
//           <div className="absolute bottom-32 right-16 w-24 h-24 border border-slate-600 rotate-12"></div>
//           <div className="absolute top-1/3 right-1/4 w-16 h-16 border border-slate-600"></div>
//         </div>
        
//         {/* Logo Area */}
//         <div className="mb-8 lg:mb-12 z-10">
//           <div className="flex items-center space-x-3 mb-4">
//             <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
//               <Building2 className="w-6 h-6 text-white" />
//             </div>
//             <span className="text-2xl font-bold tracking-tight">NeevIQ</span>
//           </div>
//           <p className="text-slate-400 text-sm font-medium">Build with Intelligence</p>
//         </div>

//         {/* Dynamic Content */}
//         <div className="z-10">
//           {currentStep === "login" ? (
//             <>
//               <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
//                 Welcome Back
//               </h1>
//               <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-md mb-8">
//                 Access your AI-powered construction platform. Streamline workflows, enhance collaboration, and drive project success.
//               </p>
              
//               {/* Feature Icons */}
//               <div className="flex space-x-6 opacity-70">
//                 <div className="flex items-center space-x-2">
//                   <Zap className="w-5 h-5 text-blue-400" />
//                   <span className="text-sm text-slate-400">AI-Powered</span>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <Layers3 className="w-5 h-5 text-blue-400" />
//                   <span className="text-sm text-slate-400">BIM Ready</span>
//                 </div>
//               </div>
//             </>
//           ) : currentStep === "forgot" ? (
//             <>
//               <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
//                 Reset Password
//               </h1>
//               <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-md">
//                 Don't worry, we'll help you regain access to your construction intelligence platform.
//               </p>
//             </>
//           ) : currentStep === "reset" ? (
//             <>
//               <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
//                 Secure Reset
//               </h1>
//               <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-md">
//                 Enter the verification code and create a new secure password for your account.
//               </p>
//             </>
//           ) : (
//             <>
//               <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
//                 All Set!
//               </h1>
//               <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-md">
//                 Your password has been reset successfully. Ready to build with intelligence?
//               </p>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Right Side - Form */}
//       <div className="order-2 flex-1 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8">
//         <div className="bg-white p-6 sm:p-8 lg:p-12 rounded-3xl shadow-xl border border-slate-200 w-full max-w-md relative">
//           {/* Subtle gradient overlay */}
//           <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent rounded-3xl pointer-events-none"></div>
          
//           <div className="relative z-10">
//             {currentStep === "login" ? (
//               // Login Form
//               <>
//                 <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 text-center">
//                   Sign In
//                 </h2>
//                 <p className="text-slate-600 text-center mb-6 sm:mb-8">
//                   Access your NeevIQ dashboard
//                 </p>

//                 <form onSubmit={handleLogin} className="space-y-5">
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Email Address
//                     </label>
//                     <input
//                       required
//                       value={loginForm.email}
//                       onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
//                       type="email"
//                       placeholder="Enter your email"
//                       className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-all duration-200 text-sm sm:text-base hover:border-slate-300"
//                     />
//                   </div>

//                   <div>
//                     <div className="flex justify-between items-center mb-2">
//                       <label className="block text-sm font-semibold text-slate-700">
//                         Password
//                       </label>
//                       <button
//                         type="button"
//                         onClick={handleShowForgotPassword}
//                         className="text-xs sm:text-sm text-blue-600 hover:text-blue-700 font-semibold transition-colors"
//                       >
//                         Forgot Password?
//                       </button>
//                     </div>
//                     <input
//                       required
//                       value={loginForm.password}
//                       onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
//                       type="password"
//                       placeholder="Enter your password"
//                       className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-all duration-200 text-sm sm:text-base hover:border-slate-300"
//                     />
//                   </div>

//                   <button 
//                     type="submit"
//                     disabled={loading}  
//                     className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base shadow-lg hover:shadow-xl"
//                   >
//                     {loading ? (
//                       <span className="flex items-center justify-center">
//                         <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
//                         Signing In...
//                       </span>
//                     ) : (
//                       "Sign In"
//                     )}
//                   </button>

//                   <div className="text-center pt-2">
//                     <span className="text-slate-600 text-sm">Don't have an account? </span>
//                     <button
//                       type="button"
//                       onClick={handleNavigateToSignup}
//                       className="text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors"
//                     >
//                       Create Account
//                     </button>
//                   </div>
//                 </form>
//               </>
//             ) : currentStep === "forgot" ? (
//               // Forgot Password Form
//               <>
//                 <div className="text-center mb-6 sm:mb-8">
//                   <div className="mx-auto w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
//                     <Key className="w-8 h-8 text-blue-600" />
//                   </div>
//                   <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
//                     Forgot Password?
//                   </h2>
//                   <p className="text-slate-600 text-sm">
//                     No worries! Enter your email and we'll send you a reset code.
//                   </p>
//                 </div>

//                 <form onSubmit={handleForgotPassword} className="space-y-5">
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Email Address
//                     </label>
//                     <input
//                       required
//                       value={forgotForm.email}
//                       onChange={(e) => setForgotForm({ ...forgotForm, email: e.target.value })}
//                       type="email"
//                       placeholder="Enter your email address"
//                       className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-all duration-200 text-sm sm:text-base hover:border-slate-300"
//                     />
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base shadow-lg hover:shadow-xl"
//                   >
//                     {loading ? (
//                       <span className="flex items-center justify-center">
//                         <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
//                         Sending Code...
//                       </span>
//                     ) : (
//                       "Send Reset Code"
//                     )}
//                   </button>
//                 </form>

//                 <div className="text-center mt-6">
//                   <button
//                     type="button"
//                     onClick={handleBackToLogin}
//                     className="text-slate-500 hover:text-slate-700 text-sm flex items-center justify-center mx-auto transition-colors"
//                   >
//                     <ArrowLeft className="w-4 h-4 mr-2" />
//                     Back to Sign In
//                   </button>
//                 </div>
//               </>
//             ) : currentStep === "reset" ? (
//               // Reset Password Form
//               <>
//                 <div className="text-center mb-6 sm:mb-8">
//                   <div className="mx-auto w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
//                     <Mail className="w-8 h-8 text-blue-600" />
//                   </div>
//                   <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
//                     Enter Reset Code
//                   </h2>
//                   <p className="text-slate-600 text-sm">
//                     We've sent a reset code to <br />
//                     <strong className="text-slate-900 break-all">{resetForm.email}</strong>
//                   </p>
//                 </div>

//                 <form onSubmit={handleResetPassword} className="space-y-5">
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Reset Code
//                     </label>
//                     <input
//                       required
//                       value={resetForm.code}
//                       onChange={(e) => setResetForm({ ...resetForm, code: e.target.value })}
//                       type="text"
//                       placeholder="Enter reset code"
//                       className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-all duration-200 text-center text-lg font-mono tracking-wider hover:border-slate-300"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       New Password
//                     </label>
//                     <input
//                       required
//                       value={resetForm.new_password}
//                       onChange={(e) => setResetForm({ ...resetForm, new_password: e.target.value })}
//                       type="password"
//                       placeholder="Enter new password"
//                       minLength="6"
//                       className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-all duration-200 text-sm sm:text-base hover:border-slate-300"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Confirm New Password
//                     </label>
//                     <input
//                       required
//                       value={resetForm.confirm_password}
//                       onChange={(e) => setResetForm({ ...resetForm, confirm_password: e.target.value })}
//                       type="password"
//                       placeholder="Confirm new password"
//                       minLength="6"
//                       className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-all duration-200 text-sm sm:text-base hover:border-slate-300"
//                     />
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base shadow-lg hover:shadow-xl"
//                   >
//                     {loading ? (
//                       <span className="flex items-center justify-center">
//                         <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
//                         Resetting Password...
//                       </span>
//                     ) : (
//                       "Reset Password"
//                     )}
//                   </button>
//                 </form>

//                 <div className="text-center mt-6 space-y-3">
//                   <p className="text-slate-600 text-sm">
//                     Didn't receive the code?{" "}
//                     <button
//                       type="button"
//                       onClick={handleResendResetCode}
//                       disabled={loading}
//                       className="text-blue-600 hover:text-blue-700 font-semibold transition-colors disabled:text-slate-400"
//                     >
//                       {loading ? "Sending..." : "Resend Code"}
//                     </button>
//                   </p>
                  
//                   <button
//                     type="button"
//                     onClick={handleBackToForgot}
//                     className="text-slate-500 hover:text-slate-700 text-sm flex items-center justify-center mx-auto transition-colors"
//                   >
//                     <ArrowLeft className="w-4 h-4 mr-2" />
//                     Back to Email
//                   </button>
//                 </div>
//               </>
//             ) : (
//               // Success Page
//               <>
//                 <div className="text-center mb-6 sm:mb-8">
//                   <div className="mx-auto w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
//                     <CheckCircle className="w-8 h-8 text-green-600" />
//                   </div>
//                   <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
//                     Success!
//                   </h2>
//                   <p className="text-slate-600 text-sm">
//                     Your password has been reset successfully. You can now sign in with your new password.
//                   </p>
//                 </div>

//                 <button
//                   onClick={handleSuccessToLogin}
//                   className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base shadow-lg hover:shadow-xl"
//                 >
//                   Continue to Sign In
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// import React, { useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// // import { AuthContext } from "../context/AuthContext";
// import AuthProvider, { AuthContext } from "../context/AuthContext";
// import { ArrowLeft, Mail, Key, CheckCircle, Building2, Zap, Layers3, Eye, EyeOff, AlertCircle } from "lucide-react";

// export default function Login() {
//   const { login, forgotPassword, resetPassword, resendResetCode } = useContext(AuthContext);
//   const [currentStep, setCurrentStep] = useState("login"); // "login", "forgot", "reset", "success"
//   const [loginForm, setLoginForm] = useState({ email: "", password: "" });
//   const [forgotForm, setForgotForm] = useState({ email: "" });
//   const [resetForm, setResetForm] = useState({ 
//     email: "", 
//     code: "", 
//     new_password: "",
//     confirm_password: ""
//   });
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
//   const [showNewPassword, setShowNewPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const navigate = useNavigate();

//   // Password validation function
//   const validatePassword = (password) => {
//     const minLength = password.length >= 8;
//     const hasUpperCase = /[A-Z]/.test(password);
//     const hasLowerCase = /[a-z]/.test(password);
//     const hasNumbers = /\d/.test(password);
//     const hasSymbols = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
//     return {
//       minLength,
//       hasUpperCase,
//       hasLowerCase,
//       hasNumbers,
//       hasSymbols,
//       isValid: minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSymbols
//     };
//   };

//   const clearErrors = () => {
//     setErrors({});
//   };
//   const handleLogin = async (e) => {
//   e.preventDefault();
//   clearErrors();
//   setLoading(true);
  
//   try {
//     await login(loginForm);
//     // Don't navigate here - AuthContext will redirect to App 2
//   } catch (err) {
//     console.error("Login error:", err);

//     if (err.status === 400) {
//       setErrors({ general: err.message });
//     } else if (err.status === 404) {
//       setErrors({ email: "No account found with this email address." });
//     } else {
//       setErrors({ general: err.message || "Login failed. Please try again." });
//     }
//   } finally {
//     setLoading(false);
//   }
//   };
//   const handleForgotPassword = async (e) => {
//     e.preventDefault();
//     clearErrors();
//     setLoading(true);
    
//     try {
//       await forgotPassword(forgotForm);
//       setResetForm({ ...resetForm, email: forgotForm.email });
//       setCurrentStep("reset");
//     } catch (err) {
//       console.error("Forgot password error:", err);
      
//       if (err?.response?.status === 404) {
//         setErrors({ email: "No account found with this email address." });
//       } else if (err?.response?.data?.message) {
//         setErrors({ general: err.response.data.message });
//       } else {
//         setErrors({ general: "Failed to send reset code. Please try again." });
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleResetPassword = async (e) => {
//     e.preventDefault();
//     clearErrors();
    
//     if (resetForm.new_password !== resetForm.confirm_password) {
//       setErrors({ confirm_password: "Passwords do not match." });
//       return;
//     }

//     const passwordValidation = validatePassword(resetForm.new_password);
//     if (!passwordValidation.isValid) {
//       setErrors({ new_password: "Password does not meet the requirements." });
//       return;
//     }
    
//     setLoading(true);
    
//     try {
//       await resetPassword({
//         email: resetForm.email,
//         code: resetForm.code,
//         new_password: resetForm.new_password
//       });
//       setCurrentStep("success");
//     } catch (err) {
//       console.error("Reset password error:", err);
      
//       if (err?.response?.status === 400) {
//         setErrors({ code: "Invalid or expired reset code. Please try again." });
//       } else if (err?.response?.data?.detail) {
//         if (Array.isArray(err.response.data.detail)) {
//           const errorMsg = err.response.data.detail.map(d => d.msg || d).join(", ");
//           setErrors({ general: errorMsg });
//         } else {
//           setErrors({ general: err.response.data.detail });
//         }
//       } else if (err?.response?.data?.message) {
//         setErrors({ general: err.response.data.message });
//       } else {
//         setErrors({ general: "Password reset failed. Please try again." });
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleNavigateToSignup = () => {
//     navigate("/signup");
//   };

//   const handleShowForgotPassword = () => {
//     clearErrors();
//     setForgotForm({ email: loginForm.email });
//     setCurrentStep("forgot");
//   };

//   const handleBackToLogin = () => {
//     clearErrors();
//     setCurrentStep("login");
//     setForgotForm({ email: "" });
//     setResetForm({ email: "", code: "", new_password: "", confirm_password: "" });
//   };

//   const handleBackToForgot = () => {
//     clearErrors();
//     setCurrentStep("forgot");
//     setResetForm({ ...resetForm, code: "", new_password: "", confirm_password: "" });
//   };

//   const handleSuccessToLogin = () => {
//     clearErrors();
//     setCurrentStep("login");
//     setLoginForm({ email: "", password: "" });
//     setForgotForm({ email: "" });
//     setResetForm({ email: "", code: "", new_password: "", confirm_password: "" });
//   };

//   const handleResendResetCode = async () => {
//     clearErrors();
//     setLoading(true);
    
//     try {
//       // Use dedicated resend API if available, otherwise fallback to forgotPassword
//       if (resendResetCode) {
//         await resendResetCode({ email: resetForm.email });
//       } else {
//         await forgotPassword({ email: resetForm.email });
//       }
//       setErrors({ success: "Reset code sent successfully!" });
//     } catch (err) {
//       console.error("Resend code error:", err);
//       setErrors({ general: "Failed to resend reset code. Please try again." });
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Error display component
//   const ErrorMessage = ({ error }) => {
//     if (!error) return null;
//     return (
//       <div className="flex items-center space-x-2 text-red-600 text-sm mt-1">
//         <AlertCircle className="w-4 h-4 flex-shrink-0" />
//         <span>{error}</span>
//       </div>
//     );
//   };

//   // Success message component
//   const SuccessMessage = ({ message }) => {
//     if (!message) return null;
//     return (
//       <div className="flex items-center space-x-2 text-green-600 text-sm mt-1">
//         <CheckCircle className="w-4 h-4 flex-shrink-0" />
//         <span>{message}</span>
//       </div>
//     );
//   };

//   // Password requirements component
//   const PasswordRequirements = ({ password, show }) => {
//     if (!show) return null;
    
//     const validation = validatePassword(password);
    
//     const RequirementItem = ({ met, text }) => (
//       <div className={`flex items-center space-x-2 text-xs ${met ? 'text-green-600' : 'text-gray-500'}`}>
//         <div className={`w-1.5 h-1.5 rounded-full ${met ? 'bg-green-600' : 'bg-gray-300'}`}></div>
//         <span>{text}</span>
//       </div>
//     );

//     return (
//       <div className="mt-2 p-3 bg-gray-50 rounded-lg space-y-1">
//         <p className="text-xs font-medium text-gray-700 mb-2">Password must contain:</p>
//         <RequirementItem met={validation.minLength} text="At least 8 characters" />
//         <RequirementItem met={validation.hasUpperCase} text="One uppercase letter" />
//         <RequirementItem met={validation.hasLowerCase} text="One lowercase letter" />
//         <RequirementItem met={validation.hasNumbers} text="One number" />
//         <RequirementItem met={validation.hasSymbols} text="One special character" />
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
//       {/* Left Side - NeevIQ Branding & Info */}
//       <div className="order-1 flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center items-start p-6 sm:p-8 lg:p-12 xl:p-20 text-white relative overflow-hidden">
//         {/* Background Pattern */}
//         <div className="absolute inset-0 opacity-10">
//           <div className="absolute top-20 left-20 w-32 h-32 border border-slate-600 rotate-45"></div>
//           <div className="absolute bottom-32 right-16 w-24 h-24 border border-slate-600 rotate-12"></div>
//           <div className="absolute top-1/3 right-1/4 w-16 h-16 border border-slate-600"></div>
//         </div>
        
//         {/* Logo Area */}
//         <div className="mb-8 lg:mb-12 z-10">
//           <div className="flex items-center space-x-3 mb-4">
//             <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
//               <Building2 className="w-6 h-6 text-white" />
//             </div>
//             <span className="text-2xl font-bold tracking-tight">NeevIQ</span>
//           </div>
//           <p className="text-slate-400 text-sm font-medium">Build with Intelligence</p>
//         </div>

//         {/* Dynamic Content */}
//         <div className="z-10">
//           {currentStep === "login" ? (
//             <>
//               <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
//                 Welcome Back
//               </h1>
//               <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-md mb-8">
//                 Access your AI-powered construction platform. Streamline workflows, enhance collaboration, and drive project success.
//               </p>
              
//               {/* Feature Icons */}
//               <div className="flex space-x-6 opacity-70">
//                 <div className="flex items-center space-x-2">
//                   <Zap className="w-5 h-5 text-blue-400" />
//                   <span className="text-sm text-slate-400">AI-Powered</span>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <Layers3 className="w-5 h-5 text-blue-400" />
//                   <span className="text-sm text-slate-400">BIM Ready</span>
//                 </div>
//               </div>
//             </>
//           ) : currentStep === "forgot" ? (
//             <>
//               <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
//                 Reset Password
//               </h1>
//               <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-md">
//                 Don't worry, we'll help you regain access to your construction intelligence platform.
//               </p>
//             </>
//           ) : currentStep === "reset" ? (
//             <>
//               <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
//                 Secure Reset
//               </h1>
//               <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-md">
//                 Enter the verification code and create a new secure password for your account.
//               </p>
//             </>
//           ) : (
//             <>
//               <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
//                 All Set!
//               </h1>
//               <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-md">
//                 Your password has been reset successfully. Ready to build with intelligence?
//               </p>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Right Side - Form */}
//       <div className="order-2 flex-1 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8">
//         <div className="bg-white p-6 sm:p-8 lg:p-12 rounded-3xl shadow-xl border border-slate-200 w-full max-w-md relative">
//           {/* Subtle gradient overlay */}
//           <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent rounded-3xl pointer-events-none"></div>
          
//           <div className="relative z-10">
//             {/* General Error Message */}
//             {errors.general && (
//               <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
//                 <ErrorMessage error={errors.general} />
//               </div>
//             )}

//             {/* Success Message */}
//             {errors.success && (
//               <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
//                 <SuccessMessage message={errors.success} />
//               </div>
//             )}

//             {currentStep === "login" ? (
//               // Login Form
//               <>
//                 <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 text-center">
//                   Sign In
//                 </h2>
//                 <p className="text-slate-600 text-center mb-6 sm:mb-8">
//                   Access your NeevIQ dashboard
//                 </p>

//                 <form onSubmit={handleLogin} className="space-y-5">
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Email Address
//                     </label>
//                     <input
//                       required
//                       value={loginForm.email}
//                       onChange={(e) => {
//                         setLoginForm({ ...loginForm, email: e.target.value });
//                         if (errors.email) {
//                           setErrors({ ...errors, email: null });
//                         }
//                       }}
//                       type="email"
//                       placeholder="Enter your email"
//                       className={`w-full px-4 py-3 border-2 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none transition-all duration-200 text-sm sm:text-base hover:border-slate-300 ${
//                         errors.email 
//                           ? 'border-red-300 focus:border-red-500' 
//                           : 'border-slate-200 focus:border-blue-500'
//                       }`}
//                     />
//                     <ErrorMessage error={errors.email} />
//                   </div>

//                   <div>
//                     <div className="flex justify-between items-center mb-2">
//                       <label className="block text-sm font-semibold text-slate-700">
//                         Password
//                       </label>
//                       <button
//                         type="button"
//                         onClick={handleShowForgotPassword}
//                         className="text-xs sm:text-sm text-blue-600 hover:text-blue-700 font-semibold transition-colors"
//                       >
//                         Forgot Password?
//                       </button>
//                     </div>
//                     <div className="relative">
//                       <input
//                         required
//                         value={loginForm.password}
//                         onChange={(e) => {
//                           setLoginForm({ ...loginForm, password: e.target.value });
//                           if (errors.password) {
//                             setErrors({ ...errors, password: null });
//                           }
//                         }}
//                         type={showPassword ? "text" : "password"}
//                         placeholder="Enter your password"
//                         className={`w-full px-4 py-3 border-2 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none transition-all duration-200 text-sm sm:text-base hover:border-slate-300 pr-12 ${
//                           errors.password 
//                             ? 'border-red-300 focus:border-red-500' 
//                             : 'border-slate-200 focus:border-blue-500'
//                         }`}
//                       />
//                       <button
//                         type="button"
//                         onClick={() => setShowPassword(!showPassword)}
//                         className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-700"
//                       >
//                         {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                       </button>
//                     </div>
//                     <ErrorMessage error={errors.password} />
//                   </div>

//                   <button 
//                     type="submit"
//                     disabled={loading}  
//                     className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base shadow-lg hover:shadow-xl"
//                   >
//                     {loading ? (
//                       <span className="flex items-center justify-center">
//                         <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
//                         Signing In...
//                       </span>
//                     ) : (
//                       "Sign In"
//                     )}
//                   </button>

//                   <div className="text-center pt-2">
//                     <span className="text-slate-600 text-sm">Don't have an account? </span>
//                     <button
//                       type="button"
//                       onClick={handleNavigateToSignup}
//                       className="text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors"
//                     >
//                       Create Account
//                     </button>
//                   </div>
//                 </form>
//               </>
//             ) : currentStep === "forgot" ? (
//               // Forgot Password Form
//               <>
//                 <div className="text-center mb-6 sm:mb-8">
//                   <div className="mx-auto w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
//                     <Key className="w-8 h-8 text-blue-600" />
//                   </div>
//                   <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
//                     Forgot Password?
//                   </h2>
//                   <p className="text-slate-600 text-sm">
//                     No worries! Enter your email and we'll send you a reset code.
//                   </p>
//                 </div>

//                 <form onSubmit={handleForgotPassword} className="space-y-5">
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Email Address
//                     </label>
//                     <input
//                       required
//                       value={forgotForm.email}
//                       onChange={(e) => {
//                         setForgotForm({ ...forgotForm, email: e.target.value });
//                         if (errors.email) {
//                           setErrors({ ...errors, email: null });
//                         }
//                       }}
//                       type="email"
//                       placeholder="Enter your email address"
//                       className={`w-full px-4 py-3 border-2 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none transition-all duration-200 text-sm sm:text-base hover:border-slate-300 ${
//                         errors.email 
//                           ? 'border-red-300 focus:border-red-500' 
//                           : 'border-slate-200 focus:border-blue-500'
//                       }`}
//                     />
//                     <ErrorMessage error={errors.email} />
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base shadow-lg hover:shadow-xl"
//                   >
//                     {loading ? (
//                       <span className="flex items-center justify-center">
//                         <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
//                         Sending Code...
//                       </span>
//                     ) : (
//                       "Send Reset Code"
//                     )}
//                   </button>
//                 </form>

//                 <div className="text-center mt-6">
//                   <button
//                     type="button"
//                     onClick={handleBackToLogin}
//                     className="text-slate-500 hover:text-slate-700 text-sm flex items-center justify-center mx-auto transition-colors"
//                   >
//                     <ArrowLeft className="w-4 h-4 mr-2" />
//                     Back to Sign In
//                   </button>
//                 </div>
//               </>
//             ) : currentStep === "reset" ? (
//               // Reset Password Form
//               <>
//                 <div className="text-center mb-6 sm:mb-8">
//                   <div className="mx-auto w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
//                     <Mail className="w-8 h-8 text-blue-600" />
//                   </div>
//                   <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
//                     Enter Reset Code
//                   </h2>
//                   <p className="text-slate-600 text-sm">
//                     We've sent a reset code to <br />
//                     <strong className="text-slate-900 break-all">{resetForm.email}</strong>
//                   </p>
//                 </div>

//                 <form onSubmit={handleResetPassword} className="space-y-5">
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Reset Code
//                     </label>
//                     <input
//                       required
//                       value={resetForm.code}
//                       onChange={(e) => {
//                         setResetForm({ ...resetForm, code: e.target.value });
//                         if (errors.code) {
//                           setErrors({ ...errors, code: null });
//                         }
//                       }}
//                       type="text"
//                       placeholder="Enter reset code"
//                       className={`w-full px-4 py-3 border-2 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none transition-all duration-200 text-center text-lg font-mono tracking-wider hover:border-slate-300 ${
//                         errors.code 
//                           ? 'border-red-300 focus:border-red-500' 
//                           : 'border-slate-200 focus:border-blue-500'
//                       }`}
//                     />
//                     <ErrorMessage error={errors.code} />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       New Password
//                     </label>
//                     <div className="relative">
//                       <input
//                         required
//                         value={resetForm.new_password}
//                         onChange={(e) => {
//                           setResetForm({ ...resetForm, new_password: e.target.value });
//                           if (errors.new_password) {
//                             setErrors({ ...errors, new_password: null });
//                           }
//                         }}
//                         type={showNewPassword ? "text" : "password"}
//                         placeholder="Enter new password"
//                         className={`w-full px-4 py-3 border-2 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none transition-all duration-200 text-sm sm:text-base hover:border-slate-300 pr-12 ${
//                           errors.new_password 
//                             ? 'border-red-300 focus:border-red-500' 
//                             : 'border-slate-200 focus:border-blue-500'
//                         }`}
//                       />
//                       <button
//                         type="button"
//                         onClick={() => setShowNewPassword(!showNewPassword)}
//                         className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-700"
//                       >
//                         {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                       </button>
//                     </div>
//                     <ErrorMessage error={errors.new_password} />
//                     <PasswordRequirements password={resetForm.new_password} show={resetForm.new_password.length > 0} />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Confirm New Password
//                     </label>
//                     <div className="relative">
//                       <input
//                         required
//                         value={resetForm.confirm_password}
//                         onChange={(e) => {
//                           setResetForm({ ...resetForm, confirm_password: e.target.value });
//                           if (errors.confirm_password) {
//                             setErrors({ ...errors, confirm_password: null });
//                           }
//                         }}
//                         type={showConfirmPassword ? "text" : "password"}
//                         placeholder="Confirm new password"
//                         className={`w-full px-4 py-3 border-2 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none transition-all duration-200 text-sm sm:text-base hover:border-slate-300 pr-12 ${
//                           errors.confirm_password 
//                             ? 'border-red-300 focus:border-red-500' 
//                             : 'border-slate-200 focus:border-blue-500'
//                         }`}
//                       />
//                       <button
//                         type="button"
//                         onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                         className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-700"
//                       >
//                         {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                       </button>
//                     </div>
//                     <ErrorMessage error={errors.confirm_password} />
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base shadow-lg hover:shadow-xl"
//                   >
//                     {loading ? (
//                       <span className="flex items-center justify-center">
//                         <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
//                         Resetting Password...
//                       </span>
//                     ) : (
//                       "Reset Password"
//                     )}
//                   </button>
//                 </form>

//                 <div className="text-center mt-6 space-y-3">
//                   <p className="text-slate-600 text-sm">
//                     Didn't receive the code?{" "}
//                     <button
//                       type="button"
//                       onClick={handleResendResetCode}
//                       disabled={loading}
//                       className="text-blue-600 hover:text-blue-700 font-semibold transition-colors disabled:text-slate-400"
//                     >
//                       {loading ? "Sending..." : "Resend Code"}
//                     </button>
//                   </p>
                  
//                   <button
//                     type="button"
//                     onClick={handleBackToForgot}
//                     className="text-slate-500 hover:text-slate-700 text-sm flex items-center justify-center mx-auto transition-colors"
//                   >
//                     <ArrowLeft className="w-4 h-4 mr-2" />
//                     Back to Email
//                   </button>
//                 </div>
//               </>
//             ) : (
//               // Success Page
//               <>
//                 <div className="text-center mb-6 sm:mb-8">
//                   <div className="mx-auto w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
//                     <CheckCircle className="w-8 h-8 text-green-600" />
//                   </div>
//                   <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
//                     Success!
//                   </h2>
//                   <p className="text-slate-600 text-sm">
//                     Your password has been reset successfully. You can now sign in with your new password.
//                   </p>
//                 </div>

//                 <button
//                   onClick={handleSuccessToLogin}
//                   className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base shadow-lg hover:shadow-xl"
//                 >
//                   Continue to Sign In
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import AuthProvider, { AuthContext } from "../context/AuthContext";
import { ArrowLeft, Mail, Key, CheckCircle, Building2, Eye, EyeOff, AlertCircle } from "lucide-react";

export default function Login() {
  const { login, forgotPassword, resetPassword, resendResetCode } = useContext(AuthContext);
  const [currentStep, setCurrentStep] = useState("login");
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [forgotForm, setForgotForm] = useState({ email: "" });
  const [resetForm, setResetForm] = useState({ 
    email: "", 
    code: "", 
    new_password: "",
    confirm_password: ""
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const validatePassword = (password) => {
    const minLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSymbols = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    return {
      minLength,
      hasUpperCase,
      hasLowerCase,
      hasNumbers,
      hasSymbols,
      isValid: minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSymbols
    };
  };

  const clearErrors = () => {
    setErrors({});
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    clearErrors();
    setLoading(true);
    
    try {
      await login(loginForm);
    } catch (err) {
      console.error("Login error:", err);

      if (err.status === 400) {
        setErrors({ general: err.message });
      } else if (err.status === 404) {
        setErrors({ email: "No account found with this email address." });
      } else {
        setErrors({ general: err.message || "Login failed. Please try again." });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    clearErrors();
    setLoading(true);
    
    try {
      await forgotPassword(forgotForm);
      setResetForm({ ...resetForm, email: forgotForm.email });
      setCurrentStep("reset");
    } catch (err) {
      console.error("Forgot password error:", err);
      
      if (err?.response?.status === 404) {
        setErrors({ email: "No account found with this email address." });
      } else if (err?.response?.data?.message) {
        setErrors({ general: err.response.data.message });
      } else {
        setErrors({ general: "Failed to send reset code. Please try again." });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    clearErrors();
    
    if (resetForm.new_password !== resetForm.confirm_password) {
      setErrors({ confirm_password: "Passwords do not match." });
      return;
    }

    const passwordValidation = validatePassword(resetForm.new_password);
    if (!passwordValidation.isValid) {
      setErrors({ new_password: "Password does not meet the requirements." });
      return;
    }
    
    setLoading(true);
    
    try {
      await resetPassword({
        email: resetForm.email,
        code: resetForm.code,
        new_password: resetForm.new_password
      });
      setCurrentStep("success");
    } catch (err) {
      console.error("Reset password error:", err);
      
      if (err?.response?.status === 400) {
        setErrors({ code: "Invalid or expired reset code. Please try again." });
      } else if (err?.response?.data?.detail) {
        if (Array.isArray(err.response.data.detail)) {
          const errorMsg = err.response.data.detail.map(d => d.msg || d).join(", ");
          setErrors({ general: errorMsg });
        } else {
          setErrors({ general: err.response.data.detail });
        }
      } else if (err?.response?.data?.message) {
        setErrors({ general: err.response.data.message });
      } else {
        setErrors({ general: "Password reset failed. Please try again." });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleNavigateToSignup = () => {
    navigate("/signup");
  };

  const handleShowForgotPassword = () => {
    clearErrors();
    setForgotForm({ email: loginForm.email });
    setCurrentStep("forgot");
  };

  const handleBackToLogin = () => {
    clearErrors();
    setCurrentStep("login");
    setForgotForm({ email: "" });
    setResetForm({ email: "", code: "", new_password: "", confirm_password: "" });
  };

  const handleBackToForgot = () => {
    clearErrors();
    setCurrentStep("forgot");
    setResetForm({ ...resetForm, code: "", new_password: "", confirm_password: "" });
  };

  const handleSuccessToLogin = () => {
    clearErrors();
    setCurrentStep("login");
    setLoginForm({ email: "", password: "" });
    setForgotForm({ email: "" });
    setResetForm({ email: "", code: "", new_password: "", confirm_password: "" });
  };

  const handleResendResetCode = async () => {
    clearErrors();
    setLoading(true);
    
    try {
      if (resendResetCode) {
        await resendResetCode({ email: resetForm.email });
      } else {
        await forgotPassword({ email: resetForm.email });
      }
      setErrors({ success: "Reset code sent successfully!" });
    } catch (err) {
      console.error("Resend code error:", err);
      setErrors({ general: "Failed to resend reset code. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const ErrorMessage = ({ error }) => {
    if (!error) return null;
    return (
      <div className="flex items-center space-x-2 text-red-600 text-sm mt-1">
        <AlertCircle className="w-4 h-4 flex-shrink-0" />
        <span>{error}</span>
      </div>
    );
  };

  const SuccessMessage = ({ message }) => {
    if (!message) return null;
    return (
      <div className="flex items-center space-x-2 text-green-600 text-sm mt-1">
        <CheckCircle className="w-4 h-4 flex-shrink-0" />
        <span>{message}</span>
      </div>
    );
  };

  const PasswordRequirements = ({ password, show }) => {
    if (!show) return null;
    
    const validation = validatePassword(password);
    
    const RequirementItem = ({ met, text }) => (
      <div className={`flex items-center space-x-2 text-xs ${met ? 'text-green-600' : 'text-gray-500'}`}>
        <div className={`w-1.5 h-1.5 rounded-full ${met ? 'bg-green-600' : 'bg-gray-300'}`}></div>
        <span>{text}</span>
      </div>
    );

    return (
      <div className="mt-2 p-3 bg-gray-50 rounded-lg space-y-1">
        <p className="text-xs font-medium text-gray-700 mb-2">Password must contain:</p>
        <RequirementItem met={validation.minLength} text="At least 8 characters" />
        <RequirementItem met={validation.hasUpperCase} text="One uppercase letter" />
        <RequirementItem met={validation.hasLowerCase} text="One lowercase letter" />
        <RequirementItem met={validation.hasNumbers} text="One number" />
        <RequirementItem met={validation.hasSymbols} text="One special character" />
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white">
      {/* Left Side - NeevIQ Branding */}
      <div className="order-1 flex-1 bg-black flex flex-col justify-center items-start p-6 sm:p-8 lg:p-12 xl:p-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-32 h-32 border border-gray-600 rotate-45"></div>
          <div className="absolute bottom-32 right-16 w-24 h-24 border border-gray-600 rotate-12"></div>
          <div className="absolute top-1/3 right-1/4 w-16 h-16 border border-gray-600"></div>
        </div>
        
        <div className="mb-8 lg:mb-12 z-10">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-black" />
            </div>
            <span className="text-2xl font-bold tracking-tight">NeevIQ</span>
          </div>
          <p className="text-gray-400 text-sm font-medium">Build with Intelligence</p>
        </div>

        <div className="z-10">
          {currentStep === "login" ? (
            <>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
                Welcome Back
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-md mb-8">
                A different kind of services company. AI‑first, tool‑driven, outcome‑obsessed for the built world.
              </p>
            </>
          ) : currentStep === "forgot" ? (
            <>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
                Reset Password
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-md">
                We'll help you regain access to your construction intelligence platform.
              </p>
            </>
          ) : currentStep === "reset" ? (
            <>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
                Secure Reset
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-md">
                Enter the verification code and create a new secure password.
              </p>
            </>
          ) : (
            <>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
                All Set!
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-md">
                Your password has been reset successfully.
              </p>
            </>
          )}
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="order-2 flex-1 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8 bg-white">
        <div className="bg-white p-6 sm:p-8 lg:p-12 rounded-2xl border border-gray-200 w-full max-w-md">
          <div className="relative z-10">
            {errors.general && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <ErrorMessage error={errors.general} />
              </div>
            )}

            {errors.success && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <SuccessMessage message={errors.success} />
              </div>
            )}

            {currentStep === "login" ? (
              <>
                <h2 className="text-2xl sm:text-3xl font-bold text-black mb-2 text-center">
                  Sign In
                </h2>
                <p className="text-gray-600 text-center mb-6 sm:mb-8">
                  Access your NeevIQ dashboard
                </p>

                <form onSubmit={handleLogin} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">
                      Email Address
                    </label>
                    <input
                      required
                      value={loginForm.email}
                      onChange={(e) => {
                        setLoginForm({ ...loginForm, email: e.target.value });
                        if (errors.email) {
                          setErrors({ ...errors, email: null });
                        }
                      }}
                      type="email"
                      placeholder="Enter your email"
                      className={`w-full px-4 py-3 border-2 rounded-lg text-black placeholder-gray-400 focus:outline-none transition-all duration-200 text-sm sm:text-base ${
                        errors.email 
                          ? 'border-red-300 focus:border-red-500' 
                          : 'border-gray-200 focus:border-black hover:border-gray-400'
                      }`}
                    />
                    <ErrorMessage error={errors.email} />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-semibold text-black">
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={handleShowForgotPassword}
                        className="text-xs sm:text-sm text-black hover:text-gray-700 font-semibold transition-colors underline"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        required
                        value={loginForm.password}
                        onChange={(e) => {
                          setLoginForm({ ...loginForm, password: e.target.value });
                          if (errors.password) {
                            setErrors({ ...errors, password: null });
                          }
                        }}
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        className={`w-full px-4 py-3 border-2 rounded-lg text-black placeholder-gray-400 focus:outline-none transition-all duration-200 text-sm sm:text-base pr-12 ${
                          errors.password 
                            ? 'border-red-300 focus:border-red-500' 
                            : 'border-gray-200 focus:border-black hover:border-gray-400'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-black"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    <ErrorMessage error={errors.password} />
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}  
                    className="w-full bg-black hover:bg-gray-900 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-all duration-200 text-sm sm:text-base"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Signing In...
                      </span>
                    ) : (
                      "Sign In"
                    )}
                  </button>

                  <div className="text-center pt-2">
                    <span className="text-gray-600 text-sm">Don't have an account? </span>
                    <button
                      type="button"
                      onClick={handleNavigateToSignup}
                      className="text-black hover:text-gray-700 font-semibold text-sm transition-colors underline"
                    >
                      Create Account
                    </button>
                  </div>
                </form>
              </>
            ) : currentStep === "forgot" ? (
              <>
                <div className="text-center mb-6 sm:mb-8">
                  <div className="mx-auto w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                    <Key className="w-8 h-8 text-black" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-black mb-3">
                    Forgot Password?
                  </h2>
                  <p className="text-gray-600 text-sm">
                    Enter your email and we'll send you a reset code.
                  </p>
                </div>

                <form onSubmit={handleForgotPassword} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">
                      Email Address
                    </label>
                    <input
                      required
                      value={forgotForm.email}
                      onChange={(e) => {
                        setForgotForm({ ...forgotForm, email: e.target.value });
                        if (errors.email) {
                          setErrors({ ...errors, email: null });
                        }
                      }}
                      type="email"
                      placeholder="Enter your email address"
                      className={`w-full px-4 py-3 border-2 rounded-lg text-black placeholder-gray-400 focus:outline-none transition-all duration-200 text-sm sm:text-base ${
                        errors.email 
                          ? 'border-red-300 focus:border-red-500' 
                          : 'border-gray-200 focus:border-black hover:border-gray-400'
                      }`}
                    />
                    <ErrorMessage error={errors.email} />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-black hover:bg-gray-900 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-all duration-200 text-sm sm:text-base"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Sending Code...
                      </span>
                    ) : (
                      "Send Reset Code"
                    )}
                  </button>
                </form>

                <div className="text-center mt-6">
                  <button
                    type="button"
                    onClick={handleBackToLogin}
                    className="text-gray-500 hover:text-black text-sm flex items-center justify-center mx-auto transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Sign In
                  </button>
                </div>
              </>
            ) : currentStep === "reset" ? (
              <>
                <div className="text-center mb-6 sm:mb-8">
                  <div className="mx-auto w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                    <Mail className="w-8 h-8 text-black" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-black mb-3">
                    Enter Reset Code
                  </h2>
                  <p className="text-gray-600 text-sm">
                    We've sent a reset code to <br />
                    <strong className="text-black break-all">{resetForm.email}</strong>
                  </p>
                </div>

                <form onSubmit={handleResetPassword} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">
                      Reset Code
                    </label>
                    <input
                      required
                      value={resetForm.code}
                      onChange={(e) => {
                        setResetForm({ ...resetForm, code: e.target.value });
                        if (errors.code) {
                          setErrors({ ...errors, code: null });
                        }
                      }}
                      type="text"
                      placeholder="Enter reset code"
                      className={`w-full px-4 py-3 border-2 rounded-lg text-black placeholder-gray-400 focus:outline-none transition-all duration-200 text-center text-lg font-mono tracking-wider ${
                        errors.code 
                          ? 'border-red-300 focus:border-red-500' 
                          : 'border-gray-200 focus:border-black hover:border-gray-400'
                      }`}
                    />
                    <ErrorMessage error={errors.code} />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        required
                        value={resetForm.new_password}
                        onChange={(e) => {
                          setResetForm({ ...resetForm, new_password: e.target.value });
                          if (errors.new_password) {
                            setErrors({ ...errors, new_password: null });
                          }
                        }}
                        type={showNewPassword ? "text" : "password"}
                        placeholder="Enter new password"
                        className={`w-full px-4 py-3 border-2 rounded-lg text-black placeholder-gray-400 focus:outline-none transition-all duration-200 text-sm sm:text-base pr-12 ${
                          errors.new_password 
                            ? 'border-red-300 focus:border-red-500' 
                            : 'border-gray-200 focus:border-black hover:border-gray-400'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-black"
                      >
                        {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    <ErrorMessage error={errors.new_password} />
                    <PasswordRequirements password={resetForm.new_password} show={resetForm.new_password.length > 0} />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <input
                        required
                        value={resetForm.confirm_password}
                        onChange={(e) => {
                          setResetForm({ ...resetForm, confirm_password: e.target.value });
                          if (errors.confirm_password) {
                            setErrors({ ...errors, confirm_password: null });
                          }
                        }}
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm new password"
                        className={`w-full px-4 py-3 border-2 rounded-lg text-black placeholder-gray-400 focus:outline-none transition-all duration-200 text-sm sm:text-base pr-12 ${
                          errors.confirm_password 
                            ? 'border-red-300 focus:border-red-500' 
                            : 'border-gray-200 focus:border-black hover:border-gray-400'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-black"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    <ErrorMessage error={errors.confirm_password} />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-black hover:bg-gray-900 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-all duration-200 text-sm sm:text-base"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Resetting Password...
                      </span>
                    ) : (
                      "Reset Password"
                    )}
                  </button>
                </form>

                <div className="text-center mt-6 space-y-3">
                  <p className="text-gray-600 text-sm">
                    Didn't receive the code?{" "}
                    <button
                      type="button"
                      onClick={handleResendResetCode}
                      disabled={loading}
                      className="text-black hover:text-gray-700 font-semibold transition-colors disabled:text-gray-400 underline"
                    >
                      {loading ? "Sending..." : "Resend Code"}
                    </button>
                  </p>
                  
                  <button
                    type="button"
                    onClick={handleBackToForgot}
                    className="text-gray-500 hover:text-black text-sm flex items-center justify-center mx-auto transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Email
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="text-center mb-6 sm:mb-8">
                  <div className="mx-auto w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-black mb-3">
                    Success!
                  </h2>
                  <p className="text-gray-600 text-sm">
                    Your password has been reset successfully. You can now sign in with your new password.
                  </p>
                </div>

                <button
                  onClick={handleSuccessToLogin}
                  className="w-full bg-black hover:bg-gray-900 text-white py-3 rounded-lg font-semibold transition-all duration-200 text-sm sm:text-base"
                >
                  Continue to Sign In
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}