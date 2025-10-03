// // import React, { useState, useContext } from "react";
// // import { AuthContext } from "../context/AuthContext";
// // import { useNavigate } from "react-router-dom";
// // import { ArrowLeft, Mail } from "lucide-react";

// // export default function Signup() {
// //   const { signup, confirm } = useContext(AuthContext);
// //   const [currentStep, setCurrentStep] = useState("signup"); // "signup" or "confirm"
// //   const [signupForm, setSignupForm] = useState({ 
// //     email: "", 
// //     password: "", 
// //     confirm_password: "" 
// //   });
// //   const [confirmForm, setConfirmForm] = useState({ 
// //     email: "", 
// //     confirmation_code: "" 
// //   });
// //   const [loading, setLoading] = useState(false);
// //   const navigate = useNavigate();

// //   const handleSignup = async (e) => {
// //     e.preventDefault();
    
// //     // Validate password confirmation
// //     if (signupForm.password !== signupForm.confirm_password) {
// //       alert("Passwords do not match");
// //       return;
// //     }
    
// //     setLoading(true);
// //     try {
// //       await signup(signupForm);
// //       // Set the email for confirmation step
// //       setConfirmForm({ ...confirmForm, email: signupForm.email });
// //       // Switch to confirmation step
// //       setCurrentStep("confirm");
// //     } catch (err) {
// //       alert(err?.response?.data?.message || "Signup failed");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleConfirm = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);
    
// //     try {
// //       await confirm(confirmForm);
// //       alert("Account confirmed successfully! You can now sign in.");
// //       navigate("/login");
// //     } catch (err) {
// //       console.error("Confirmation error:", err);
      
// //       // Show detailed error message
// //       let errorMessage = "Confirmation failed";
// //       if (err?.response?.data?.detail) {
// //         if (Array.isArray(err.response.data.detail)) {
// //           errorMessage = err.response.data.detail.map(d => d.msg || d).join(", ");
// //         } else {
// //           errorMessage = err.response.data.detail;
// //         }
// //       } else if (err?.response?.data?.message) {
// //         errorMessage = err.response.data.message;
// //       }
      
// //       alert(errorMessage);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleNavigateToLogin = () => {
// //     navigate("/login");
// //   };

// //   const handleBackToSignup = () => {
// //     setCurrentStep("signup");
// //     setConfirmForm({ email: "", confirmation_code: "" });
// //   };

// //   const handleResendCode = async () => {
// //     setLoading(true);
// //     try {
// //       await signup({ 
// //         email: confirmForm.email, 
// //         password: signupForm.password, 
// //         confirm_password: signupForm.password 
// //       });
// //       alert("Verification code resent to your email");
// //     } catch (err) {
// //       alert("Failed to resend verification code");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen flex flex-col lg:flex-row">
// //       {/* Right Side - Welcome Message (Mobile First, Desktop Right) */}
// //       <div className="order-1 lg:order-2 flex-1 bg-gradient-to-br from-emerald-600 to-green-700 flex flex-col justify-center items-start p-6 sm:p-8 lg:p-12 xl:p-20 text-white">
// //         {currentStep === "signup" ? (
// //           <>
// //             <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
// //               Join Neev AI!
// //             </h1>
// //             <p className="text-base sm:text-lg lg:text-xl opacity-90 leading-relaxed max-w-md">
// //               Create your account and start revolutionizing your construction takeoff process with AI-powered tools.
// //             </p>
// //           </>
// //         ) : (
// //           <>
// //             <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
// //               Almost There!
// //             </h1>
// //             <p className="text-base sm:text-lg lg:text-xl opacity-90 leading-relaxed max-w-md">
// //               Just one more step to activate your Neev AI account. Check your email for the verification code.
// //             </p>
// //           </>
// //         )}
// //       </div>

// //       {/* Left Side - Form (Mobile First, Desktop Left) */}
// //       <div className="order-2 lg:order-1 flex-1 bg-slate-50 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8">
// //         <div className="bg-white p-6 sm:p-8 lg:p-12 rounded-2xl shadow-2xl w-full max-w-md">
          
// //           {currentStep === "signup" ? (
// //             // Signup Form
// //             <>
// //               <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-6 sm:mb-8 lg:mb-10 text-center">
// //                 Create Account
// //               </h2>

// //               <form onSubmit={handleSignup} className="space-y-4 sm:space-y-5">
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 mb-2">
// //                     Email
// //                   </label>
// //                   <input
// //                     required
// //                     value={signupForm.email}
// //                     onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
// //                     type="email"
// //                     placeholder="Email"
// //                     className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none transition-colors text-sm sm:text-base"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 mb-2">
// //                     Password
// //                   </label>
// //                   <input
// //                     required
// //                     value={signupForm.password}
// //                     onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
// //                     type="password"
// //                     placeholder="Password"
// //                     minLength="6"
// //                     className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none transition-colors text-sm sm:text-base"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 mb-2">
// //                     Confirm Password
// //                   </label>
// //                   <input
// //                     required
// //                     value={signupForm.confirm_password}
// //                     onChange={(e) => setSignupForm({ ...signupForm, confirm_password: e.target.value })}
// //                     type="password"
// //                     placeholder="Confirm Password"
// //                     minLength="6"
// //                     className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none transition-colors text-sm sm:text-base"
// //                   />
// //                 </div>

