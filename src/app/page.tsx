"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { Gauge, Star, Wrench } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumLargeSizeLargeTitles"
        background="aurora"
        cardStyle="gradient-radial"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EY91xA1mTxMuTtKQRfeWQqBY4t/uploaded-1780345933496-czud0u9m.jpg"
      logoAlt="Independent Car Specialists ICS logo"
      brandName="Independent Car Specialists ICS"
      button={{
        text: "Book Your Service",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "plain",
      }}
      title="Precision Engineering for Your Vehicle."
      description="Trust the Specialists. Independent Car Specialists (ICS) delivers dealership-quality auto repair and maintenance for premium and enthusiast car owners who demand perfection."
      tagAnimation="blur-reveal"
      buttons={[
        {
          text: "Book Your Specialist Service",
          href: "#contact",
        },
      ]}
      buttonAnimation="blur-reveal"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/retro-vhs-packaging-indoors_23-2150172435.jpg",
          imageAlt: "Luxury car inside a modern, clean workshop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/car-being-taking-care-workshop_23-2149580612.jpg",
          imageAlt: "Mechanic performing detailed engine diagnostics on a premium vehicle",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-automobile-mechanic-composition_23-2147881846.jpg",
          imageAlt: "Sleek car on a lift in a high-tech service bay",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/worker-follows-car-checklist-fixing-tires_482257-75661.jpg",
          imageAlt: "Close-up of precision tools laid out neatly for a car service",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-city-building-shadows_23-2149283222.jpg",
          imageAlt: "A modern, well-lit automotive facility with high-end vehicles",
        },
      ]}
      mediaAnimation="opacity"
    />
  </div>

  <div id="about" data-section="about">
      <FeatureCardTwentyOne
      useInvertedBackground={true}
      title="Dealership Quality Without the Dealership Price Tag"
      description="At Independent Car Specialists, we provide unparalleled service, combining the expertise of brand-specific mechanics with the personalized attention only an independent shop can offer. Your vehicle deserves the best."
      tagAnimation="blur-reveal"
      buttonAnimation="blur-reveal"
      accordionItems={[
        {
          id: "expertise",
          title: "Advanced Diagnostics & Expert Mechanics",
          content: "Our team utilizes state-of-the-art diagnostic equipment and boasts extensive experience with all premium vehicle brands, ensuring accurate problem identification and efficient solutions. We stay ahead of automotive technology trends.",
        },
        {
          id: "warranty",
          title: "Preserving Your Warranty & Vehicle Value",
          content: "We strictly adhere to manufacturer service schedules and use genuine or OEM approved parts, ensuring your vehicle's warranty remains intact while maintaining its resale value. Trust us with your investment.",
        },
        {
          id: "transparency",
          title: "Transparent Service, Honest Advice",
          content: "Every service begins with a clear explanation of the work required and transparent pricing. We believe in building long-term relationships based on trust, not just transactions. No hidden fees, ever.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/car-dealer-signing-papers_23-2148332939.jpg"
      imageAlt="Mechanic with advanced diagnostic tools on a luxury car"
      mediaAnimation="opacity"
      mediaPosition="left"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "precision",
          value: "99.9%",
          title: "Service Accuracy",
          description: "Achieved through rigorous quality checks and expert diagnostics.",
          icon: Gauge,
        },
        {
          id: "experience",
          value: "20+",
          title: "Years of Expertise",
          description: "Our mechanics bring decades of specialized experience to your vehicle.",
          icon: Wrench,
        },
        {
          id: "satisfaction",
          value: "5-Star",
          title: "Client Rating",
          description: "Consistently praised for attention to detail and professional care.",
          icon: Star,
        },
      ]}
      title="Precision, Expertise, Satisfaction."
      description="Our commitment to excellence is reflected in every service, ensuring your vehicle performs at its peak. We're driven by results."
      tagAnimation="blur-reveal"
      buttonAnimation="blur-reveal"
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "diag",
          name: "Advanced Vehicle Diagnostics",
          price: "Quote",
          imageSrc: "http://img.b2bpic.net/free-vector/neon-icon-car-diagnosis_1262-14762.jpg",
          imageAlt: "Diagnostic tool icon",
        },
        {
          id: "tuning",
          name: "Performance Tuning & Upgrades",
          price: "Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/steering-wheel-car-close-up-high-speed-driving-road_169016-46606.jpg",
          imageAlt: "Wrench and engine icon",
        },
        {
          id: "logbook",
          name: "Certified Logbook Servicing",
          price: "Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/transportation-concept-with-car_23-2148996437.jpg",
          imageAlt: "Logbook icon",
        },
        {
          id: "brakes",
          name: "Precision Mechanical & Brake Repairs",
          price: "Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/animated-screw-nut-still-life_23-2149911048.jpg",
          imageAlt: "Brake pad and spanner icon",
        },
        {
          id: "inspection",
          name: "Pre-Purchase Inspections",
          price: "Quote",
          imageSrc: "http://img.b2bpic.net/free-photo/auto-mechanic-couple-wearing-face-masks-while-talking-car-service-workshop_637285-11559.jpg",
          imageAlt: "Magnifying glass over a car icon",
        },
        {
          id: "ac",
          name: "Air Conditioning Service",
          price: "Quote",
          imageSrc: "http://img.b2bpic.net/free-vector/automotive-logo-template_23-2150529631.jpg",
          imageAlt: "Snowflake icon",
        },
      ]}
      title="Our Premium Automotive Services"
      description="Independent Car Specialists offers a comprehensive range of services designed to keep your high-end vehicle performing flawlessly. Experience the difference of expert care."
      tagAnimation="blur-reveal"
      buttonAnimation="blur-reveal"
    />
  </div>

  <div id="why-choose-us" data-section="why-choose-us">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Why Independent Car Specialists?"
      description="Choosing ICS means choosing a partner dedicated to your vehicle's longevity and performance. We stand apart from the rest."
      tagAnimation="blur-reveal"
      buttonAnimation="blur-reveal"
      accordionItems={[
        {
          id: "alternative",
          title: "The Premium Dealership Alternative",
          content: "Enjoy the highest standard of service and expertise for your premium vehicle, without the exorbitant costs and impersonal experience often found at official dealerships. We offer a true bespoke experience.",
        },
        {
          id: "craftsmanship",
          title: "Unmatched Craftsmanship & Attention to Detail",
          content: "Our mechanics are true artisans, meticulously working on every component with precision and care. We treat every vehicle as if it were our own, ensuring flawless results and lasting repairs.",
        },
        {
          id: "guarantee",
          title: "Comprehensive Warranty & Support",
          content: "All our services and repairs come with a solid warranty, giving you complete peace of mind. Our dedicated support team is always ready to assist you with any questions or concerns. Your satisfaction is our guarantee.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-measuring-wood-medium-shot_23-2148966864.jpg"
      imageAlt="Sleek and clean workshop interior showcasing organized tools and equipment"
      mediaAnimation="opacity"
      mediaPosition="right"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "David L.",
          role: "CEO, Tech Solutions",
          company: "Google Reviews",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-millennial-man-looking-camera-cafe-headshot-portrait_1163-5163.jpg",
          imageAlt: "Client David L.",
        },
        {
          id: "2",
          name: "Sarah J.",
          role: "Entrepreneur",
          company: "Google Reviews",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-professional-business-woman-smiling-outdoor_1391-4.jpg",
          imageAlt: "Client Sarah J.",
        },
        {
          id: "3",
          name: "Michael T.",
          role: "Automotive Engineer",
          company: "Google Reviews",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-business-woman-posing-outdoors_23-2148603030.jpg",
          imageAlt: "Client Michael T.",
        },
        {
          id: "4",
          name: "Emily R.",
          role: "Investment Manager",
          company: "Google Reviews",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-business-woman_23-2148603029.jpg",
          imageAlt: "Client Emily R.",
        },
        {
          id: "5",
          name: "James P.",
          role: "Architect",
          company: "Google Reviews",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/african-student-passed-exams-having-fun-with-university-mates-international-office-workers-discussing-about-new-company-goals_197531-3749.jpg",
          imageAlt: "Client James P.",
        },
        {
          id: "6",
          name: "Olivia M.",
          role: "Marketing Director",
          company: "Google Reviews",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-attractive-african-american-man-cafe-fashion-shooting-paris_1321-3436.jpg",
          imageAlt: "Client Olivia M.",
        },
      ]}
      title="What Our Driven Clients Say"
      description="Hear directly from premium and enthusiast car owners who trust ICS for their vehicle's care."
      tagAnimation="blur-reveal"
      buttonAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Schedule Your Specialist Appointment"
      description="Ready to experience precision engineering for your vehicle? Contact Independent Car Specialists today to book your service. We look forward to exceeding your expectations."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number (Optional)",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your vehicle and service needs...",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/man-is-man-working-laptop-testing-mobile-devices_146671-18678.jpg"
      imageAlt="Modern auto service reception area with a clean desk"
      mediaAnimation="opacity"
      mediaPosition="right"
      buttonText="Book Appointment"
      onSubmit={(data) => console.log(data)}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3EY91xA1mTxMuTtKQRfeWQqBY4t/uploaded-1780345933496-czud0u9m.jpg"
      logoAlt="Independent Car Specialists ICS logo"
      logoText="Independent Car Specialists ICS"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com/independentcarspecialists",
            },
            {
              label: "Facebook",
              href: "https://facebook.com/independentcarspecialists",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Independent Car Specialists ICS. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
