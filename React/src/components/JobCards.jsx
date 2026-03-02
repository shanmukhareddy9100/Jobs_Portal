import { useEffect, useState } from "react";
import { JobCard } from "./JobCard";
import {Spinner} from "./Spinner";


export const JobCards = ({isHome=false}) =>{
    const [jobs,setJobs]= useState([]);
    const [loading,setLoading]= useState(true);

    useEffect(()=>{
        const fetchJobs = async() => {
            const apiURL = isHome ? `/api/jobs?_page=1&_per_page=3` : `/api/jobs?_page=1`;
            try{
                const resp = await fetch(apiURL);
                const temp = await resp.json();
                setJobs(temp.data);
            }catch (e){
                console.log('Error fetching data', e);
            }finally{
                setLoading(false);
            }
        }
        fetchJobs();
    },[]);
    

    return (
        <>
        {loading?
        <Spinner loading={loading} /> 
        : <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {jobs.map((job) => {
                return (<JobCard key={job.id} job={job}/> );
            })} 
        </div>

        }
        </>
    );
};