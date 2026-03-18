import airbnbimg from "../assets/Airbnb.jpg";
import active from "../assets/Active.jpg";
import spotify from "../assets/Spotify.jpg";
import calendly from "../assets/Calendly.jpg";

const Trusted = () => {
  return (
    <section className="bg-black text-white py-16 px-6">
      
      <div className="max-w-6xl mx-auto text-center">
        
        <h2 className="text-xl md:text-2xl font-semibold mb-10">
          Trusted by 2M+ financially responsible users
        </h2>

        <div className="flex flex-wrap items-center justify-center md:justify-between gap-8">
          
          <img 
            src={calendly}
            alt="calendly"
            className="h-6 md:h-8 object-contain"
          />

          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/8/8d/Adobe_Corporate_Logo.png" 
            alt="adobe"
            className="h-6 md:h-8 object-contain"
          />

          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" 
            alt="amazon"
            className="h-6 md:h-8 object-contain"
          />

          <img 
            src={spotify}
            alt="spotify"
            className="h-6 md:h-8 object-contain"
          />

          <img 
            src={active}
            alt="active"
            className="h-6 md:h-8 object-contain"
          />

          <img
            src={airbnbimg}
            alt="airbnb"
            className="h-6 md:h-8 object-contain"
          />

        </div>

      </div>
    </section>
  );
};

export default Trusted;