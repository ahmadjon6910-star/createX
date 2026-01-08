import { createFileRoute } from '@tanstack/react-router'


export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (


    <div>
      <div className="container">
        <nav>
          <ul className='flex items-center justify-center gap-20  pr-70 mt-4 pl-25'>
            <li><a href="">About Us</a></li>
            <li><a href="">Courses</a></li>
            <li><a href="">Events</a></li>
            <li><a href="">Blog</a></li>
            <li><a href="">Contacts</a></li>
            <button className='bg-orange-600 w-40 p-2 rounded-lg text-white'>Get consultation</button>
          </ul>
        </nav>
      </div>
      


       <section className="max-w-7xl mx-auto px-6 py-20 bg-amber-100 mt-8">
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">



        <div className="max-w-xl">
          <h1 className="text-4xl lg:text-5xl font-bold  leading-tight">
           Enjoy studying with Createx Online Courses <br /> for your home
          </h1>
          
          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <button className="bg-orange-200 hover:bg-blue-700 transition text-orange-600 px-6 py-3 rounded-lg font-medium">
              About us
            </button>
          </div>
        </div>

        <div className="max-w-md">
          <img src="/img/ll.png" alt="" className="w-full" />
        </div>





      </div>
      <ul className='flex items-center justify-center gap-20  pr-70 mt-9 pl-25 text-2xl'>
  <li><a href="">1200 Students </a></li>
  <li><a href="">84 Completed </a></li>
  <li><a href="">16 Qualified </a></li>
  <li><a href="">5 Years of </a></li>
 </ul>
    </section>
   


       <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">

<div className="max-w-md">
          <img src="/img/image (22).png" alt="" className="w-full" />
        </div>

        <div className="max-w-xl">
          <p>Who we are</p>
          <h1 className="text-4xl lg:text-5xl font-bold  leading-tight">
          <br />  Why Createx?
          </h1>

          <p className="mt-6 text-gray-500 leading-relaxed">
          A fermentum in morbi pretium aliquam adipiscing donec tempus.
          Vulputate placerat amet pulvinar lorem nisl.
          Consequat feugiat habitant gravida quisque elit bibendum id adipiscing sed.
          Etiam duis lobortis in fames ultrices commodo nibh.
          Tincidunt sagittis neque sem ac eget.
          Ultricies amet justo et eget quisque purus vulputate dapibus tortor.
          </p>





          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <button className="bg-orange-500 hover:bg-blue-700 transition text-white px-6 py-3 rounded-lg font-medium">
              Get a free quote
            </button>
          </div>
        </div>
      </div>
  </div>
   


   <div>
   <img src="/img/Courses.png" alt="" />
    
   </div>
  
      
   
  
   <div>
    <h1 className="text-1xl lg:text-5xl font-bold  leading-tight pl-110">Thats how we do it</h1>
    <ul className='flex items-center justify-center gap-30  pr-70 pl-25 mt-15'>
      <button className='bg-amber-400 text-white p-2 hover:bg-red-700 '>Experienced Tutors</button>
      <li><a href="">Feedback & Support</a></li>
      <li><a href="">24/7 Online Library</a></li>
      <li><a href="">Community</a></li>
    </ul>
      </div>

     <div className="max-w-7xl mx-auto px-6 py-20  mt-8">
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">

        <div className="max-w-xl">
          <h1 className="text-4xl lg:text-5xl font-bold  leading-tight">
            Only practicing tutors<br /> 
          </h1>
          
            <p className="mt-6 text-gray-500 leading-relaxed">
            Urna nisi, arcu cras nunc. Aenean quam est lobortis mi non fames dictum suspendisse. Morbi mauris
             cras massa ut dolor quis sociis mollis augue. Nunc, sodales tortor sit diam mi amet massa. Fermentum
               diam diam sociis
                 vestibulum. Nulla nisl accumsan, id dignissim massa ut amet. Amet enim, nisi tempus vehicula.
          </p>
          </div>
            <div className="max-w-md">
          <img src="/img/jnm.png" alt="" className="w-full" />
        </div>
 
          </div>
        </div>
        <section className="bg-[#FFE6DF] py-20">
      <div className="max-w-4xl mx-auto px-4">
        <p className="text-center text-sm uppercase tracking-widest text-gray-500">
          Our events
        </p>
        <h2 className="text-center text-3xl font-bold mb-12">
          Lectures & workshops
        </h2>

        <div className="space-y-4">
         
            <div
              className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-between"
            >
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-red-500">
                
                  </p>
                  <p className="text-sm text-gray-500"></p>
                </div>

                <div>
                  <p className="text-xs text-gray-400 mb-1">
                  
                  </p>
                  <h3 className="font-medium text-gray-800">
                  
                  </h3>
                </div>
              </div>

              <button className="border border-red-500 text-red-500 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition">
                View more
              </button>
            </div>
        
        </div>

        <div className="text-center mt-10">
          <p className="mb-4 text-gray-700">Do you want more?</p>
          <button className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition">
            Explore all events
          </button>
        </div>
      </div>
    </section>
         <div className="max-w-7xl mx-auto px-6 py-20  mt-8">
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">

        <div className="max-w-xl">
          <h1 className="text-4xl lg:text-5xl font-bold  leading-tight">
           Your expertise will be confirmed <br /> 
          </h1>
          
            <p className="mt-6 text-gray-500 leading-relaxed">
           We are accredited by international professional organizations and institutes:
          </p>
          </div>
            <div className="max-w-md">
          <img src="/img/image (23).png" alt="" className="w-full" />
        </div>
 
          </div>
        </div>




  <div className="max-w-7xl mx-auto px-4 py-16 space-y-24">

      
      <section>
        <img src="/img/uu.png" alt="" />
      </section>

    <div className="bg-[#FFFFFF] w-[1020px] h-[344px] rounded-lg mx-auto pl-[163px] py-[64px]">

            <p className="text-[#424551] text-[20px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam <br /> viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi. Vitae id turpis <br /> tempus ornare turpis quis non. Congue tortor in euismod vulputate etiam eros. <br /> Pulvinar neque pharetra arcu diam maecenas diam integer in.</p>
            <div className="flex items-center gap-[20px] mt-[24px]">
                <img src="/img/image (24).png" alt="" />
                <div>
                    <h1 className="text-[#1E212C] text-[16px] font-medium">Eleanor Pena</h1>
                    <h2 className="text-[#787A80] text-[14px] font-medium">Position, Course</h2>
                </div>
            </div>
           </div>

      <section>
     <img src="/img/Blog.png" alt="" />
      </section>

      <section className="bg-orange-100 rounded-2xl p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Subscribe to the Createx School announcements
        </h2>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
          <input
            type="email"
            placeholder="Your email"
            className="px-4 py-3 rounded-lg w-full sm:w-80 outline-none"
          />
          <button className="bg-orange-500 text-white px-6 py-3 rounded-lg">
            Subscribe
          </button>
        </div>
      </section>





    </div>
 <footer className='bg-gray-900'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veritatis hic quo assumenda quis temporibus natus deserunt, nisi eum itaque cumque
   nemo commodi, quia modi sequi, id quam dolor voluptate similique?
   Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic numquam eaque temporibus asperiores explicabo nulla voluptate totam maiores sint natus, inventore non assumenda perferendis cumque mollitia dolore corrupti velit nihil.
   Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam, perspiciatis beatae? Saepe, possimus tempora! Iusto perspiciatis, eius quasi ducimus cumque debitis modi soluta quae corporis. Sit ab ut ratione quas.
   Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ab quas voluptate aperiam dolorem molestias obcaecati animi tempore, quisquam soluta error saepe accusantium deserunt facilis sed ullam labore excepturi? Dolorum, assumenda.
   Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aspernatur hic dolor voluptatum, eaque expedita consectetur aut eligendi accusantium eum doloribus labore necessitatibus in dolore maiores laborum recusandae id deserunt eos.
   <ul className='flex items-center justify-center gap-50  pr-70 mt-4 pl-25 bg-gray-700' >
  <li><a href="">© All rights reserved.Made with by Createx Studio </a></li>
  <li><a href="">GO TO TOP</a></li>
</ul>
</footer>


    </div>


  )
}
