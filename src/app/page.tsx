"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FeatureCardFour from '@/components/sections/feature/FeatureCardFour';
import PricingCardOne from '@/components/sections/pricing/PricingCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import TeamCardOne from '@/components/sections/team/TeamCardOne';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Award, Users, Star, Home, UtensilsCrossed, Leaf, Headset, Briefcase, Heart, Crown, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="small"
      sizing="large"
      background="animatedAurora"
      cardStyle="glass-depth"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="radial-glow"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Lumiere Boutique"
          navItems={[
            { name: "Rooms", id: "pricing" },
            { name: "Amenities", id: "features" },
            { name: "About", id: "about" },
            { name: "Experiences", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="Experience Timeless Elegance"
          description="A sanctuary of luxury where classical architecture meets contemporary comfort. Welcome to Lumiere Boutique, where every moment is designed for sophistication."
          tag="Premium Accommodations"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764062378793-ghwnbktq.jpg"
          imageAlt="Luxury boutique hotel elegant lobby entrance"
          textPosition="bottom-left"
          showBlur={true}
          showDimOverlay={true}
          buttons={[
            { text: "Reserve Your Stay", href: "contact" },
            { text: "Explore Rooms", href: "pricing" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Crafted for the Discerning Traveler"
          metrics={[
            { icon: Award, label: "Years of Excellence", value: "25+" },
            { icon: Users, label: "Guest Experiences", value: "50,000+" },
            { icon: Star, label: "Five-Star Rating", value: "4.9" },
            { icon: Home, label: "Curated Suites", value: "48" }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardFour
          title="World-Class Amenities"
          description="Indulge in our carefully curated selection of premium services and facilities designed for your ultimate comfort and relaxation."
          tag="Guest Services"
          features={[
            {
              title: "Michelin-Inspired Cuisine",
              description: "Fine dining experiences crafted by our award-winning culinary team using the finest local and international ingredients.",
              icon: UtensilsCrossed
            },
            {
              title: "Spa & Wellness",
              description: "Complete rejuvenation at our full-service spa featuring traditional treatments and modern therapies in a serene environment.",
              icon: Leaf
            },
            {
              title: "Concierge Services",
              description: "Personal attention from our dedicated concierge team available 24/7 to fulfill your every request and preference.",
              icon: Headset
            },
            {
              title: "Business Facilities",
              description: "Fully equipped meeting spaces and high-speed connectivity for seamless business operations during your stay.",
              icon: Briefcase
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardOne
          title="Curated Room Collections"
          description="Each suite is individually designed and appointed with the finest furnishings, linens, and amenities for an unforgettable experience."
          tag="Accommodations"
          plans={[
            {
              id: "deluxe",
              badge: "Popular Choice",
              badgeIcon: Heart,
              price: "$280/night",
              subtitle: "Sophisticated elegance with city views",
              features: [
                "Premium bedding and linens",
                "Marble bathroom with soaking tub",
                "Personalized welcome amenities",
                "Complimentary high-speed WiFi"
              ]
            },
            {
              id: "suite",
              badge: "Most Luxurious",
              badgeIcon: Crown,
              price: "$450/night",
              subtitle: "Ultimate luxury and exclusivity",
              features: [
                "Separate living area and bedroom",
                "Panoramic views and private terrace",
                "Personal butler service",
                "Premium wine and refreshments",
                "Priority dining reservations"
              ]
            },
            {
              id: "penthouse",
              badge: "Signature Experience",
              badgeIcon: Sparkles,
              price: "$650/night",
              subtitle: "The epitome of sophistication",
              features: [
                "Multi-level penthouse suite",
                "360-degree city panorama",
                "Private spa and sauna",
                "Dedicated concierge assistant",
                "Bespoke dining experiences"
              ]
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="Stories from Our Guests"
          description="Hear what distinguished travelers have to say about their experiences at Lumiere Boutique."
          tag="Guest Reviews"
          testimonials={[
            {
              id: "1",
              name: "Catherine Mitchell",
              role: "Executive Director",
              company: "International Design Studio",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764062381726-r2jlwzdp.jpg",
              imageAlt: "Catherine Mitchell portrait"
            },
            {
              id: "2",
              name: "Alexandre Fontaine",
              role: "Luxury Travel Curator",
              company: "Prestige Voyages",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764062382207-k5ob8sbh.jpg",
              imageAlt: "Alexandre Fontaine portrait"
            },
            {
              id: "3",
              name: "Isabella Rossi",
              role: "Art Collector",
              company: "Rossi Gallery",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764062383294-f83u46xz.jpg",
              imageAlt: "Isabella Rossi portrait"
            },
            {
              id: "4",
              name: "Marcus Henderson",
              role: "Chairman",
              company: "Heritage Capital",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764062383962-dwri1be5.jpg",
              imageAlt: "Marcus Henderson portrait"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          textboxLayout="default"
          animationType="slide-up"
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardOne
          title="Meet Our Team"
          description="Exceptional service is delivered by our passionate and dedicated hospitality professionals committed to your satisfaction."
          tag="Our People"
          members={[
            {
              id: "1",
              name: "Julien Marseille",
              role: "General Manager",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764062385186-14xwo51h.jpg",
              imageAlt: "Julien Marseille General Manager"
            },
            {
              id: "2",
              name: "Véronique Laurent",
              role: "Director of Concierge",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764062385900-86qmrp0q.jpg",
              imageAlt: "Véronique Laurent Concierge"
            },
            {
              id: "3",
              name: "Chef Philippe Devereaux",
              role: "Executive Chef",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764062386690-p9p041hh.jpg",
              imageAlt: "Chef Philippe Devereaux"
            },
            {
              id: "4",
              name: "Amelia Sinclair",
              role: "Spa Director",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32T51L3BHE8qqE8rXXWBwMZaYtk/uploaded-1764062387583-c1jxwnw1.jpg",
              imageAlt: "Amelia Sinclair Spa Director"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          textboxLayout="default"
          animationType="slide-up"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Guest Information"
          description="Find answers to frequently asked questions about your stay at Lumiere Boutique."
          tag="FAQs"
          faqs={[
            {
              id: "1",
              title: "What is your cancellation policy?",
              content: "We offer flexible cancellation up to 7 days before arrival for a full refund. Cancellations within 7 days are subject to one night's charge. For special events or promotions, terms may vary."
            },
            {
              id: "2",
              title: "Do you offer transportation services?",
              content: "Yes, we provide complimentary airport transfer service within 15km of our location. For longer distances or special requirements, please contact our concierge team for arrangements."
            },
            {
              id: "3",
              title: "Is there parking available?",
              content: "Complimentary valet parking is available for all guests. We also offer secure underground parking facilities with 24-hour attendant service."
            },
            {
              id: "4",
              title: "What dining options are available?",
              content: "Our hotel features a Michelin-inspired fine dining restaurant, intimate wine bar, and room service menu available 24/7. Special dietary requirements can be accommodated with advance notice."
            },
            {
              id: "5",
              title: "Are pets allowed?",
              content: "We welcome well-behaved pets in select suites. Pet accommodation includes specialized bedding and amenities. Please inform us at booking for seamless arrangements."
            },
            {
              id: "6",
              title: "What business facilities do you offer?",
              content: "Our business center is fully equipped with meeting rooms, high-speed internet, conference facilities, and support services. Our team can arrange audio-visual equipment and catering as needed."
            }
          ]}
          textboxLayout="default"
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Begin Your Journey"
          description="Reserve your stay or inquire about our exclusive offerings. Our concierge team is ready to assist with any special requests or questions you may have."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: true },
            { name: "checkIn", type: "date", placeholder: "Check-in Date", required: true }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your preferences, special occasions, or requests...",
            rows: 6,
            required: true
          }}
          buttonText="Reserve Now"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Accommodations",
              items: [
                { label: "Deluxe Rooms", href: "pricing" },
                { label: "Luxury Suites", href: "pricing" },
                { label: "Penthouse", href: "pricing" }
              ]
            },
            {
              title: "Services",
              items: [
                { label: "Dining", href: "features" },
                { label: "Spa & Wellness", href: "features" },
                { label: "Concierge", href: "about" },
                { label: "Business Facilities", href: "features" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Meet Our Team", href: "team" },
                { label: "Contact", href: "contact" },
                { label: "Guest Reviews", href: "testimonials" }
              ]
            }
          ]}
          copyrightText="© 2025 Lumiere Boutique Hotel. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}