import { JobCards } from "./JobCards";

export const Jobs = ({isHome = false}) => {
    return (
        <>
        {/* <!-- Browse Jobs --> */}
      <section className="bg-blue-50 px-4 py-10">

        <div className="container-xl lg:container m-auto">
          <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
            { isHome ? "Recents Jobs": "Browse Jobs"}
          </h2>


            {/* <!-- Job Listings --> */}
          <JobCards isHome={isHome}/>
        </div>
      </section>


      </>
    );

};