import dogWithFood from "../assets/dog-with-food.png";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

export default function NutritionSection() {
  const [sectionRef, isSectionVisible] = useIntersectionObserver();
  const [imageRef, isImageVisible] = useIntersectionObserver();

  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div 
          ref={sectionRef}
          className={`fade-in-on-scroll ${isSectionVisible ? 'visible' : ''}`}
        >
          <h3 className="text-xl md:text-3xl font-semibold mb-4">
            Nutrition is the foundation for longer, healthier lives in dogs.
          </h3>
          <p className="text-sm text-light mb-6 text-justify font-normal">
            Invest in your dog's future with our scientifically formulated
            superfood-powered supplements. Give them the nutrition they deserve
            and watch them thrive with vitality, energy, and the joy of a
            longer, healthier life.
          </p>

          <h3 className="font-semibold text-[#161723] mb-2">Key points:</h3>

          <ul className="text-sm text-gray-700 space-y-4 text-justify">
            <li className="border-b border-[#E3E3E8] pb-2 hover-lift p-2 rounded smooth-transition">
              <div className="flex items-center gap-6">
                <div className="text-primary font-semibold text-xl md:text-2xl">
                  97%
                </div>
                <div>
                  Dogs choose our dog food over leading brands because of its
                  real functional ingredients and delicious flavor.
                </div>
              </div>
            </li>

            <li className="border-b border-[#E3E3E8] pb-2 hover-lift p-2 rounded smooth-transition">
              <div className="flex items-center gap-6">
                <div className="text-primary font-semibold text-xl md:text-2xl">
                  84%
                </div>
                <div>
                  Our dog food provides superior nutrition and a patented
                  probiotic for optimal nutrient absorption.
                </div>
              </div>
            </li>

            <li className="hover-lift p-2 rounded smooth-transition">
              <div className="flex items-center gap-6">
                <div className="text-primary font-semibold text-xl md:text-2xl">
                  92%
                </div>
                <div>
                  Our dog food's high protein and fat digestibility contribute
                  to ideal stool quality.
                </div>
              </div>
            </li>
          </ul>

          <button className="mt-6 bg-primary text-white font-normal px-5 py-2 rounded-md text-sm hover:bg-orange-600 transition hover-lift">
            Give your furry friend the gift of wholesome nutrition
          </button>
        </div>

        {/* IMG */}

        <img
          ref={imageRef}
          src={dogWithFood}
          alt="Happy dog"
          className={`rounded-md shadow-lg hover-scale smooth-transition fade-in-on-scroll ${isImageVisible ? 'visible' : ''}`}
        />
      </div>
    </section>
  );
}
