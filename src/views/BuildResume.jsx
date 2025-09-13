import React, { useEffect, useState ,useRef} from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import html2pdf from "html2pdf.js";









const BuildResume = () => {


   

  const[Name,SetName]=useState("Name")
  const[Email,SetEmail]=useState("ex. you@example.com")
  const[Phone,SetPhone]=useState("+91 1111 2222 3333")
  const[Location,SetLocation]=useState("pune,India")

  const[Skills,SetSkills]=useState("ex. HTML, CSS ,JavaScript ,React")

  const[Degree,SetDegree]=useState("ex. B.Sc. in Computer Science")
  const[University,SetUniversity]=useState("ex. XYZ University")
  const[year,Setyear]=useState("eg , 2024")

  const[JobTitle,SetJobTitle]=useState("ex. Front-End Developer")
  const[company,Setcompany]=useState("Wipro")
  const[Startdate,SetStartdate]=useState("ex. Jan 2020 - Present")
  const[Experiancedescription,SetExperiancedescription]=useState("ex. Developed and maintained web applications using HTML, CSS, and JavaScript.")


  const[ProjectName,SetProjectName]=useState("ex. Portfolio Website")
  const[ProjectURL,SetProjectURL]=useState("ex. https://your-portfolio.com")
  const[projectDescription,SetprojectDescription]=useState("ex. A website showcasing my work.")


   const pdfRef = useRef();

  const handleDownload = () => {
    const element = pdfRef.current;

    const options = {
      margin: [10, 10, 10, 10],
      filename: "mydocument.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };

    html2pdf().set(options).from(element).save();
  };
  

  return (
    <>
      <Navbar/>
       <div className='h-[1200px] w-full bg-[#0E1B2B] flex'>
           <div className='h-[90%] w-[25vw] bg-[#1B263A] flex justify-end overflow-y-auto'>
                <div className='min-h-[1500px] w-[90%] bg-[#1B263A] '>
                    <h2 className='mt-3 text-xl font-bold text-cyan-300'>PROFILE</h2>
                      <div className='mt-5'>
                        <span className='text-base font-medium text-gray-400'>Name</span><br/>
                        <input type='text' placeholder='Dattatray Surase' className=' py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]' onChange={(e)=>SetName(e.target.value)}></input>
                      </div>
                      <div className='mt-2'>
                        <span className='text-base font-medium text-gray-400'>Role/Title</span><br/>
                        <input type='text' placeholder='Front-End-Developer' className=' py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]'></input>
                      </div>
                      <div className='mt-2'>
                        <span className='text-base font-medium text-gray-400'>Email</span><br/>
                        <input type='text' placeholder='You@gmail.com' className=' py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]' onChange={(e)=>SetEmail(e.target.value)}></input>
                      </div>
                      <div className='mt-2'>
                        <span className='text-base font-medium text-gray-400'>Phone</span><br/>
                        <input type='text' placeholder='+91 1111 2222 3333' className=' py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]' onChange={(e)=>SetPhone(e.target.value)}></input>
                      </div>
                      <div className='mt-2'>
                        <span className='text-base font-medium text-gray-400'>Location</span><br/>
                        <input type='text' placeholder='Pune,India' className=' py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]' onChange={(e)=>SetLocation(e.target.value)}></input>
                      </div>
                      
                      <h2 className='mt-3 text-xl font-bold text-cyan-300'>Skills</h2>
                      <div className='mt-3'>
                        <textarea placeholder='eg, Html, Css ,Js, React' className=' max-h-[40px] py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]' onChange={(e)=>SetSkills(e.target.value)}></textarea>
                      </div>


                      <h2 className='mt-3 text-xl font-bold text-cyan-300'>Education</h2>
                      <div className='mt-5'>
                        <span className='text-base font-medium text-gray-400'>Degree</span><br/>
                        <input type='text' placeholder='Bsc.Computer Science' className=' py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]' onChange={(e)=>SetDegree(e.target.value)}></input>
                      </div>
                      <div className='mt-2'>
                        <span className='text-base font-medium text-gray-400'>University</span><br/>
                        <input type='text' placeholder='eg , Xyz University' className=' py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]' onChange={(e)=>SetUniversity(e.target.value)}></input>
                      </div>
                      <div className='mt-2'>
                        <span className='text-base font-medium text-gray-400'>Year Of Graduation</span><br/>
                        <input type='text' placeholder='eg , 2024' className=' py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]' onChange={(e)=>Setyear(e.target.value)}></input>
                      </div>

                      
                      <h2 className='mt-3 text-xl font-bold text-cyan-300'>Experiance</h2>
                      <div className='mt-5'>
                        <span className='text-base font-medium text-gray-400'>Job Title</span><br/>
                        <input type='text' placeholder='eg , Front-End-Developer' className=' py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]' onChange={(e)=>SetJobTitle(e.target.value)}></input>
                      </div>
                      <div className='mt-2'>
                        <span className='text-base font-medium text-gray-400'>Company Name</span><br/>
                        <input type='text' placeholder='eg , Wipro' className=' py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]' onChange={(e)=>Setcompany(e.target.value)}></input>
                      </div>
                      <div className='mt-2'>
                        <span className='text-base font-medium text-gray-400'>Start Date - End Date</span><br/>
                        <input type='text' placeholder='eg , 2020  - 2025' className=' py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]' onChange={(e)=>SetStartdate(e.target.value)}></input>
                      </div>
                       <div className='mt-2'>
                        <span className='text-base font-medium text-gray-400'>Description</span><br/>
                        <textarea  placeholder='Describe Your Responsbilities And Achivements' className='max-h-[50px] py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]' onChange={(e)=>SetExperiancedescription(e.target.value)}></textarea>
                      </div>
                    

                     <h2 className='mt-3 text-xl font-bold text-cyan-300'>Projects</h2>
                      <div className='mt-5'>
                        <span className='text-base font-medium text-gray-400'>Project Name</span><br/>
                        <input type='text' placeholder='eg , Portfolio Website' className=' mt-1 py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]' onChange={(e)=>SetProjectName(e.target.value)}></input>
                      </div>
                      <div className='mt-2'>
                        <span className='text-base font-medium text-gray-400'>Project URL</span><br/>
                        <input type='text' placeholder='Project URL' className=' mt-1 py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]' onChange={(e)=>SetProjectURL(e.target.value)}></input>
                      </div>
                      
                       <div className='mt-2'>
                        <span className='text-base font-medium text-gray-400'>Description</span><br/>
                        <textarea  className='max-h-[50px] py-2 px-2 w-[90%]  text-white bg-[#0E1B2B] outline-none rounded-[8px]  mt-1' onChange={(e)=>SetprojectDescription(e.target.value)}></textarea>
                      </div>

                       <button className=' w-[90%] py-2 px-2  mt-4 rounded-[8px] text-cyan-300 border-1 border-cyan-300 cursor-pointer' onClick={handleDownload}>Generate Resume</button>
               
                </div>
           </div>
           <div  className=' h-[95%] w-[70vw] bg-[#0E1B2B] flex justify-center items-center'>
                  <div  ref={pdfRef} className=' h-[95%] w-[60%] bg-[#FFFFFF] flex flex-col items-center cursor-pointer' >
                       <div className='h-[150px] w-[95%]  mt-7 border-t-[2px]  border-b-[2px] border-sky-400 flex flex-col justify-around '>
                             <h1 className='text-5xl text-center font-bold '>{Name}</h1>
                             <div className='w-[100%]  flex items-center justify-center gap-5'>
                                <span>{Email}</span> |
                                <span>{Phone} </span> |
                                <span>{Location}</span> 
                              </div>
                       </div>
                       <div className=' w-[95%]  mt-5'>
                             <h2 className='text-2xl font-medium'>Skills</h2>
                             <p className='mt-2 ml-2'>{Skills}</p>
                       </div>
                       <div className=' w-[95%]  mt-7'>
                             <h2 className='text-2xl font-medium'>Education</h2>
                             <p className='mt-2 ml-2'>{Degree}</p>
                             <p className='mt-2 ml-2'>{University}</p>
                             <p className='mt-2 ml-2'>{year}</p>
                       </div>
                        <div className=' w-[95%]  mt-7'>
                             <h2 className='text-2xl font-bold'>Experience</h2>
                             <p className='mt-2 ml-2'>{JobTitle}</p>
                             <p className='mt-2 ml-2'>{company}</p>
                             <p className='mt-2 ml-2'>{Startdate}</p>
                             <p className='mt-2 ml-2'>{Experiancedescription}</p>
                       </div>
                       <div className=' w-[95%]  mt-7'>
                             <h2 className='text-2xl font-bold'>Projects</h2>
                             <p className='mt-2 ml-2'>{JobTitle}</p>
                             <p className='mt-2 ml-2'>{company}</p>
                             <p className='mt-2 ml-2'>{Startdate}</p>
                             <p className='mt-2 ml-2'>{Experiancedescription}</p>
                       </div>
                  </div>
           </div>
       </div>
       <Footer/>
    </>
  )
}

export default BuildResume