// //                 <button
// //                   type="submit"
// //                   disabled={loading}
// //                   className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white py-2 sm:py-3 rounded-lg font-semibold transition-colors duration-200 hover:transform hover:-translate-y-0.5 mt-4 sm:mt-6 text-sm sm:text-base"
// //                 >
// //                   {loading ? "Creating Account..." : "Create Account"}
// //                 </button>

// //                 <div className="text-center pt-2">
// //                   <span className="text-gray-600 text-xs sm:text-sm">Already have an account? </span>
// //                   <button
// //                     type="button"
// //                     onClick={handleNavigateToLogin}
// //                     className="text-indigo-600 hover:text-indigo-700 font-medium text-xs sm:text-sm underline"
// //                   >
// //                     Login
// //                   </button>
// //                 </div>
// //               </form>
// //             </>
// //           ) : (
// //             // Confirmation Form
// //             <>
// //               <div className="text-center mb-6 sm:mb-8">
// //                 <div className="mx-auto w-12 h-12 sm:w-16 sm:h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
// //                   <Mail className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-600" />
// //                 </div>
// //                 <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-3 sm:mb-4">
// //                   Check Your Email
// //                 </h2>
// //                 <p className="text-gray-600 text-xs sm:text-sm px-2">
// //                   We've sent a verification code to <br />
// //                   <strong className="break-all">{confirmForm.email}</strong>
// //                 </p>
// //               </div>

// //               <form onSubmit={handleConfirm} className="space-y-4 sm:space-y-5">
// //                 <div>
// //                   <label className="block text-sm font-medium text-gray-700 mb-2">
// //                     Verification Code
// //                   </label>
// //                   <input
// //                     required
// //                     value={confirmForm.confirmation_code}
// //                     onChange={(e) => setConfirmForm({ ...confirmForm, confirmation_code: e.target.value })}
// //                     type="text"
// //                     placeholder="Enter verification code"
// //                     className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none transition-colors text-center text-base sm:text-lg font-mono tracking-wider"
// //                   />
// //                 </div>

// //                 <button
// //                   type="submit"
// //                   disabled={loading}
// //                   className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white py-2 sm:py-3 rounded-lg font-semibold transition-colors duration-200 hover:transform hover:-translate-y-0.5 text-sm sm:text-base"
// //                 >
// //                   {loading ? "Verifying..." : "Verify Email Address"}
// //                 </button>
// //               </form>

// //               <div className="text-center mt-4 sm:mt-6 space-y-2 sm:space-y-3">
// //                 <p className="text-gray-600 text-xs sm:text-sm">
// //                   Didn't receive the email?{" "}
// //                   <button
// //                     type="button"
// //                     onClick={handleResendCode}
// //                     disabled={loading}
// //                     className="text-indigo-600 hover:text-indigo-700 font-medium underline disabled:text-gray-400"
// //                   >
// //                     {loading ? "Sending..." : "Try sending again"}
// //                   </button>
// //                 </p>
                
// //                 <button
// //                   type="button"
// //                   onClick={handleBackToSignup}
// //                   className="text-gray-500 hover:text-gray-700 text-xs sm:text-sm flex items-center justify-center mx-auto transition-colors"
// //                 >
// //                   <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
// //                   Back to Signup
// //                 </button>
// //               </div>
// //             </>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// import React, { useState, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";
// import { ArrowLeft, Mail, Building2, Zap, Layers3, Users, Shield } from "lucide-react";

