import dogsEating from "../assets/dogs-eating.png";
import pellets from "../assets/kibble-closeup.png";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

export default function BenefitsSection() {
  const [firstImageRef, isFirstImageVisible] = useIntersectionObserver();
  const [firstContentRef, isFirstContentVisible] = useIntersectionObserver();
  const [secondContentRef, isSecondContentVisible] = useIntersectionObserver();
  const [secondImageRef, isSecondImageVisible] = useIntersectionObserver();

  return (
    <section className="py-16 px-4 bg-white space-y-20">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* FIRST IMG */}
 
        <img
          ref={firstImageRef}
          src={dogsEating}
          alt="Dogs eating"
          className={`rounded-md shadow-md order-2 md:order-1 hover-scale smooth-transition fade-in-on-scroll ${isFirstImageVisible ? 'visible' : ''}`}
        />

        {/* FIRST CONTENT */}

        <div 
          ref={firstContentRef}
          className={`order-1 md:order-2 fade-in-on-scroll ${isFirstContentVisible ? 'visible' : ''}`}
        >
          <h3 className="text-xl md:text-4xl font-semibold mb-4">
            Improve overall gastrointestinal health for better nutrient absorption
          </h3>
          <p className="text-sm text-light text-justify lg:text-left">
            Through rigorous scientific studies and consultations with veterinarians, we have created a breakthrough formula exclusively tailored to combat the health challenges prevalent in dogs. A staggering 91% of our customers have reported significant improvements in their dogs' health after incorporating our product into their diet.

          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* SECOND CONTENT*/}
        <div 
          ref={secondContentRef}
          className={`fade-in-on-scroll ${isSecondContentVisible ? 'visible' : ''}`}
        >
          <h3 className="text-xl md:text-4xl font-semibold mb-4">
            Prebiotics nourish the beneficial gut bacteria, supporting digestive health
          </h3>
          <p className="text-sm text-light text-justify lg:text-left">
            Our dog food formula contains carefully selected prebiotics that work in harmony with the gut microbiota, providing the necessary nutrients for the growth and maintenance of beneficial bacteria, ultimately supporting digestive health.
          </p>
        </div>

        {/* SECOND IMG */}
        <img 
          ref={secondImageRef}
          src={pellets} 
          alt="Dog pellets" 
          className={`rounded-md shadow-md hover-scale smooth-transition fade-in-on-scroll ${isSecondImageVisible ? 'visible' : ''}`} 
        />
      </div>
    </section>
  );
}
