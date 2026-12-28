import { createContext, useCallback, useEffect, useState } from "react";
import { userMe, getInterviewReportById, getLatestInterviewReport, getAdmin } from "./api.control";

export const authContext = createContext();

export function Authprovider({ children }) {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [adminLoading, setAdminLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  const [report, setReport] = useState(null);
  const [reports, setReports] = useState([]);

  // ==========================
  // Refresh Logged-in User
  // ==========================
  const refreshUser = useCallback(async () => {
    setAuthLoading(true);

    try {
      const data = await userMe();

      if (data) {
        setUser(data);
      } else {
        setUser(null);
      }
    } catch (error) {
      // Do not show toast here
      console.error(
        "Auth Check:",
        error.response?.data?.message || error.message
      );

      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  // ==========================
  // Get Interview Report
  // ==========================
  const getReport = useCallback(async (id) => {
    try {
      const data = id
        ? await getInterviewReportById(id)
        : await getLatestInterviewReport();

      const interviewReport = data?.data;
      setReport(interviewReport);
      return interviewReport;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }, []);


  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const refreshAdmin = useCallback(async () => {
    setAdminLoading(true);

    try {
      const data = await getAdmin();

      if (data) {
        setAdmin(data);
      } else {
        setAdmin(null);
      }
    } catch (error) {
      console.error(
        "Admin Auth Check:",
        error.response?.data?.message || error.message
      );

      setAdmin(null);
    } finally {
      setAdminLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAdmin();
  }, [refreshAdmin]);

  return (
    <authContext.Provider
      value={{
        user,
        setUser,
        authLoading,
        refreshUser,

        report,
        setReport,

        reports,
        setReports,

        getReport,
        admin,
        adminLoading,
      }}
    >
      {children}
    </authContext.Provider>
  );
}
