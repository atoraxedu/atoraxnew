import React, { lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import LegacyStyles from './LegacyStyles';
import './axiosConfig';

import Header from './Components/Header';
import Footer from './Components/Footer';
import ScrollToTop from './Components/ScrollToTop';
import SmoothScroll from './SmoothScroll';
import PageNotFound from './PageNotFound';

// Auth & Public Legacy Pages
import Login from './page/Login';
import LoginWithOtp from './page/LoginWithOtp';
import ForgotPassword from './page/ForgotPassword.jsx';
import RefundPolicy from './page/RefundPolicy';
import Collabration from './page/Collabration';
import Career from './page/Career';
import Advance from './page/Advance';
import FeeStructure from './page/FeeStructure';
import TalentHunt from './page/TalentHunt';
import EventRegister from './page/EventRegister';
import EventLogin from './page/EventLogin';
import MasterClass from './page/MasterClass';
import MasterClassDetails from './page/MasterClassDetails';
import DashboardAccessForm from './page/DashboardAccessForm';
import AdvanceDashboardAccess from './page/AdvanceDashboardAccess';
import FreeCareerAssessment from './page/FreeCareerAssessment';
import Attendance from './page/Attendance';
import AdvanceApplyPage from './page/AdvanceApplyPage';
import AdvanceForm from './page/AdvanceForm';
import EventDetails from './page/EventDetails';
import Verified from './Components/Verified';

// Admin
import AdminHeader from './Admin/AdminHeader';
import AddCourse from './Admin/AddCourse';
import AddAdvCourse from './Admin/AddAdvCourse';
import AddModule from './Admin/AddModule';
import AddAdvModule from './Admin/AddAdvModule';
import AdminProjectPage from './Admin/AdminProjectPage';
import AdvProjectPage from './Admin/AdvProjectPage';
import AdvExercisePage from './Admin/AdvExercisePage';
import PendingApplication from './Admin/PendingApplication';
import AcceptedApplication from './Admin/AcceptedApplication';
import CreateOperation from './Admin/CreateOperation';
import CreateAdvOperation from './Admin/CreateAdvOperation';
import CreateBDA from './Admin/CreateBDA';
import CreateAdvTeam from './Admin/CreateAdvTeam';
import BookedList from './Admin/BookedList';
import DefaultList from './Admin/DefaultList';
import FullPaidList from './Admin/FullPaidList';
import AdminLogIn from './Admin/AdminLogin';
import Createmanager from './Admin/CreateManager';
import MasterClasses from './Admin/MasterClasses';
import LoginAdmin from './Admin/LoginAdmin';
import RevenueSheet from './Admin/RevenueSheet';
import AdvRevenueSheet from './Admin/advadminrevenue';
import AllTeamDetail from './Admin/AllTeamDetail';
import AdvTeamDetail from './Admin/AdvTeamDetail';
import AddEvent from './Admin/AddEvent';
import EventRegistration from './Admin/EventRegistration';
import OnBoardingDetails from './Admin/OnBoardingDetails';
import AdvOnBoardingDetails from './Admin/AdvOnBoardingDetails';
import AdvBooked from './Admin/AdvBooked';
import AdvFullPaid from './Admin/AdvFullPaid';
import AdvDefault from './Admin/AdvDefault';
import HalfPayment from './Admin/HalfPayment';
import Target from './Admin/Target';
import AlumniData from './Admin/AlumniData';
import InactiveBda from './Admin/InactiveBda';
import CreateMarketingTeam from './Admin/CreateMarketingTeam';
import AdminAttendance from './Admin/AdminAttendance';
import AdvUserManagement from './Admin/AdvUserManagement';
import LiveSalesMonitor from './Admin/LiveSalesMonitor';
import AdvFormLeads from './Admin/AdvFormLeads';
import AdminCareerAssessment from './Admin/AdminCareerAssessment';
import AdminDashboard from './Admin/AdminDashboard';
import AdvanceQueries from './Admin/AdvanceQueries';
import MentorQueries from './Admin/MentorQueries';
import AdvLeadManagement from './Admin/AdvLeadManagement';
import AdminAnalytics from './Admin/AdminAnalytics';
import AdvAdminDashboard from './Admin/AdvAdminDashboard';
import AgentsManagement from './Admin/AgentsManagement';
import TeamsManagement from './Admin/TeamsManagement';
import LeadAssignments from './Admin/LeadAssignments';
import AgentActivity from './Admin/AgentActivity';
import AdminReports from './Admin/AdminReports';
import AdvCallLogs from './Admin/AdvCallLogs';
import BulkImport from './Admin/BulkImport';
import CreatePlacementCoordinator from './Admin/CreatePlacementCoordinator';
import CreateInterviewer from './Admin/CreateInterviewer';
import CreateInterview from './Admin/CreateInterview';
import CreateHR from './Admin/CreateHR';

// Operation Team
import OperationLogin from './Operation/OperationLogin';
import OperationHeader from './Operation/OperationHeader';
import OperationDashboard from './Operation/OperationDashboard';
import BookedPayment from './Operation/BookedPayment';
import FullPayment from './Operation/FullPayment';
import DefaultPayment from './Operation/DefaultPayment';
import OperationRevenueSheets from './Operation/OperationRevenueSheets';

// ADV Operation Team
import AdvOperationLogin from './AdvOperation/OperationLogin';
import AdvOperationAgainLogin from './AdvOperation/OperationAgainLogin';
import AdvOperationHeader from './AdvOperation/OperationHeader';
import AdvOperationDashboard from './AdvOperation/OperationDashboard';
import AdvBookedPayment from './AdvOperation/BookedPayment';
import AdvFullPayment from './AdvOperation/FullPayment';
import AdvDefaultPayment from './AdvOperation/DefaultPayment';
import AdvOperationRevenueSheets from './AdvOperation/OperationRevenueSheets';

// Advance Team (BDA)
import AdvTeamLogin from './AdvTeam/AdvTeamLogin';
import AdvTeamHeader from './AdvTeam/AdvTeamHeader';
import AdvTeamHome from './AdvTeam/AdvTeamHome';
import AdvTeamBooked from './AdvTeam/AdvTeamBooked';
import AdvTeamFullPaid from './AdvTeam/AdvTeamFullPaid';
import AdvTeamDefault from './AdvTeam/AdvTeamDefault';
import AdvAddUser from './AdvTeam/AdvAddUser';
import AdvTeamOnBoarding from './AdvTeam/AdvTeamOnBoarding';
import AdvTeamRevenue from './AdvTeam/AdvTeamRevenue';
import AdvTeamMyLeads from './AdvTeam/AdvTeamMyLeads';
import AdvLeadsBook from './AdvTeam/AdvLeadsBook';
import AdvTeamLeadManagement from './AdvTeam/AdvLeadManagement';
import AdvTeamRecord from './AdvTeam/AdvTeamRecord';
import AdvTeamTeamLogin from './AdvTeam/AdvTeamTeamLogin';
import AdvLeaderBoard from './AdvTeam/AdvLeaderBoard';

// User Student
import UserHeader from './User/UserHeader';
import Dashboard from './User/NewDashboard';
import EnrolledCourses from './User/NewEnrolledCourses';
import Learning from './User/NewLearning';
import Setting from './User/Setting';
import JobBoardPage from './User/JobBoardPage';
import MyJobPage from './User/MyJobPage';
import MockInterviewPage from './User/MockInterviewPage';
import ExercisePage from './User/ExercisePage';
import ResumeATSPage from './User/ResumeATSPage';
import LmsFooter from './User/LmsFooter';
import UserLayout from './User/UserLayout';

// Placement Coordinator
import PCHeader from './PlacementCoordinator.jsx/PCHeader';
import PClogin from './PlacementCoordinator.jsx/PClogin';
import PCDashboard from './PlacementCoordinator.jsx/PCDashboard';
import JobPost from './PlacementCoordinator.jsx/JobPost';

// Interviewer
import InterviewerLogin from './Interviewer/InterviewerLogin';
import InterviewerDashboard from './Interviewer/InterviewerDashboard';

// Event
import EventDashBoard from './Event/EventDashBoard';

// HR Portal
import HRLogin from './HR/HRLogin';
import HRHeader from './HR/HRHeader';
import HRAttendance from './HR/HRAttendance';

// Advanced Student Dashboard
import AdvanceDashboardLayout from './new_user/AdvanceDashboardLayout';
import ResumeBuilderPage from './new_user/pages/ResumeBuilderPage';
import ProfilePage from './new_user/pages/ProfilePage';

const OverviewPage = lazy(() => import('./new_user/pages/OverviewPage'));
const TrainingPage = lazy(() => import('./new_user/pages/TrainingPage'));
const PracticalPage = lazy(() => import('./new_user/pages/PracticalPage'));
const InternshipPage = lazy(() => import('./new_user/pages/InternshipPage'));
const PlacementPage = lazy(() => import('./new_user/pages/PlacementPage'));
const CertificatePage = lazy(() => import('./new_user/pages/CertificatePage'));
const PaymentsPage = lazy(() => import('./new_user/pages/PaymentsPage'));
const CalendarPage = lazy(() => import('./new_user/pages/CalendarPage'));
const AdvanceLearningPage = lazy(() => import('./new_user/AdvanceLearningPage'));

const getAuthToken = (key) => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(key);
};