// export default function Signup() {
//   const { signup, confirm } = useContext(AuthContext);
//   const [currentStep, setCurrentStep] = useState("signup"); // "signup" or "confirm"
//   const [signupForm, setSignupForm] = useState({ 
//     email: "", 
//     password: "", 
//     confirm_password: "" 
//   });
//   const [confirmForm, setConfirmForm] = useState({ 
//     email: "", 
//     confirmation_code: "" 
//   });
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleSignup = async (e) => {
//     e.preventDefault();
    
//     // Validate password confirmation
//     if (signupForm.password !== signupForm.confirm_password) {
//       alert("Passwords do not match");
//       return;
//     }
    
//     setLoading(true);
//     try {
//       await signup(signupForm);
//       // Set the email for confirmation step
//       setConfirmForm({ ...confirmForm, email: signupForm.email });
//       // Switch to confirmation step
//       setCurrentStep("confirm");
//     } catch (err) {
//       alert(err?.response?.data?.message || "Signup failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleConfirm = async (e) => {
//     e.preventDefault();
//     setLoading(true);
    
//     try {
//       await confirm(confirmForm);
//       alert("Account confirmed successfully! You can now sign in.");
//       navigate("/login");
//     } catch (err) {
//       console.error("Confirmation error:", err);
      
//       // Show detailed error message
//       let errorMessage = "Confirmation failed";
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

//   const handleNavigateToLogin = () => {
//     navigate("/login");
//   };

//   const handleBackToSignup = () => {
//     setCurrentStep("signup");
//     setConfirmForm({ email: "", confirmation_code: "" });
//   };

//   const handleResendCode = async () => {
//     setLoading(true);
//     try {
//       await signup({ 
//         email: confirmForm.email, 
//         password: signupForm.password, 
//         confirm_password: signupForm.password 
//       });
//       alert("Verification code resent to your email");
//     } catch (err) {
//       alert("Failed to resend verification code");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50">
//       {/* Right Side - NeevIQ Branding & Features (Mobile First, Desktop Right) */}
//       <div className="order-1 lg:order-2 flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center items-start p-6 sm:p-8 lg:p-12 xl:p-20 text-white relative overflow-hidden">
//         {/* Background Pattern */}
//         <div className="absolute inset-0 opacity-10">
//           <div className="absolute top-20 right-20 w-32 h-32 border border-slate-600 rotate-45"></div>
//           <div className="absolute bottom-32 left-16 w-24 h-24 border border-slate-600 rotate-12"></div>
//           <div className="absolute top-1/3 left-1/4 w-16 h-16 border border-slate-600"></div>
//           <div className="absolute bottom-1/4 right-1/3 w-20 h-20 border border-slate-600 rotate-45"></div>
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
//           {currentStep === "signup" ? (
//             <>
//               <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
//                 Join NeevIQ
//               </h1>
//               <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-md mb-8">
//                 Transform your construction projects with AI-powered tools, BIM integration, and intelligent workflows.
//               </p>
              
//               {/* Feature Highlights */}
//               <div className="space-y-4 mb-8">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
//                     <Zap className="w-4 h-4 text-white" />
//                   </div>
//                   <span className="text-slate-300">AI-powered construction intelligence</span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
//                     <Layers3 className="w-4 h-4 text-white" />
//                   </div>
//                   <span className="text-slate-300">Advanced BIM & VDC solutions</span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
//                     <Users className="w-4 h-4 text-white" />
//                   </div>
//                   <span className="text-slate-300">Enhanced team collaboration</span>
//                 </div>
//               </div>
              
//               <div className="text-slate-400 text-sm">
//                 Trusted by construction professionals worldwide
//               </div>
//             </>
//           ) : (
//             <>
//               <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
//                 Almost Ready!
//               </h1>
//               <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-md mb-8">
//                 Just one step away from accessing your NeevIQ platform. Verify your email to activate your account.
//               </p>
              
//               {/* Security Badge */}
//               <div className="flex items-center space-x-3 opacity-70">
//                 <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
//                   <Shield className="w-4 h-4 text-white" />
//                 </div>
//                 <span className="text-slate-400 text-sm">Your data is secure with us</span>
//               </div>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Left Side - Form (Mobile First, Desktop Left) */}
//       <div className="order-2 lg:order-1 flex-1 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8">
//         <div className="bg-white p-6 sm:p-8 lg:p-12 rounded-3xl shadow-xl border border-slate-200 w-full max-w-md relative">
//           {/* Subtle gradient overlay */}
//           <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent rounded-3xl pointer-events-none"></div>
          
//           <div className="relative z-10">
//             {currentStep === "signup" ? (
//               // Signup Form
//               <>
//                 <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 text-center">
//                   Create Account
//                 </h2>
//                 <p className="text-slate-600 text-center mb-6 sm:mb-8">
//                   Start building with intelligence
//                 </p>

//                 <form onSubmit={handleSignup} className="space-y-5">
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Email Address
//                     </label>
//                     <input
//                       required
//                       value={signupForm.email}
//                       onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
//                       type="email"
//                       placeholder="Enter your work email"
//                       className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-all duration-200 text-sm sm:text-base hover:border-slate-300"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Password
//                     </label>
//                     <input
//                       required
//                       value={signupForm.password}
//                       onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
//                       type="password"
//                       placeholder="Create a strong password"
//                       minLength="6"
//                       className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-all duration-200 text-sm sm:text-base hover:border-slate-300"
//                     />
//                     <p className="text-xs text-slate-500 mt-1">Minimum 6 characters</p>
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Confirm Password
//                     </label>
//                     <input
//                       required
//                       value={signupForm.confirm_password}
//                       onChange={(e) => setSignupForm({ ...signupForm, confirm_password: e.target.value })}
//                       type="password"
//                       placeholder="Confirm your password"
//                       minLength="6"
//                       className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-all duration-200 text-sm sm:text-base hover:border-slate-300"
//                     />
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] mt-6 text-sm sm:text-base shadow-lg hover:shadow-xl"
//                   >
//                     {loading ? (
//                       <span className="flex items-center justify-center">
//                         <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
//                         Creating Account...
//                       </span>
//                     ) : (
//                       "Create Account"
//                     )}
//                   </button>

//                   <div className="text-center pt-4">
//                     <span className="text-slate-600 text-sm">Already have an account? </span>
//                     <button
//                       type="button"
//                       onClick={handleNavigateToLogin}
//                       className="text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors"
//                     >
//                       Sign In
//                     </button>
//                   </div>

