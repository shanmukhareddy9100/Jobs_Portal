import { MainLayout } from './layouyts/MainLayout';
import {createBrowserRouter,createRoutesFromElements,RouterProvider,Route, Routes} from 'react-router-dom'
import { HomePage } from './pages/HomePage';
import { JobsPage } from './pages/JobsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { JobDetailPage ,jobsLoader} from './pages/JobDetailPage';
import { EditJobPage } from './pages/EditJobPage';
import { AddJobPage } from './pages/AddJobPage';



function App() {
  const deleteJob =async(id)=>{
    const resp = await fetch(`/api/jobs/${id}`,{ method:"DELETE",});
    return;
  };


  const addJob =async(newJob)=>{
    const resp = await fetch(`/api/jobs`,{ method:"POST", headers : {'Content-Type':'application/json',},body:JSON.stringify(newJob)});
    return;
  };


  const updateJob =async(job)=>{
    const resp = await fetch(`/api/jobs/${job.id}`,{ method:"PUT", headers : {'Content-Type':'application/json',},body:JSON.stringify(job)});
    return;
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<MainLayout />}>
        <Route index element = {<HomePage/>}/>
        <Route path='/jobs' element={<JobsPage />}/>
        <Route path='/jobs/:id' element={<JobDetailPage deleteJob = {deleteJob} />} loader = {jobsLoader}/>
        <Route path='/edit-job/:id' element={<EditJobPage updateJob = {updateJob} />} loader = {jobsLoader}/>
        <Route path='/add-job' element={<AddJobPage addJob = {addJob} />} />
        <Route path='*' element={<NotFoundPage />}/>
      </Route>
    )
  );
  return (
    
    <RouterProvider router={router}/>
    );
};

export default App;