export default function LegacyPortalApp() {
  const location = useLocation();
  const navigate = useNavigate();

  const isAuthenticated = () => !!getAuthToken('token');
  const isAuthenticatedOperation = () => !!getAuthToken('operationToken');
  const isAuthenticatedAdvOperation = () => !!getAuthToken('advOperationToken');
  const isAuthenticatedAdmin = () => !!getAuthToken('adminToken');
  const isAuthenticatedAdvTeam = () => !!getAuthToken('advTeamToken');
  const isAuthenticatedPC = () => !!getAuthToken('pctoken');
  const isAuthenticatedEventUser = () => !!getAuthToken('eventToken');
  const isAuthenticatedHR = () => !!getAuthToken('hrToken');

  useEffect(() => {
    const checkTokens = () => {
      const currentPath = window.location.pathname.toLowerCase();
      if (window.location.search.includes('impToken')) return;

      const tokenKeys = ['adminToken', 'bdaToken', 'advTeamToken', 'operationToken', 'advOperationToken', 'marketingToken', 'studentToken'];
      let expiredTokenKey = null;

      tokenKeys.forEach((key) => {
        const token = getAuthToken(key);
        if (token) {
          try {
            const parts = token.split('.');
            if (parts.length === 3) {
              const decoded = JSON.parse(atob(parts[1]));
              if (decoded.exp * 1000 < Date.now()) expiredTokenKey = key;
            }
          } catch {
            // ignore malformed
          }
        }
      });

      if (expiredTokenKey) {
        const isAdminSection = currentPath.includes('admin') || currentPath.includes('create');
        const isAdvTeamSection = currentPath.includes('advteam');
        const isOpSection = currentPath.includes('operation') && !currentPath.includes('adv');
        const isAdvOpSection = currentPath.includes('advoperation');

        let shouldRedirect = false;
        if (expiredTokenKey === 'adminToken' && isAdminSection) shouldRedirect = true;
        if (expiredTokenKey === 'advTeamToken' && isAdvTeamSection) shouldRedirect = true;
        if (expiredTokenKey === 'operationToken' && isOpSection) shouldRedirect = true;
        if (expiredTokenKey === 'advOperationToken' && isAdvOpSection) shouldRedirect = true;

        if (shouldRedirect) {
          localStorage.removeItem(expiredTokenKey);
          sessionStorage.removeItem(expiredTokenKey);
          if (isAdminSection) navigate('/AdminLogin');
          else if (isAdvTeamSection) navigate('/AdvTeamLogin');
          else if (isOpSection) navigate('/OperationLogin');
          else if (isAdvOpSection) navigate('/AdvOperationLogin');
        }
      }
    };

    checkTokens();
    const interval = setInterval(checkTokens, 20000);
    return () => clearInterval(interval);
  }, [location.pathname, navigate]);

  const pathLower = location.pathname.toLowerCase();
  const adminheaderPaths = ['/admindashboard', '/addcourse', '/addadvcourse', '/addmodule', '/addadvmodule', '/pendingapplication', '/acceptedapplication', '/bookedlist', '/halfpayment', '/defaultlist', '/fullpaidlist', '/createoperation', '/createadvoperation', '/createbda', '/createadvteam', '/createmanager', '/mentorqueries', '/advancequeries', '/revenuesheet', '/advrevenuesheet', '/createplacementcoordinator', '/onboardingdetails', '/advonboardingdetails', '/advbooked', '/advfullpaid', '/advdefault', '/allteamdetail', '/advteamdetail', '/masterclasses', '/addevent', '/eventregistration', '/target', '/alumnidata', '/inactivebda', '/createmarketingteam', '/createinterviewer', '/createhr', '/createinterview', '/adminprojectpage', '/advprojectpage', '/advexercisepage', '/advleadmanagement', '/adminanalytics', '/advadmindashboard', '/admin/agents', '/admin/teams', '/admin/leadassignments', '/admin/agentactivity', '/admin/reports', '/bulkimport', '/admin/attendance', '/advusermanagement', '/admin/livemonitor', '/admin/calllogs', '/advformleads', '/admin-career-assessment'];
  const operationheaderPaths = ['/operationdashboard', '/fullpayment', '/bookedpayment', '/defaultpayment', '/operationrevenuesheet'];
  const advoperationheaderPaths = ['/advoperationdashboard', '/advfullpayment', '/advbookedpayment', '/advdefaultpayment', '/advoperationrevenuesheet'];
  const advteamheaderPaths = ['/advteam/home', '/advteam/onboarding', '/advteam/revenue', '/advteam/booked', '/advteam/fullpaid', '/advteam/default', '/advteam/record', '/advteam/lead-management', '/advteam/team-login', '/advteam/adduser', '/advteam/my-leads', '/advteam/leads-book', '/advteam/leaderboard'];
  const hrheaderPaths = ['/hrdashboard'];
  const lmsFooterPaths = ['/jobboard'];
  const noFooterPaths = ['/operationdashboard', '/bookedpayment', '/fullpayment', '/defaultpayment', '/operationrevenuesheet', '/advoperationdashboard', '/advfullpayment', '/advbookedpayment', '/advdefaultpayment', '/advoperationrevenuesheet', '/advteam/home', '/advteam/onboarding', '/advteam/revenue', '/advteam/booked', '/advteam/fullpaid', '/advteam/default', '/advteam/record', '/advteam/lead-management', '/advteam/team-login', '/advteam/adduser', '/advteam/my-leads', '/advteam/leads-book', '/advteam/leaderboard'];
  const placementcoodinatorHeaderPaths = ['/pcdashboard', '/jobpost'];
  const userheaderPaths = ['/profile', '/resume-builder'];
  const headerPaths = ['/login', '/loginwithotp', '/forgotpassword', '/career', '/collabration', '/advancecourses', '/refundpolicy', '/feestructure', '/advance', '/advance-apply', '/operationlogin', '/advoperationlogin', '/teamlogin', '/adminlogin', '/managerlogin', '/loginadmin', '/pclogin', '/advteamlogin', '/dashboardaccessform', '/advancedashboardaccess', '/masterclass', '/verify', '/interviewer-login', '/interviewerlogin', '/hrlogin', '/advanceform', '/career-assessment'];

  return (
    <LegacyStyles>
      <div>
        <SmoothScroll />
        <ScrollToTop />
        {adminheaderPaths.includes(pathLower) && isAuthenticatedAdmin() ? (
          <AdminHeader />
        ) : operationheaderPaths.includes(pathLower) && isAuthenticatedOperation() ? (
          <OperationHeader />
        ) : advoperationheaderPaths.includes(pathLower) && isAuthenticatedAdvOperation() ? (
          <AdvOperationHeader />
        ) : advteamheaderPaths.includes(pathLower) && isAuthenticatedAdvTeam() ? (
          <AdvTeamHeader />
        ) : placementcoodinatorHeaderPaths.includes(pathLower) && isAuthenticatedPC() ? (
          <PCHeader />
        ) : hrheaderPaths.includes(pathLower) && isAuthenticatedHR() ? (
          <HRHeader />
        ) : userheaderPaths.includes(pathLower) ? (
          <UserHeader />
        ) : (headerPaths.includes(pathLower) || pathLower.startsWith('/masterclass/')) ? (
          <Header />
        ) : null}

        <Routes>
          <Route path="*" element={<PageNotFound />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/LoginWithOtp" element={<LoginWithOtp />} />
          <Route path="/forgotpassword" element={<ForgotPassword />} />
          <Route path="/RefundPolicy" element={<RefundPolicy />} />
          <Route path="/Career" element={<Career />} />
          <Route path="/Collabration" element={<Collabration />} />
          <Route path="/AdvanceCourses" element={<Advance />} />
          <Route path="/FeeStructure" element={<FeeStructure />} />
          <Route path="/events" element={<TalentHunt />} />
          <Route path="/EventRegister" element={<EventRegister />} />
          <Route path="/Advance" element={<Advance />} />
          <Route path="/advance-apply" element={<AdvanceApplyPage />} />
          <Route path="/advanceform" element={<AdvanceForm />} />
          <Route path="/DashboardAccessForm" element={<DashboardAccessForm />} />
          <Route path="/AdvanceDashboardAccess" element={<AdvanceDashboardAccess />} />
          <Route path="/MasterClass" element={<MasterClass />} />
          <Route path="/MasterClass/:id" element={<MasterClassDetails />} />
          <Route path="/career-assessment" element={<FreeCareerAssessment />} />
          <Route path="/Verify" element={<Verified />} />
          <Route path="/attendance" element={<Attendance />} />

          {/* Admin Panel */}
          <Route path="/AdminLogin" element={<AdminLogIn />} />
          <Route path="/LoginAdmin" element={<LoginAdmin />} />
          <Route path="/AdminDashboard" element={isAuthenticatedAdmin() ? <AdminDashboard /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AddCourse" element={isAuthenticatedAdmin() ? <AddCourse /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AddAdvCourse" element={isAuthenticatedAdmin() ? <AddAdvCourse /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AddModule" element={isAuthenticatedAdmin() ? <AddModule /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AddAdvModule" element={isAuthenticatedAdmin() ? <AddAdvModule /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AdminProjectPage" element={isAuthenticatedAdmin() ? <AdminProjectPage /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AdvProjectPage" element={isAuthenticatedAdmin() ? <AdvProjectPage /> : <Navigate to="/AdminLogin" />} />
          <Route path="/CreateOperation" element={isAuthenticatedAdmin() ? <CreateOperation /> : <Navigate to="/AdminLogin" />} />
          <Route path="/CreateAdvOperation" element={isAuthenticatedAdmin() ? <CreateAdvOperation /> : <Navigate to="/AdminLogin" />} />
          <Route path="/CreateBDA" element={isAuthenticatedAdmin() ? <CreateBDA /> : <Navigate to="/AdminLogin" />} />
          <Route path="/CreateAdvTeam" element={isAuthenticatedAdmin() ? <CreateAdvTeam /> : <Navigate to="/AdminLogin" />} />
          <Route path="/PendingApplication" element={isAuthenticatedAdmin() ? <PendingApplication /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AcceptedApplication" element={isAuthenticatedAdmin() ? <AcceptedApplication /> : <Navigate to="/AdminLogin" />} />
          <Route path="/BookedList" element={isAuthenticatedAdmin() ? <BookedList /> : <Navigate to="/AdminLogin" />} />
          <Route path="/HalfPayment" element={isAuthenticatedAdmin() ? <HalfPayment /> : <Navigate to="/AdminLogin" />} />
          <Route path="/DefaultList" element={isAuthenticatedAdmin() ? <DefaultList /> : <Navigate to="/AdminLogin" />} />
          <Route path="/FullPaidList" element={isAuthenticatedAdmin() ? <FullPaidList /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AdvanceQueries" element={isAuthenticatedAdmin() ? <AdvanceQueries /> : <Navigate to="/AdminLogin" />} />
          <Route path="/MentorQueries" element={isAuthenticatedAdmin() ? <MentorQueries /> : <Navigate to="/AdminLogin" />} />
          <Route path="/CreateManager" element={isAuthenticatedAdmin() ? <Createmanager /> : <Navigate to="/AdminLogin" />} />
          <Route path="/RevenueSheet" element={isAuthenticatedAdmin() ? <RevenueSheet /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AdvRevenueSheet" element={isAuthenticatedAdmin() ? <AdvRevenueSheet /> : <Navigate to="/AdminLogin" />} />
          <Route path="/OnBoardingDetails" element={isAuthenticatedAdmin() ? <OnBoardingDetails /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AdvOnBoardingDetails" element={isAuthenticatedAdmin() ? <AdvOnBoardingDetails /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AdvBooked" element={isAuthenticatedAdmin() ? <AdvBooked /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AdvFullPaid" element={isAuthenticatedAdmin() ? <AdvFullPaid /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AdvDefault" element={isAuthenticatedAdmin() ? <AdvDefault /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AllTeamDetail" element={isAuthenticatedAdmin() ? <AllTeamDetail /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AdvTeamDetail" element={isAuthenticatedAdmin() ? <AdvTeamDetail /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AdvUserManagement" element={isAuthenticatedAdmin() ? <AdvUserManagement /> : <Navigate to="/AdminLogin" />} />
          <Route path="/CreatePlacementCoordinator" element={isAuthenticatedAdmin() ? <CreatePlacementCoordinator /> : <Navigate to="/AdminLogin" />} />
          <Route path="/MasterClasses" element={isAuthenticatedAdmin() ? <MasterClasses /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AddEvent" element={isAuthenticatedAdmin() ? <AddEvent /> : <Navigate to="/AdminLogin" />} />
          <Route path="/EventRegistration" element={isAuthenticatedAdmin() ? <EventRegistration /> : <Navigate to="/AdminLogin" />} />
          <Route path="/Target" element={isAuthenticatedAdmin() ? <Target /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AlumniData" element={isAuthenticatedAdmin() ? <AlumniData /> : <Navigate to="/AdminLogin" />} />
          <Route path="/admin-career-assessment" element={isAuthenticatedAdmin() ? <AdminCareerAssessment /> : <Navigate to="/AdminLogin" />} />
          <Route path="/InactiveBda" element={isAuthenticatedAdmin() ? <InactiveBda /> : <Navigate to="/AdminLogin" />} />
          <Route path="/CreateMarketingTeam" element={isAuthenticatedAdmin() ? <CreateMarketingTeam /> : <Navigate to="/AdminLogin" />} />
          <Route path="/CreateInterviewer" element={isAuthenticatedAdmin() ? <CreateInterviewer /> : <Navigate to="/AdminLogin" />} />
          <Route path="/CreateInterview" element={isAuthenticatedAdmin() ? <CreateInterview /> : <Navigate to="/AdminLogin" />} />
          <Route path="/CreateHR" element={isAuthenticatedAdmin() ? <CreateHR /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AdvExercisePage" element={isAuthenticatedAdmin() ? <AdvExercisePage /> : <Navigate to="/AdminLogin" />} />
          <Route path="/advleadmanagement" element={isAuthenticatedAdmin() ? <AdvLeadManagement /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AdminAnalytics" element={isAuthenticatedAdmin() ? <AdminAnalytics /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AdvAdminDashboard" element={isAuthenticatedAdmin() ? <AdvAdminDashboard /> : <Navigate to="/AdminLogin" />} />
          <Route path="/Admin/Agents" element={isAuthenticatedAdmin() ? <AgentsManagement /> : <Navigate to="/AdminLogin" />} />
          <Route path="/Admin/Teams" element={isAuthenticatedAdmin() ? <TeamsManagement /> : <Navigate to="/AdminLogin" />} />
          <Route path="/Admin/LeadAssignments" element={isAuthenticatedAdmin() ? <LeadAssignments /> : <Navigate to="/AdminLogin" />} />
          <Route path="/Admin/AgentActivity/:agentId" element={isAuthenticatedAdmin() ? <AgentActivity /> : <Navigate to="/AdminLogin" />} />
          <Route path="/Admin/Reports" element={isAuthenticatedAdmin() ? <AdminReports /> : <Navigate to="/AdminLogin" />} />
          <Route path="/Admin/CallLogs" element={isAuthenticatedAdmin() ? <AdvCallLogs /> : <Navigate to="/AdminLogin" />} />
          <Route path="/AdvFormLeads" element={isAuthenticatedAdmin() ? <AdvFormLeads /> : <Navigate to="/AdminLogin" />} />
          <Route path="/BulkImport" element={isAuthenticatedAdmin() ? <BulkImport /> : <Navigate to="/AdminLogin" />} />
          <Route path="/Admin/Attendance" element={isAuthenticatedAdmin() ? <AdminAttendance /> : <Navigate to="/AdminLogin" />} />
          <Route path="/Admin/LiveMonitor" element={isAuthenticatedAdmin() ? <LiveSalesMonitor /> : <Navigate to="/AdminLogin" />} />

          {/* HR Portal */}
          <Route path="/hrlogin" element={<HRLogin />} />
          <Route path="/hrdashboard" element={isAuthenticatedHR() ? <HRAttendance /> : <Navigate to="/hrlogin" />} />

          {/* Operation Panel */}
          <Route path="/OperationDashboard" element={<OperationDashboard />} />
          <Route path="/BookedPayment" element={isAuthenticatedOperation() ? <BookedPayment /> : <Navigate to="/OperationLogin" />} />
          <Route path="/FullPayment" element={isAuthenticatedOperation() ? <FullPayment /> : <Navigate to="/OperationLogin" />} />
          <Route path="/DefaultPayment" element={isAuthenticatedOperation() ? <DefaultPayment /> : <Navigate to="/OperationLogin" />} />
          <Route path="/OperationRevenueSheet" element={isAuthenticatedOperation() ? <OperationRevenueSheets /> : <Navigate to="/OperationLogin" />} />
          <Route path="/OperationLogin" element={<OperationLogin />} />

          {/* ADV Operation Panel */}
          <Route path="/AdvOperationLogin" element={<AdvOperationLogin />} />
          <Route path="/AdvOperationAgainLogin" element={<AdvOperationAgainLogin />} />
          <Route path="/AdvOperationDashboard" element={isAuthenticatedAdvOperation() ? <AdvOperationDashboard /> : <Navigate to="/AdvOperationLogin" />} />
          <Route path="/AdvBookedPayment" element={isAuthenticatedAdvOperation() ? <AdvBookedPayment /> : <Navigate to="/AdvOperationLogin" />} />
          <Route path="/AdvFullPayment" element={isAuthenticatedAdvOperation() ? <AdvFullPayment /> : <Navigate to="/AdvOperationLogin" />} />
          <Route path="/AdvDefaultPayment" element={isAuthenticatedAdvOperation() ? <AdvDefaultPayment /> : <Navigate to="/AdvOperationLogin" />} />
          <Route path="/AdvOperationRevenueSheet" element={isAuthenticatedAdvOperation() ? <AdvOperationRevenueSheets /> : <Navigate to="/AdvOperationLogin" />} />

          {/* Advance Team (BDA) Panel */}
          <Route path="/AdvTeamLogin" element={<AdvTeamLogin />} />
          <Route path="/advteam/home" element={isAuthenticatedAdvTeam() ? <AdvTeamHome /> : <Navigate to="/AdvTeamLogin" />} />
          <Route path="/advteam/onboarding" element={isAuthenticatedAdvTeam() ? <AdvTeamOnBoarding /> : <Navigate to="/AdvTeamLogin" />} />
          <Route path="/advteam/revenue" element={isAuthenticatedAdvTeam() ? <AdvTeamRevenue /> : <Navigate to="/AdvTeamLogin" />} />
          <Route path="/advteam/booked" element={isAuthenticatedAdvTeam() ? <AdvTeamBooked /> : <Navigate to="/AdvTeamLogin" />} />
          <Route path="/advteam/fullpaid" element={isAuthenticatedAdvTeam() ? <AdvTeamFullPaid /> : <Navigate to="/AdvTeamLogin" />} />
          <Route path="/advteam/default" element={isAuthenticatedAdvTeam() ? <AdvTeamDefault /> : <Navigate to="/AdvTeamLogin" />} />
          <Route path="/advteam/adduser" element={isAuthenticatedAdvTeam() ? <AdvAddUser /> : <Navigate to="/AdvTeamLogin" />} />
          <Route path="/advteam/my-leads" element={isAuthenticatedAdvTeam() ? <AdvTeamMyLeads /> : <Navigate to="/AdvTeamLogin" />} />
          <Route path="/advteam/leads-book" element={isAuthenticatedAdvTeam() ? <AdvLeadsBook /> : <Navigate to="/AdvTeamLogin" />} />
          <Route path="/advteam/lead-management" element={isAuthenticatedAdvTeam() ? <AdvTeamLeadManagement /> : <Navigate to="/AdvTeamLogin" />} />
          <Route path="/advteam/record" element={isAuthenticatedAdvTeam() ? <AdvTeamRecord /> : <Navigate to="/AdvTeamLogin" />} />
          <Route path="/advteam/team-login" element={isAuthenticatedAdvTeam() ? <AdvTeamTeamLogin /> : <Navigate to="/AdvTeamLogin" />} />
          <Route path="/advteam/leaderboard" element={isAuthenticatedAdvTeam() ? <AdvLeaderBoard /> : <Navigate to="/AdvTeamLogin" />} />

          {/* User Panel */}
          <Route element={<UserLayout />}>
            <Route path="/Dashboard" element={isAuthenticated() ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/EnrolledCourses" element={isAuthenticated() ? <EnrolledCourses /> : <Navigate to="/login" />} />
            <Route path="/Setting" element={isAuthenticated() ? <Setting /> : <Navigate to="/login" />} />
            <Route path="/Learning" element={isAuthenticated() ? <Learning /> : <Navigate to="/login" />} />
            <Route path="/JobBoard" element={isAuthenticated() ? <JobBoardPage /> : <Navigate to="/login" />} />
            <Route path="/MyJob" element={isAuthenticated() ? <MyJobPage /> : <Navigate to="/login" />} />
            <Route path="/MockInterview" element={isAuthenticated() ? <MockInterviewPage /> : <Navigate to="/login" />} />
            <Route path="/ResumeATS" element={isAuthenticated() ? <ResumeATSPage /> : <Navigate to="/login" />} />
            <Route path="/Exercise" element={isAuthenticated() ? <ExercisePage /> : <Navigate to="/login" />} />
            <Route path="/resume-builder" element={<ResumeBuilderPage />} />
          </Route>

          {/* Placement Coordinator */}
          <Route path="/PClogin" element={<PClogin />} />
          <Route path="/PCDashboard" element={isAuthenticatedPC() ? <PCDashboard /> : <Navigate to="/PClogin" />} />
          <Route path="/JobPost" element={isAuthenticatedPC() ? <JobPost /> : <Navigate to="/PClogin" />} />

          {/* Interviewer */}
          <Route path="/interviewer-login" element={<InterviewerLogin />} />
          <Route path="/InterviewerDashboard" element={<InterviewerDashboard />} />

          {/* Event & Advanced Student Dashboard */}
          <Route path="/EventLogin" element={<EventLogin />} />
          <Route path="/EventDashboard" element={isAuthenticatedEventUser() ? <EventDashBoard /> : <Navigate to="/events" />} />
          <Route path="/register/:slug" element={<EventDetails />} />
          <Route path="/advancedashboard" element={<AdvanceDashboardLayout />}>
            <Route index element={<OverviewPage />} />
            <Route path="setting" element={<Setting />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="training" element={<TrainingPage />} />
            <Route path="practical" element={<PracticalPage />} />
            <Route path="internship" element={<InternshipPage />} />
            <Route path="placement" element={<PlacementPage />} />
            <Route path="certificates" element={<CertificatePage />} />
            <Route path="payments" element={<PaymentsPage />} />
            <Route path="calendar" element={<CalendarPage />} />
            <Route path="jobs" element={<JobBoardPage />} />
            <Route path="my-job" element={<MyJobPage />} />
            <Route path="mock-interview" element={<MockInterviewPage />} />
            <Route path="resume-ats" element={<ResumeATSPage />} />
            <Route path="exercise" element={<ExercisePage />} />
            <Route path="resume-builder" element={<ResumeBuilderPage />} />
          </Route>
          <Route path="/advancedashboard/learning" element={<AdvanceLearningPage />} />
        </Routes>

        {pathLower !== '/attendance' &&
         pathLower !== '/hrlogin' &&
         pathLower !== '/eventdashboard' &&
         pathLower !== '/dashboard' &&
         !pathLower.startsWith('/advancedashboard') &&
         !noFooterPaths.includes(pathLower) &&
         !adminheaderPaths.includes(pathLower) &&
         !advteamheaderPaths.includes(pathLower) &&
         !hrheaderPaths.includes(pathLower) && (
          <>{lmsFooterPaths.includes(pathLower) ? <LmsFooter /> : <Footer />}</>
        )}
      </div>
    </LegacyStyles>
  );
}
