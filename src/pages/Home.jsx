import ImageSlide from "../components/ImageSlide";
import left from "../assets/left.webp"
import right from "../assets/right.webp"
import About from "./About";
import News from "./News";
import Footer from "../components/Footer";
const Home = () =>{
  return(
    <>
    <ImageSlide />
    <About />
    <News/>
    {/* Hero section that matches the supplied gradient image */}
    <section
      className="min-h-screen flex items-center"
      style={{
        background: 'linear-gradient(90deg, #e9fbfb 0%, #d3f6f6 35%, #bff0ef 60%, #9be8e2 100%)'
      }}
    >
      <div className="w-full px-6">
        <div className="max-w-5xl mx-auto text-center py-24">
          <h1 className="font-extrabold text-gray-700 leading-tight tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-[96px] xl:text-[130px]">
            <div>Unleash</div>
            <div>Your</div>
            <div>Potential</div>
          </h1>
        </div>
      </div>
    </section>

    {/* Two content sections with image beside text (left image first, then right image) */}
    <section style={{  background: 'linear-gradient(90deg,#7ee8fa 10%,#ffe169 100%)'}}>
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* First block: image on the left, text on the right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img src={left} alt="Team" className="w-full rounded-2xl object-cover shadow-lg max-h-[600px]" />
          </div>

          <div className="px-2">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Refresh Your Career</h2>
            <p className="text-lg md:text-xl text-gray-800 mb-6">We're the change-making company. And change starts with you. Transformative training. Unbottled opportunities. It's time to twist the cap off your talent and unleash it on our world.</p>
            <a href="#" className="inline-block px-6 py-3 border rounded-full text-black font-bold text-1xl">Explore more</a>
          </div>
        </div>

        {/* Second block: text on the left, image on the right (order preserved by importing) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="px-2 order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Start the Next Chapter</h2>
            <p className="text-lg md:text-xl text-gray-800 mb-6">For more than 135 years, we've been flowing with ideas. Find your place in our story and bring your own, original flavor to our future.</p>
            <a href="#" className="inline-block px-6 py-3 border rounded-full text-black font-bold">Turn the page</a>
          </div>

          <div className="order-1 md:order-2">
            <img src={right} alt="Friends" className="w-full rounded-2xl object-cover shadow-lg max-h-[600px]" />
          </div>
        </div>
      </div>
    </section>
    
    <Footer />
    </>
  )
}
export default Home;