import { useCallback, useContext, useState } from "react";
import { generateInterview, getAllinterviewReport, getInterviewReportById, login, logout, signup,updateProfile,deleteProfile } from "./api.control";
import { authContext } from "./authcontect";


export default function useAuth() {
  const {
    user,
    setUser,
    refreshUser,
    setReport,
    selectReportId,
    setReports,
    setReportsLoaded,
    setReportsLoading,
    setReportsError,
  } = useContext(authContext);

  const [loading, setLoading] = useState(false);
  const handleLogin = async (data) => {
    try {
      setLoading(true);

      await login(data);

      // Fetch logged-in user from backend
      await refreshUser();

      return true;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (data) => {
    try {
      setLoading(true);

      await signup(data);

      return true;
    } catch {
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setReport(null);
      selectReportId(null);
      setReports([]);
      setReportsLoaded(false);
      return true;
    } catch {
      return false;
    }
  };


  // send file data

  const generate=async({jobDescription,selfDescription,resume})=>{
  setLoading(true);
  try {
    const response = await generateInterview({ jobDescription, selfDescription, resume });
    const interviewReport = response?.data;
    if (!interviewReport?._id) {
      throw new Error("The server did not return the generated interview report.");
    }
    setReport(interviewReport);
    selectReportId(interviewReport._id);
    setReports((previous) => [interviewReport, ...previous.filter((item) => item._id !== interviewReport._id)]);
    return interviewReport;
  } finally {
    setLoading(false);
  }
  }



// get report by id


const getReportById=async(interviewId)=>{
  setLoading(true);
  try {
    const response=await getInterviewReportById(interviewId)
    const interviewReport = response?.data;
    setReport(interviewReport);
    selectReportId(interviewReport?._id || null);
    return response
  } catch (error) {
    console.error("Failed to fetch interview report:", error);
    throw error;
  }
  finally{
    setLoading(false)
  }
}


// get all report 

const getReports=useCallback(async()=>{
  setReportsLoading(true)
  setReportsError("")
  try {
    const response=await getAllinterviewReport()
    const interviewReports = response?.data || [];
    setReports(interviewReports)
    return interviewReports;
  } catch (error) {
    console.error("Failed to fetch previous resume reports:", error);
    setReportsError(error.response?.data?.message || "Could not load your saved resume results.");
    throw error;
  }
  finally{
    setReportsLoaded(true)
    setReportsLoading(false)
  }
}, [setReports, setReportsError, setReportsLoaded, setReportsLoading]);

const updateUserProfile = async (data) => {
  setLoading(true);
  try {
    const response = await updateProfile(data);

    setUser((prev) => ({
      ...prev,
      data: { ...prev?.data, ...response.user },
    }));

    return response;
  } catch (error) {
    console.error("Failed to update profile:", error);
    throw error;
  } finally {
    setLoading(false);
  }
};

const deleteUserProfile=async()=>{
  setLoading(true)
  try {
    await deleteProfile()
    setUser(null)
  }
  catch (error) {
    console.log(error);
    
  }
  finally{
    setLoading(false)
  }
}


  return {
    user,
    loading,
    handleLogin,
    handleSignup,
    handleLogout,
    generate,
    getReportById,
    getReports,
    updateUserProfile,
    deleteUserProfile
  };
}
