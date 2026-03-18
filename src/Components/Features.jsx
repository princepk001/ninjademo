import { Code, Users, User } from "lucide-react";

const Features = () => {
  return (
    <section className="bg-black py-16 px-4">
      
      <div className="max-w-5xl mx-auto bg-white text-black rounded-3xl p-8 md:p-12">
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4">
          
          <h2 className="text-2xl md:text-3xl font-semibold max-w-md">
            Trusted by 2M+ financially responsible users
          </h2>

          <p className="text-gray-500 text-sm max-w-md">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Ullam magni facere eligendi nulla fugit aliquam possimus 
            perferendis, dignissimos dolore tempora.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-black text-white p-6 rounded-2xl hover:scale-105 transition">
            
            <div className="w-10 h-10 flex items-center justify-center rounded-md bg-white text-black mb-4">
              <Code size={20} />
            </div>

            <h3 className="text-base font-semibold mb-2">
              Expertise Across Technologies
            </h3>

            <p className="text-gray-400 text-sm">
              We bring deep technical expertise across modern technologies 
              to build scalable solutions.
            </p>
          </div>

          <div className="bg-black text-white p-6 rounded-2xl hover:scale-105 transition">
            
            <div className="w-10 h-10 flex items-center justify-center rounded-md bg-white text-black mb-4">
              <Users size={20} />
            </div>

            <h3 className="text-base font-semibold mb-2">
              Collaboration and Communication
            </h3>

            <p className="text-gray-400 text-sm">
              Seamless teamwork and transparent communication 
              throughout the process.
            </p>
          </div>

          <div className="bg-black text-white p-6 rounded-2xl hover:scale-105 transition">
            
            <div className="w-10 h-10 flex items-center justify-center rounded-md bg-white text-black mb-4">
              <User size={20} />
            </div>

            <h3 className="text-base font-semibold mb-2">
              User-Centric Approach
            </h3>

            <p className="text-gray-400 text-sm">
              Designing intuitive and engaging user experiences 
              for better satisfaction.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Features;
