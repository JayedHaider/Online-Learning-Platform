import logo from './logo.svg';
import './App.css';
import Test from './component/loginpage.js'
import Dash from './component/Dash.js'
import CourseElement from './component/course.js'
import TutorElement from './component/Tutor.js';
import Sign from './component/sign_up.js';
import Congo from './component/congratulation.js';
import UserElement from './component/username.js';
import PasswordElement from './component/password.js';
import CurrentTutorElement from './component/current_tutor.js';
import UPdateElement from './component/update.js';
import ExamElement from './component/exam.js';
import DueElement from './component/due.js';
import CurrentTutorDetailsElement from './component/tutor_details.js';
import LectureElement from './component/lecture.js';
import HomeElement from './component/home.js';
import DueDetailsElement from './component/due_details.js';
import ResultElement from './component/result.js';
import Instructorlogin from './component/instructor_login.js';
import InstructorDash from './component/instructor_dash.js';
import AddCourseElement from './component/add_course.js';
import AddTutorElement from './component/add_tutor.js';
import InstructorRequestElement from './component/instructor_request.js';
import InstructorCurrentCourseElement from './component/instructor_currentcourse.js';
import InstructorQuestionElement from './component/instructor_question.js';
import Authoritylogin from './component/authority_login.js';
import AuthorityDash from './component/authority_dash.js';
import AuthorityRequestElement from './component/authority_request.js';
import CreateCourseElement from './component/create_course.js';
import AuthorityCourseElement from './component/authority_course.js';
import AuthorityStudentElement from './component/authority_student.js';
import AuthoritySearchStudentElement from './component/authority_search_student.js';
import AuthoritySearchCourseElement from './component/authority_search_course.js';
import InstructorCurrentStudentElement from './component/instructor_current_student.js';
import InstructorCurrentStudentDetailsElement from './component/instructor_currentstudentdetails.js';
import InstructorLectureElement from './component/instructor_lecture.js';
import Guardianlogin from './component/guardian_login.js';
import GuardianDash from './component/guardian_dash.js';
import GuardianResultElement from './component/guardian_result.js';
import GuardianConcern from './component/guardian_concern.js';
import AuthorityForumElement from './component/authority_forum.js';
import GuardianReplyElement from './component/guardian_reply.js';
import AuthorityUpdateSalaryElement from './component/authority_update_salary.js';
import AuthorityUpdateResultElement from './component/authority_update_result.js';
import AuthorityStatisticsElement from './component/authority_statistics.js';
import AuthorityDueDetailsElement from './component/authority_due_details.js';
import AuthorityInstrutorElement from './component/authority_instructor.js';
import AuthoritySearchInstructorElement from './component/authority_search_instructor.js';
import AuthorityRemoveStudent from './component/authority_remove_student.js';
import AuthorityRemoveInstructor from './component/authority_remove_instructor.js';
import AuthorityRemoveCourse from './component/authority_remove_course.js';
import AuthorityDeletedStudentElement from './component/authority_deleted_student.js';
//import { Router } from 'react-router-dom';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';

function App() {
  return (
     <Router>
      <Routes>
      <Route path = "/login" element = {<Test/>} />
      <Route path = "/dashboard" element = {<Dash/>} />
      <Route path = "/course" element = {<CourseElement/>} />
      <Route path = "/tutor" element = {<TutorElement/>} />
      <Route path = "/sign" element = {<Sign/>} />
      <Route path = "/congratulate" element = {<Congo/>} />
      <Route path = "/userchange" element = {<UserElement/>} />
      <Route path = "/passwordchange" element = {<PasswordElement/>} />
      <Route path = "/currenttutor" element = {<CurrentTutorElement/>} />
      <Route path = "/Update" element = {<UPdateElement/>} />
      <Route path = "/exam" element = {<ExamElement/>} />
      <Route path = "/due" element = {<DueElement/>} />
      <Route path = "/tutordetails" element = {<CurrentTutorDetailsElement/>} />
      <Route path = "/lecture" element = {<LectureElement/>} />
      <Route path = "/" element = {<HomeElement/>} />
      <Route path = "/duedetails" element = {<DueDetailsElement/>} />
      <Route path = "/result" element = {<ResultElement/>} />
      <Route path = "/Instructorlogin" element = {<Instructorlogin/>} />
      <Route path = "/Instructordash" element = {<InstructorDash/>} />
      <Route path = "/addcourse" element = {<AddCourseElement/>} />
      <Route path = "/addtutor" element = {<AddTutorElement/>} />
      <Route path = "/instructorrequest" element = {<InstructorRequestElement/>} />
      <Route path = "/instructorcurrentcourse" element = {<InstructorCurrentCourseElement/>} />
      <Route path = "/instrucorquestion" element = {<InstructorQuestionElement/>} />
      <Route path = "/Authoritylogin" element = {<Authoritylogin/>} />
      <Route path = "/authoritydash" element = {<AuthorityDash/>} />
      <Route path = "/authorityrrequest" element = {<AuthorityRequestElement/>} />
      <Route path = "/createcourse" element = {<CreateCourseElement/>} />
      <Route path = "/authoritycourse" element = {<AuthorityCourseElement/>} />
      <Route path = "/authoritystudent" element = {<AuthorityStudentElement/>} />
      <Route path = "/searchstudent" element = {<AuthoritySearchStudentElement/>} />
      <Route path = "/searchcourse" element = {<AuthoritySearchCourseElement/>} />
      <Route path = "/instructorcurrentstudent" element = {<InstructorCurrentStudentElement/>} />
      <Route path = "/instructorcurrentstudentdetails" element = {<InstructorCurrentStudentDetailsElement/>} />
      <Route path = "/instructorlecture" element = {<InstructorLectureElement/>} />
      <Route path = "/Guardianlogin" element = {<Guardianlogin/>} />
      <Route path = "/guardiandash" element = {<GuardianDash/>} />
      <Route path = "/guardianresult" element = {<GuardianResultElement/>} />
      <Route path = "/guardianconcern" element = {<GuardianConcern/>} />
      <Route path = "/authorityforum" element = {<AuthorityForumElement/>} />
      <Route path = "/guardianreply" element = {<GuardianReplyElement/>} />
      <Route path = "/authorityupdatesalary" element = {<AuthorityUpdateSalaryElement/>} />
      <Route path = "/authorityupdateresult" element = {<AuthorityUpdateResultElement/>} />
      <Route path = "/authoritystatistics" element = {<AuthorityStatisticsElement/>} />
      <Route path = "/authorityduedetails" element = {<AuthorityDueDetailsElement/>} />
      <Route path = "/authorityinstructor" element = {<AuthorityInstrutorElement/>} />
      <Route path = "/searchinstructor" element = {<AuthoritySearchInstructorElement/>} />
      <Route path = "/authorityremovestudent" element = {<AuthorityRemoveStudent/>} />
      <Route path = "/authorityremoveinstructor" element = {<AuthorityRemoveInstructor/>} />
      <Route path = "/authorityremovecourse" element = {<AuthorityRemoveCourse/>} />
      <Route path = "/authoritydeletedstudent" element = {<AuthorityDeletedStudentElement/>} />
      </Routes>
    </Router>
  
      /*<Test/>*/
  );
}

export default App;

{/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
