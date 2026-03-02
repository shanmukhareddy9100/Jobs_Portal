
import { Intro } from "../components/Intro"
import { Classification } from "../components/Classification"
import { Jobs } from "../components/Jobs"
import { Footer } from "../components/Footer"

export const HomePage = () =>{
    return (
        <>
         <Intro />


      <Classification />


      <Jobs isHome={true}/>

      <Footer /> </>
    );
};