//                   <p className="text-xs text-slate-500 text-center leading-relaxed mt-4">
//                     By creating an account, you agree to our{" "}
//                     <a href="#" className="text-blue-600 hover:text-blue-700 underline">Terms of Service</a>
//                     {" "}and{" "}
//                     <a href="#" className="text-blue-600 hover:text-blue-700 underline">Privacy Policy</a>
//                   </p>
//                 </form>
//               </>
//             ) : (
//               // Confirmation Form
//               <>
//                 <div className="text-center mb-6 sm:mb-8">
//                   <div className="mx-auto w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
//                     <Mail className="w-8 h-8 text-blue-600" />
//                   </div>
//                   <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
//                     Check Your Email
//                   </h2>
//                   <p className="text-slate-600 text-sm">
//                     We've sent a verification code to <br />
//                     <strong className="text-slate-900 break-all">{confirmForm.email}</strong>
//                   </p>
//                 </div>

//                 <form onSubmit={handleConfirm} className="space-y-5">
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Verification Code
//                     </label>
//                     <input
//                       required
//                       value={confirmForm.confirmation_code}
//                       onChange={(e) => setConfirmForm({ ...confirmForm, confirmation_code: e.target.value })}
//                       type="text"
//                       placeholder="Enter verification code"
//                       className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-all duration-200 text-center text-lg font-mono tracking-wider hover:border-slate-300"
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
//                         Verifying...
//                       </span>
//                     ) : (
//                       "Verify Email Address"
//                     )}
//                   </button>
//                 </form>

//                 <div className="text-center mt-6 space-y-3">
//                   <p className="text-slate-600 text-sm">
//                     Didn't receive the email?{" "}
//                     <button
//                       type="button"
//                       onClick={handleResendCode}
//                       disabled={loading}
//                       className="text-blue-600 hover:text-blue-700 font-semibold transition-colors disabled:text-slate-400"
//                     >
//                       {loading ? "Sending..." : "Resend Code"}
//                     </button>
//                   </p>
                  
//                   <button
//                     type="button"
//                     onClick={handleBackToSignup}
//                     className="text-slate-500 hover:text-slate-700 text-sm flex items-center justify-center mx-auto transition-colors"
//                   >
//                     <ArrowLeft className="w-4 h-4 mr-2" />
//                     Back to Signup
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// import React, { useState, useContext } from "react";
// // import { AuthContext } from "../context/AuthContext";
// import AuthProvider, { AuthContext } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";
// import { ArrowLeft, Mail, Building2, Zap, Layers3, Users, Shield, Eye, EyeOff, AlertCircle, CheckCircle } from "lucide-react";

// export default function Signup() {
//   const { signup, confirm, resendConfirmationCode } = useContext(AuthContext);
//   const [currentStep, setCurrentStep] = useState("signup"); // "signup" or "confirm"
//   const [signupForm, setSignupForm] = useState({ 
//     email: "", 
//     password: "", 
//     confirm_password: "" 
//   });
//   const [confirmForm, setConfirmForm] = useState({ 
//     email: "", 
//     confirmation_code: "" 
//   });
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [showPassword, setShowPassword] = useState(false);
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

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     clearErrors();
    
//     // Validate password confirmation
//     if (signupForm.password !== signupForm.confirm_password) {
//       setErrors({ confirm_password: "Passwords do not match." });
//       return;
//     }

//     // Validate password strength
//     const passwordValidation = validatePassword(signupForm.password);
//     if (!passwordValidation.isValid) {
//       setErrors({ password: "Password does not meet the requirements." });
//       return;
//     }
    
//     setLoading(true);
//     try {
//       await signup(signupForm);
//       // Set the email for confirmation step
//       setConfirmForm({ ...confirmForm, email: signupForm.email });
//       // Switch to confirmation step
//       setCurrentStep("confirm");
//     } catch (err) {
//       console.error("Signup error:", err);
      
