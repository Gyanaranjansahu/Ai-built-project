import { createContext, useCallback, useEffect, useRef, useState } from "react";
import { userMe, getInterviewReportById, getLatestInterviewReport, getAdmin } from "./api.control";

export const authContext = createContext();

export function Authprovider({ children }) {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [adminLoading, setAdminLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(true);

  const [report, setReport] = useState(null);
  const [activeReportId, setActiveReportId] = useState(null);
  const activeReportIdRef = useRef(null);
  const selectReportId = useCallback((id) => {
    activeReportIdRef.current = id || null;
    setActiveReportId(id || null);
  }, []);
  const [reports, setReports] = useState([]);
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState("");
  const [reportsLoading, setReportsLoading] = useState(false);
  const [reportsLoaded, setReportsLoaded] = useState(false);
  const [reportsError, setReportsError] = useState("");

  // ==========================
  // Refresh Logged-in User
  // ==========================
  const refreshUser = useCallback(async () => {
    setAuthLoading(true);

    try {
      const data = await userMe();

      if (data) {
        setUser(data);
        return data;
      } else {
        setUser(null);
        setReport(null);
        selectReportId(null);
        setReports([]);
        setReportsLoaded(false);
        setReportsError("");
        return null;
      }
    } catch (error) {
      // Do not show toast here
      console.error(
        "Auth Check:",
        error.response?.data?.message || error.message
      );

      setUser(null);
      return null;
    } finally {
      setAuthLoading(false);
    }
  }, [selectReportId]);

  // ==========================
  // Get Interview Report
  // ==========================
  const getReport = useCallback(async (id) => {
    setReportLoading(true);
    setReportError("");
    const requestedId = id || activeReportIdRef.current;
    if (id) selectReportId(id);
    try {
      const data = requestedId
        ? await getInterviewReportById(requestedId)
        : await getLatestInterviewReport();

      const interviewReport = data?.data;
      setReport(interviewReport);
      selectReportId(interviewReport?._id || null);
      return interviewReport;
    } catch (error) {
      if (error.response?.status === 404) {
        setReport(null);
        if (requestedId) selectReportId(null);
        return null;
      }
      setReport(null);
      setReportError(error.response?.data?.message || "Could not load this resume result.");
      throw error;
    } finally {
      setReportLoading(false);
    }
  }, [selectReportId]);


  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const refreshAdmin = useCallback(async () => {
    setAdminLoading(true);

    try {
      const data = await getAdmin();

      if (data) {
        setAdmin(data.adminData || null);
        return data.adminData || null;
      } else {
        setAdmin(null);
        return null;
      }
    } catch (error) {
      console.error(
        "Admin Auth Check:",
        error.response?.data?.message || error.message
      );

      setAdmin(null);
      return null;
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
        activeReportId,
        selectReportId,
        reportLoading,
        reportError,

        reports,
        setReports,
        reportsLoading,
        reportsLoaded,
        reportsError,
        setReportsLoaded,
        setReportsLoading,
        setReportsError,

        getReport,
        admin,
        setAdmin,
        adminLoading,
      }}
    >
      {children}
    </authContext.Provider>
  );
}
