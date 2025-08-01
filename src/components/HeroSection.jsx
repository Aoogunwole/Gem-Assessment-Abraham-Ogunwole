
import bowlImage from "../assets/ingredients-kibble.png";
import realFoodIcon from "../assets/real-food.svg";
import premiumIcon from "../assets/premium-ingredient.svg";
import madeFreshIcon from "../assets/made-fresh.svg";
import vetIcon from "../assets/vet-developed.svg";
import secureIcon from "../assets/secure.svg";
import visaIcon from "../assets/visa.png";
import mastercardIcon from "../assets/mastercard.png";
import googleIcon from "../assets/google-pay.png";
import appleIcon from "../assets/apple-pay.png";
import paypalIcon from "../assets/paypal.png";

const features = [
  {
    image: realFoodIcon,
    title: "Real Food",
    desc: "Wholesome recipes for dogs with real meat and veggies.",
    bg: "#DCF9CA",
  },
  {
    image: premiumIcon,
    title: "Premium Ingredients",
    desc: "Elevating pet care with unmatched safety and quality.",
    bg: "#F8F0D6",
  },
  {
    image: madeFreshIcon,
    title: "Made Fresh",
    desc: "We prioritize maintaining the integrity of whole foods and nutrition.",
    bg: "#C8F2E7",
  },
  {
    image: vetIcon,
    title: "Vet Developed",
    desc: "We raise the bar for dog nutrition, surpassing industry expectations.",
    bg: "#F7CABD",
  },
];

export default function HeroSection() {
  return (
    <section className="text-center py-16 bg-white">
  <div className="max-w-5xl mx-auto px-4 sm:px-6">
    <h2 className="text-2xl text-dark md:text-3xl font-semibold mb-10 animate-fade-in-up">
      What makes us different
      <br />
      makes them stronger
    </h2>

    
    <div className="flex flex-col md:flex-col lg:flex-row items-center justify-center gap-10 lg:gap-12 relative">
        {/* LEFT CONTENT */}
      
      <div className="flex flex-col gap-6 lg:gap-12 w-full sm:max-w-md lg:max-w-sm">
        {features.slice(0, 2).map(({ image, title, desc, bg }, index) => (
          <div 
            key={title} 
            className={`flex items-start gap-4 text-left hover-lift p-4 rounded-lg smooth-transition ${
              index === 0 ? 'animate-stagger-1' : 'animate-stagger-2'
            }`}
          >
            <div
              className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full shrink-0 hover-scale"
              style={{ backgroundColor: bg }}
            >
              <img src={image} alt={title} className="w-6 h-6 sm:w-8 sm:h-8 object-contain" />
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-semibold text-sm sm:text-md">{title}</p>
              <p className="text-xs text-gray-600">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* MAIN PRODUCT IMG */}
      <img
        src={bowlImage}
        alt="Dog food bowl"
        className="w-40 sm:w-52 md:w-60 lg:w-72 animate-scale-in animate-float"
      />

      {/* RIGHT CONTENT */}
      <div className="flex flex-col gap-6 lg:gap-12 w-full sm:max-w-md lg:max-w-xs">
        {features.slice(2, 4).map(({ image, title, desc, bg }, index) => (
          <div 
            key={title} 
            className={`flex items-start gap-4 text-left hover-lift p-4 rounded-lg smooth-transition ${
              index === 0 ? 'animate-stagger-3' : 'animate-stagger-4'
            }`}
          >
            <div
              className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full shrink-0 hover-scale"
              style={{ backgroundColor: bg }}
            >
              <img src={image} alt={title} className="w-6 h-6 sm:w-8 sm:h-8 object-contain" />
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-semibold text-sm sm:text-md text-dark">{title}</p>
              <p className="text-xs text-gray-600">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* CTA SECTION*/}
    <div className="w-full max-w-xs sm:max-w-sm lg:max-w-md mx-auto text-center mt-12 animate-fade-in-up" style={{ animationDelay: '0.5s', opacity: 0, animationFillMode: 'forwards' }}>
      <button className="bg-primary text-white px-6 py-2 rounded-md font-medium text-sm hover:bg-orange-600 transition w-full hover-lift">
        Get your dog's healthy meal today!
      </button>

      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-center">
        <div className="flex gap-2 items-center justify-center w-full">
          <img src={secureIcon} alt="Secure" className="h-4" />
          <p className="text-xs text-light">30-day money back guarantee</p>
        </div>

        <div className="flex items-center justify-center gap-3 flex-wrap w-full">
          <img src={paypalIcon} alt="PayPal" className="h-5 hover-scale" />
          <img src={visaIcon} alt="Visa" className="h-5 hover-scale" />
          <img src={mastercardIcon} alt="Mastercard" className="h-5 hover-scale" />
          <img src={appleIcon} alt="Apple Pay" className="h-5 hover-scale" />
          <img src={googleIcon} alt="Google Pay" className="h-5 hover-scale" />
        </div>
      </div>
    </div>
  </div>
</section>

  );
}