//       // Handle specific error messages
//       if (err?.response?.status === 409) {
//         setErrors({ email: "An account with this email already exists. Please sign in instead." });
//       } else if (err?.response?.status === 400) {
//         if (err?.response?.data?.message?.includes("email")) {
//           setErrors({ email: "Please enter a valid email address." });
//         } else if (err?.response?.data?.message?.includes("password")) {
//           setErrors({ password: "Password does not meet the requirements." });
//         } else {
//           setErrors({ general: err.response.data.message });
//         }
//       } else if (err?.response?.data?.message) {
//         setErrors({ general: err.response.data.message });
//       } else {
//         setErrors({ general: "Account creation failed. Please try again." });
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleConfirm = async (e) => {
//     e.preventDefault();
//     clearErrors();
//     setLoading(true);
    
//     try {
//       await confirm(confirmForm);
//       setErrors({ success: "Account confirmed successfully! Redirecting to login..." });
      
//       // Redirect after 2 seconds to show success message
//       setTimeout(() => {
//         navigate("/login");
//       }, 2000);
//     } catch (err) {
//       console.error("Confirmation error:", err);
      
//       // Handle specific error messages
//       if (err?.response?.status === 400) {
//         if (err?.response?.data?.message?.includes("code")) {
//           setErrors({ confirmation_code: "Invalid verification code. Please check and try again." });
//         } else if (err?.response?.data?.message?.includes("expired")) {
//           setErrors({ confirmation_code: "Verification code has expired. Please request a new one." });
//         } else {
//           setErrors({ general: err.response.data.message });
//         }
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
//         setErrors({ general: "Email verification failed. Please try again." });
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleNavigateToLogin = () => {
//     navigate("/login");
//   };

//   const handleBackToSignup = () => {
//     clearErrors();
//     setCurrentStep("signup");
//     setConfirmForm({ email: "", confirmation_code: "" });
//   };

//   const handleResendCode = async () => {
//     clearErrors();
//     setLoading(true);
    
//     try {
//       // Use dedicated resend confirmation code API if available, otherwise fallback to signup
//       if (resendConfirmationCode) {
//         await resendConfirmationCode({ email: confirmForm.email });
//       } else {
//         await signup({ 
//           email: confirmForm.email, 
//           password: signupForm.password, 
//           confirm_password: signupForm.password 
//         });
//       }
//       setErrors({ success: "Verification code sent successfully!" });
//     } catch (err) {
//       console.error("Resend code error:", err);
      
//       if (err?.response?.status === 429) {
//         setErrors({ general: "Too many requests. Please wait a moment before requesting another code." });
//       } else if (err?.response?.data?.message) {
//         setErrors({ general: err.response.data.message });
//       } else {
//         setErrors({ general: "Failed to resend verification code. Please try again." });
//       }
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
//       {/* Right Side - NeevIQ Branding & Features (Mobile First, Desktop Right) */}
//       <div className="order-1 lg:order-2 flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col justify-center items-start p-6 sm:p-8 lg:p-12 xl:p-20 text-white relative overflow-hidden">
//         {/* Background Pattern */}
//         <div className="absolute inset-0 opacity-10">
//           <div className="absolute top-20 right-20 w-32 h-32 border border-slate-600 rotate-45"></div>
//           <div className="absolute bottom-32 left-16 w-24 h-24 border border-slate-600 rotate-12"></div>
//           <div className="absolute top-1/3 left-1/4 w-16 h-16 border border-slate-600"></div>
//           <div className="absolute bottom-1/4 right-1/3 w-20 h-20 border border-slate-600 rotate-45"></div>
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
//           {currentStep === "signup" ? (
//             <>
//               <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
//                 Join NeevIQ
//               </h1>
//               <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-md mb-8">
//                 Transform your construction projects with AI-powered tools, BIM integration, and intelligent workflows.
//               </p>
              
//               {/* Feature Highlights */}
//               <div className="space-y-4 mb-8">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
//                     <Zap className="w-4 h-4 text-white" />
//                   </div>
//                   <span className="text-slate-300">AI-powered construction intelligence</span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
//                     <Layers3 className="w-4 h-4 text-white" />
//                   </div>
//                   <span className="text-slate-300">Advanced BIM & VDC solutions</span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
//                     <Users className="w-4 h-4 text-white" />
//                   </div>
//                   <span className="text-slate-300">Enhanced team collaboration</span>
//                 </div>
//               </div>
              
//               <div className="text-slate-400 text-sm">
//                 Trusted by construction professionals worldwide
//               </div>
//             </>
//           ) : (
//             <>
//               <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
//                 Almost Ready!
//               </h1>
//               <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-md mb-8">
//                 Just one step away from accessing your NeevIQ platform. Verify your email to activate your account.
//               </p>
              
//               {/* Security Badge */}
//               <div className="flex items-center space-x-3 opacity-70">
//                 <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
//                   <Shield className="w-4 h-4 text-white" />
//                 </div>
//                 <span className="text-slate-400 text-sm">Your data is secure with us</span>
//               </div>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Left Side - Form (Mobile First, Desktop Left) */}
//       <div className="order-2 lg:order-1 flex-1 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8">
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

//             {currentStep === "signup" ? (
//               // Signup Form
//               <>
//                 <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 text-center">
//                   Create Account
//                 </h2>
//                 <p className="text-slate-600 text-center mb-6 sm:mb-8">
//                   Start building with intelligence
//                 </p>

//                 <form onSubmit={handleSignup} className="space-y-5">
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Email Address
//                     </label>
//                     <input
//                       required
//                       value={signupForm.email}
//                       onChange={(e) => {
//                         setSignupForm({ ...signupForm, email: e.target.value });
//                         if (errors.email) {
//                           setErrors({ ...errors, email: null });
//                         }
//                       }}
//                       type="email"
//                       placeholder="Enter your work email"
//                       className={`w-full px-4 py-3 border-2 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none transition-all duration-200 text-sm sm:text-base hover:border-slate-300 ${
//                         errors.email 
//                           ? 'border-red-300 focus:border-red-500' 
//                           : 'border-slate-200 focus:border-blue-500'
//                       }`}
//                     />
//                     <ErrorMessage error={errors.email} />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Password
//                     </label>
//                     <div className="relative">
//                       <input
//                         required
//                         value={signupForm.password}
//                         onChange={(e) => {
//                           setSignupForm({ ...signupForm, password: e.target.value });
//                           if (errors.password) {
//                             setErrors({ ...errors, password: null });
//                           }
//                         }}
//                         type={showPassword ? "text" : "password"}
//                         placeholder="Create a strong password"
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
//                     <PasswordRequirements password={signupForm.password} show={signupForm.password.length > 0} />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Confirm Password
//                     </label>
//                     <div className="relative">
//                       <input
//                         required
//                         value={signupForm.confirm_password}
//                         onChange={(e) => {
//                           setSignupForm({ ...signupForm, confirm_password: e.target.value });
//                           if (errors.confirm_password) {
//                             setErrors({ ...errors, confirm_password: null });
//                           }
//                         }}
//                         type={showConfirmPassword ? "text" : "password"}
//                         placeholder="Confirm your password"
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
                    
//                     {/* Password match indicator */}
//                     {signupForm.confirm_password.length > 0 && (
//                       <div className={`text-xs mt-1 ${
//                         signupForm.password === signupForm.confirm_password 
//                           ? 'text-green-600' 
//                           : 'text-red-600'
//                       }`}>
//                         {signupForm.password === signupForm.confirm_password 
//                           ? '✓ Passwords match' 
//                           : '✗ Passwords do not match'
//                         }
//                       </div>
//                     )}
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] mt-6 text-sm sm:text-base shadow-lg hover:shadow-xl"
//                   >
//                     {loading ? (
//                       <span className="flex items-center justify-center">
//                         <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
//                         Creating Account...
//                       </span>
//                     ) : (
//                       "Create Account"
//                     )}
//                   </button>

//                   <div className="text-center pt-4">
//                     <span className="text-slate-600 text-sm">Already have an account? </span>
//                     <button
//                       type="button"
//                       onClick={handleNavigateToLogin}
//                       className="text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors"
//                     >
//                       Sign In
//                     </button>
//                   </div>

//                   <p className="text-xs text-slate-500 text-center leading-relaxed mt-4">
//                     By creating an account, you agree to our{" "}
//                     <a href="#" className="text-blue-600 hover:text-blue-700 underline">Terms of Service</a>
//                     {" "}and{" "}
//                     <a href="#" className="text-blue-600 hover:text-blue-700 underline">Privacy Policy</a>
//                   </p>
//                 </form>
//               </>
//             ) : (
//               // Confirmation Form
//               <>
//                 <div className="text-center mb-6 sm:mb-8">
//                   <div className="mx-auto w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-4">
//                     <Mail className="w-8 h-8 text-blue-600" />
//                   </div>
//                   <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
//                     Check Your Email
//                   </h2>
//                   <p className="text-slate-600 text-sm">
//                     We've sent a verification code to <br />
//                     <strong className="text-slate-900 break-all">{confirmForm.email}</strong>
//                   </p>
//                 </div>

//                 <form onSubmit={handleConfirm} className="space-y-5">
//                   <div>
//                     <label className="block text-sm font-semibold text-slate-700 mb-2">
//                       Verification Code
//                     </label>
//                     <input
//                       required
//                       value={confirmForm.confirmation_code}
//                       onChange={(e) => {
//                         setConfirmForm({ ...confirmForm, confirmation_code: e.target.value });
//                         if (errors.confirmation_code) {
//                           setErrors({ ...errors, confirmation_code: null });
//                         }
//                       }}
//                       type="text"
//                       placeholder="Enter verification code"
//                       className={`w-full px-4 py-3 border-2 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none transition-all duration-200 text-center text-lg font-mono tracking-wider hover:border-slate-300 ${
//                         errors.confirmation_code 
//                           ? 'border-red-300 focus:border-red-500' 
//                           : 'border-slate-200 focus:border-blue-500'
//                       }`}
//                     />
//                     <ErrorMessage error={errors.confirmation_code} />
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-400 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] text-sm sm:text-base shadow-lg hover:shadow-xl"
//                   >
//                     {loading ? (
//                       <span className="flex items-center justify-center">
//                         <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
//                         Verifying...
//                       </span>
//                     ) : (
//                       "Verify Email Address"
//                     )}
//                   </button>
//                 </form>

//                 <div className="text-center mt-6 space-y-3">
//                   <p className="text-slate-600 text-sm">
//                     Didn't receive the email?{" "}
//                     <button
//                       type="button"
//                       onClick={handleResendCode}
//                       disabled={loading}
//                       className="text-blue-600 hover:text-blue-700 font-semibold transition-colors disabled:text-slate-400"
//                     >
//                       {loading ? "Sending..." : "Resend Code"}
//                     </button>
//                   </p>
                  
//                   <button
//                     type="button"
//                     onClick={handleBackToSignup}
//                     className="text-slate-500 hover:text-slate-700 text-sm flex items-center justify-center mx-auto transition-colors"
//                   >
//                     <ArrowLeft className="w-4 h-4 mr-2" />
//                     Back to Signup
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState, useContext } from "react";
import AuthProvider, { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Building2, Eye, EyeOff, AlertCircle, CheckCircle } from "lucide-react";

export default function Signup() {
  const { signup, confirm, resendConfirmationCode } = useContext(AuthContext);
  const [currentStep, setCurrentStep] = useState("signup");
  const [signupForm, setSignupForm] = useState({ 
    email: "", 
    password: "", 
    confirm_password: "" 
  });
  const [confirmForm, setConfirmForm] = useState({ 
    email: "", 
    confirmation_code: "" 
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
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

  const handleSignup = async (e) => {
    e.preventDefault();
    clearErrors();
    
    if (signupForm.password !== signupForm.confirm_password) {
      setErrors({ confirm_password: "Passwords do not match." });
      return;
    }

    const passwordValidation = validatePassword(signupForm.password);
    if (!passwordValidation.isValid) {
      setErrors({ password: "Password does not meet the requirements." });
      return;
    }
    
    setLoading(true);
    try {
      await signup(signupForm);
      setConfirmForm({ ...confirmForm, email: signupForm.email });
      setCurrentStep("confirm");
    } catch (err) {
      console.error("Signup error:", err);
      
      if (err?.response?.status === 409) {
        setErrors({ email: "An account with this email already exists. Please sign in instead." });
      } else if (err?.response?.status === 400) {
        if (err?.response?.data?.message?.includes("email")) {
          setErrors({ email: "Please enter a valid email address." });
        } else if (err?.response?.data?.message?.includes("password")) {
          setErrors({ password: "Password does not meet the requirements." });
        } else {
          setErrors({ general: err.response.data.message });
        }
      } else if (err?.response?.data?.message) {
        setErrors({ general: err.response.data.message });
      } else {
        setErrors({ general: "Account creation failed. Please try again." });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async (e) => {
    e.preventDefault();
    clearErrors();
    setLoading(true);
    
    try {
      await confirm(confirmForm);
      setErrors({ success: "Account confirmed successfully! Redirecting to login..." });
      
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      console.error("Confirmation error:", err);
      
      if (err?.response?.status === 400) {
        if (err?.response?.data?.message?.includes("code")) {
          setErrors({ confirmation_code: "Invalid verification code. Please check and try again." });
        } else if (err?.response?.data?.message?.includes("expired")) {
          setErrors({ confirmation_code: "Verification code has expired. Please request a new one." });
        } else {
          setErrors({ general: err.response.data.message });
        }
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
        setErrors({ general: "Email verification failed. Please try again." });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleNavigateToLogin = () => {
    navigate("/login");
  };

  const handleBackToSignup = () => {
    clearErrors();
    setCurrentStep("signup");
    setConfirmForm({ email: "", confirmation_code: "" });
  };

  const handleResendCode = async () => {
    clearErrors();
    setLoading(true);
    
    try {
      if (resendConfirmationCode) {
        await resendConfirmationCode({ email: confirmForm.email });
      } else {
        await signup({ 
          email: confirmForm.email, 
          password: signupForm.password, 
          confirm_password: signupForm.password 
        });
      }
      setErrors({ success: "Verification code sent successfully!" });
    } catch (err) {
      console.error("Resend code error:", err);
      
      if (err?.response?.status === 429) {
        setErrors({ general: "Too many requests. Please wait a moment before requesting another code." });
      } else if (err?.response?.data?.message) {
        setErrors({ general: err.response.data.message });
      } else {
        setErrors({ general: "Failed to resend verification code. Please try again." });
      }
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
      {/* Right Side - NeevIQ Branding (Mobile First, Desktop Right) */}
      <div className="order-1 lg:order-2 flex-1 bg-black flex flex-col justify-center items-start p-6 sm:p-8 lg:p-12 xl:p-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-32 h-32 border border-gray-600 rotate-45"></div>
          <div className="absolute bottom-32 left-16 w-24 h-24 border border-gray-600 rotate-12"></div>
          <div className="absolute top-1/3 left-1/4 w-16 h-16 border border-gray-600"></div>
          <div className="absolute bottom-1/4 right-1/3 w-20 h-20 border border-gray-600 rotate-45"></div>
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
          {currentStep === "signup" ? (
            <>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
                Join NeevIQ
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-md mb-8">
                A different kind of services company. AI‑first, tool‑driven, outcome‑obsessed for the built world.
              </p>
              
              <div className="text-gray-400 text-sm">
                Transform construction with intelligent solutions
              </div>
            </>
          ) : (
            <>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight">
                Almost Ready!
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-md mb-8">
                Just one step away from accessing your NeevIQ platform. Verify your email to activate your account.
              </p>
            </>
          )}
        </div>
      </div>

      {/* Left Side - Form (Mobile First, Desktop Left) */}
      <div className="order-2 lg:order-1 flex-1 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8 bg-white">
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

            {currentStep === "signup" ? (
              <>
                <h2 className="text-2xl sm:text-3xl font-bold text-black mb-2 text-center">
                  Create Account
                </h2>
                <p className="text-gray-600 text-center mb-6 sm:mb-8">
                  Start building with intelligence
                </p>

                <form onSubmit={handleSignup} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">
                      Email Address
                    </label>
                    <input
                      required
                      value={signupForm.email}
                      onChange={(e) => {
                        setSignupForm({ ...signupForm, email: e.target.value });
                        if (errors.email) {
                          setErrors({ ...errors, email: null });
                        }
                      }}
                      type="email"
                      placeholder="Enter your work email"
                      className={`w-full px-4 py-3 border-2 rounded-lg text-black placeholder-gray-400 focus:outline-none transition-all duration-200 text-sm sm:text-base ${
                        errors.email 
                          ? 'border-red-300 focus:border-red-500' 
                          : 'border-gray-200 focus:border-black hover:border-gray-400'
                      }`}
                    />
                    <ErrorMessage error={errors.email} />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        required
                        value={signupForm.password}
                        onChange={(e) => {
                          setSignupForm({ ...signupForm, password: e.target.value });
                          if (errors.password) {
                            setErrors({ ...errors, password: null });
                          }
                        }}
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a strong password"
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
                    <PasswordRequirements password={signupForm.password} show={signupForm.password.length > 0} />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        required
                        value={signupForm.confirm_password}
                        onChange={(e) => {
                          setSignupForm({ ...signupForm, confirm_password: e.target.value });
                          if (errors.confirm_password) {
                            setErrors({ ...errors, confirm_password: null });
                          }
                        }}
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm your password"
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
                    
                    {signupForm.confirm_password.length > 0 && (
                      <div className={`text-xs mt-1 ${
                        signupForm.password === signupForm.confirm_password 
                          ? 'text-green-600' 
                          : 'text-red-600'
                      }`}>
                        {signupForm.password === signupForm.confirm_password 
                          ? '✓ Passwords match' 
                          : '✗ Passwords do not match'
                        }
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-black hover:bg-gray-900 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-all duration-200 mt-6 text-sm sm:text-base"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Creating Account...
                      </span>
                    ) : (
                      "Create Account"
                    )}
                  </button>

                  <div className="text-center pt-4">
                    <span className="text-gray-600 text-sm">Already have an account? </span>
                    <button
                      type="button"
                      onClick={handleNavigateToLogin}
                      className="text-black hover:text-gray-700 font-semibold text-sm transition-colors underline"
                    >
                      Sign In
                    </button>
                  </div>

                  <p className="text-xs text-gray-500 text-center leading-relaxed mt-4">
                    By creating an account, you agree to our{" "}
                    <a href="#" className="text-black hover:text-gray-700 underline">Terms of Service</a>
                    {" "}and{" "}
                    <a href="#" className="text-black hover:text-gray-700 underline">Privacy Policy</a>
                  </p>
                </form>
              </>
            ) : (
              <>
                <div className="text-center mb-6 sm:mb-8">
                  <div className="mx-auto w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                    <Mail className="w-8 h-8 text-black" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-black mb-3">
                    Check Your Email
                  </h2>
                  <p className="text-gray-600 text-sm">
                    We've sent a verification code to <br />
                    <strong className="text-black break-all">{confirmForm.email}</strong>
                  </p>
                </div>

                <form onSubmit={handleConfirm} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">
                      Verification Code
                    </label>
                    <input
                      required
                      value={confirmForm.confirmation_code}
                      onChange={(e) => {
                        setConfirmForm({ ...confirmForm, confirmation_code: e.target.value });
                        if (errors.confirmation_code) {
                          setErrors({ ...errors, confirmation_code: null });
                        }
                      }}
                      type="text"
                      placeholder="Enter verification code"
                      className={`w-full px-4 py-3 border-2 rounded-lg text-black placeholder-gray-400 focus:outline-none transition-all duration-200 text-center text-lg font-mono tracking-wider ${
                        errors.confirmation_code 
                          ? 'border-red-300 focus:border-red-500' 
                          : 'border-gray-200 focus:border-black hover:border-gray-400'
                      }`}
                    />
                    <ErrorMessage error={errors.confirmation_code} />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-black hover:bg-gray-900 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-all duration-200 text-sm sm:text-base"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Verifying...
                      </span>
                    ) : (
                      "Verify Email Address"
                    )}
                  </button>
                </form>

                <div className="text-center mt-6 space-y-3">
                  <p className="text-gray-600 text-sm">
                    Didn't receive the email?{" "}
                    <button
                      type="button"
                      onClick={handleResendCode}
                      disabled={loading}
                      className="text-black hover:text-gray-700 font-semibold transition-colors disabled:text-gray-400 underline"
                    >
                      {loading ? "Sending..." : "Resend Code"}
                    </button>
                  </p>
                  
                  <button
                    type="button"
                    onClick={handleBackToSignup}
                    className="text-gray-500 hover:text-black text-sm flex items-center justify-center mx-auto transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Signup
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}