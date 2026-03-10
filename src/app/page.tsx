"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroCarouselLogo from "@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo";
import InlineImageSplitTextAbout from "@/components/sections/about/InlineImageSplitTextAbout";
import FeatureCardOne from "@/components/sections/feature/FeatureCardOne";
import FeatureCardMedia from "@/components/sections/feature/FeatureCardMedia";
import TestimonialCardFive from "@/components/sections/testimonial/TestimonialCardFive";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterCard from "@/components/sections/footer/FooterCard";
import { Phone, MapPin, Mail } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="none"
      cardStyle="solid"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="solid"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          navItems={[
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Membership", id: "membership" },
          ]}
          brandName="Levo Gym"
          button={{ text: "Book Now", href: "contact" }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCarouselLogo
          logoText="LEVO GYM"
          description="Premium Fitness & Rehabilitation Center in Kuwait City. Expert Coaching • Professional Equipment • Complete Wellness Solutions"
          buttons={[
            { text: "Book Appointment", href: "contact" },
            { text: "Learn More", href: "about" },
          ]}
          slides={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-sport-equipment-device_23-2149177959.jpg?_wi=1",              imageAlt: "Levo Gym Main Facility with Professional Equipment"},
            {
              imageSrc: "http://img.b2bpic.net/free-photo/patient-doing-physical-rehabilitation-helped-by-therapists_23-2149227837.jpg?_wi=1",              imageAlt: "Personal Training Session at Levo Gym"},
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-woman-showing-wrist-watch-her-friends-gym_23-2147949630.jpg?_wi=1",              imageAlt: "Group Training Community at Levo Gym"},
          ]}
          autoplayDelay={4000}
          showDimOverlay={true}
        />
      </div>

      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "Excellence in Fitness & " },
            { type: "text", content: "Rehabilitation" },
          ]}
          useInvertedBackground={false}
          buttons={[
            { text: "Explore Services", href: "services" },
            { text: "Contact Us", href: "contact" },
          ]}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardOne
          title="Our Services"
          description="Comprehensive fitness and rehabilitation solutions tailored to your wellness goals"
          tag="Services"
          features={[
            {
              title: "Personal Training",              description: "One-on-one coaching with experienced trainers. Customized workout programs designed specifically for your fitness goals and abilities.",              imageSrc: "http://img.b2bpic.net/free-photo/achievement-muscle-gym-man-active_1139-707.jpg?_wi=1",              imageAlt: "Professional Personal Training Session",              button: { text: "Learn More", href: "contact" },
            },
            {
              title: "Physiotherapy",              description: "Expert rehabilitation and therapeutic services. We specialize in sports injury recovery and comprehensive rehabilitation programs.",              imageSrc: "http://img.b2bpic.net/free-photo/doctor-talking-old-patient-doing-physical-exercise-recover_482257-26985.jpg?_wi=1",              imageAlt: "Physiotherapy Rehabilitation Treatment",              button: { text: "Book Session", href: "contact" },
            },
            {
              title: "State-of-the-Art Equipment",              description: "Premium Technogym equipment and professional-grade machinery. Access to the latest fitness technology and tools for optimal results.",              imageSrc: "http://img.b2bpic.net/free-photo/attractive-sports-girl-performs-exercises-hips-buttocks-healthy-lifestyle_78826-3061.jpg?_wi=1",              imageAlt: "Professional Gym Equipment Facility",              button: { text: "View Gallery", href: "#gallery" },
            },
            {
              title: "Group Classes",              description: "Dynamic group training sessions led by certified instructors. Build community while achieving your fitness goals in an energetic environment.",              imageSrc: "http://img.b2bpic.net/free-photo/front-view-female-runners-being-victorious_23-2149044629.jpg?_wi=1",              imageAlt: "Group Fitness Class Activity",              button: { text: "Schedule Class", href: "contact" },
            },
          ]}
          gridVariant="two-columns-alternating-heights"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="facilities" data-section="facilities">
        <FeatureCardMedia
          title="Explore Our Facilities"
          description="Walk through Levo Gym and discover why we're Kuwait's premier fitness destination"
          features={[
            {
              id: "1",              title: "Strength Training Zone",              description: "Complete weight training area with dumbbells, barbells, and modern equipment for all fitness levels",              tag: "Facility",              imageSrc: "http://img.b2bpic.net/free-photo/attractive-sports-girl-performs-exercises-hips-buttocks-healthy-lifestyle_78826-3061.jpg?_wi=2"},
            {
              id: "2",              title: "Cardio Equipment",              description: "Modern cardio machines including treadmills, ellipticals, and stationary bikes with entertainment systems",              tag: "Facility",              imageSrc: "http://img.b2bpic.net/free-photo/patient-doing-physical-rehabilitation-helped-by-therapists_23-2149227837.jpg?_wi=2"},
            {
              id: "3",              title: "Rehabilitation Suite",              description: "Dedicated space for physical therapy and rehabilitation with specialized equipment and professional therapists",              tag: "Facility",              imageSrc: "http://img.b2bpic.net/free-photo/doctor-talking-old-patient-doing-physical-exercise-recover_482257-26985.jpg?_wi=2"},
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="What Our Members Say"
          description="Real experiences from our satisfied gym members and rehabilitation clients"
          tag="Testimonials"
          testimonials={[
            {
              id: "1",              name: "Khaled Aljeeran, Local Guide",              date: "Date: 1 year ago",              title: "Great gym with amazing personal trainers",              quote: "Great gym with amazing personal trainers. They also offer physiotherapy. Wonderful staff! A truly exceptional experience that keeps me coming back.",              tag: "Member",              avatarSrc: "http://img.b2bpic.net/free-photo/happy-man-sitting-floor-looking-woman-gym_23-2147949623.jpg",              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-sport-equipment-device_23-2149177959.jpg?_wi=2"},
            {
              id: "2",              name: "Abdulwahbb, Verified Reviewer",              date: "Date: 1 year ago",              title: "Best gym in town with incredible atmosphere",              quote: "Best gym in town, wonderful staff and the music is on a another level just like the coaches. The vibe here is unmatched!",              tag: "Member",              avatarSrc: "http://img.b2bpic.net/free-photo/preparing-deadlift-gym_1098-13762.jpg",              imageSrc: "http://img.b2bpic.net/free-photo/young-woman-showing-wrist-watch-her-friends-gym_23-2147949630.jpg?_wi=2"},
            {
              id: "3",              name: "M Alkharji, Local Guide",              date: "Date: 1 year ago",              title: "The atmosphere and vibes are incredible",              quote: "The atmosphere and vibes are incredible, and the coaches are outstanding! You'll love it here. This is where serious fitness happens.",              tag: "Member",              avatarSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-fitness-woman_171337-6263.jpg",              imageSrc: "http://img.b2bpic.net/free-photo/achievement-muscle-gym-man-active_1139-707.jpg?_wi=2"},
            {
              id: "4",              name: "Hamad Aldahes, Local Guide",              date: "Date: 1 year ago",              title: "Highly experienced and professional staff",              quote: "The staff is highly experienced, the trainers are professional, and the atmosphere is excellent. Levo Gym sets the standard for fitness in Kuwait.",              tag: "Member",              avatarSrc: "http://img.b2bpic.net/free-photo/people-high-fiving-each-other-while-training-outdoors_23-2150765053.jpg",              imageSrc: "http://img.b2bpic.net/free-photo/attractive-sports-girl-performs-exercises-hips-buttocks-healthy-lifestyle_78826-3061.jpg?_wi=3"},
            {
              id: "5",              name: "Djordje Milojevic, Local Guide",              date: "Date: 1 year ago",              title: "Very professional with unparalleled attention",              quote: "Very professional staff, high-level equipment, unparalleled attention to detail. Every aspect of the gym reflects excellence and dedication to member success.",              tag: "Member",              avatarSrc: "http://img.b2bpic.net/free-photo/sporty-active-woman-with-cheerful-smile-face-checks-results-after-workout-via-smartwatch-dressed-black-cropped-top-wears-headphones-around-neck-being-good-mood-athletic-female-model_273609-60593.jpg",              imageSrc: "http://img.b2bpic.net/free-photo/front-view-female-runners-being-victorious_23-2149044629.jpg?_wi=2"},
            {
              id: "6",              name: "Az AlM, Verified Member",              date: "Date: 1 year ago",              title: "Great atmosphere and community",              quote: "Great atmosphere, great community. The sense of belonging and mutual support here is what makes Levo Gym truly special for all members.",              tag: "Member",              avatarSrc: "http://img.b2bpic.net/free-photo/close-up-fit-women-outdoors_23-2149161232.jpg",              imageSrc: "http://img.b2bpic.net/free-photo/patient-doing-physical-rehabilitation-helped-by-therapists_23-2149227837.jpg?_wi=3"},
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Book Your Free Consultation"
          description="Get in touch with our team to learn about membership options, class schedules, and personalized training programs. We're here to help you start your fitness journey."
          inputs={[
            {
              name: "fullName",              type: "text",              placeholder: "Your Full Name",              required: true,
            },
            {
              name: "email",              type: "email",              placeholder: "Email Address",              required: true,
            },
            {
              name: "phone",              type: "tel",              placeholder: "+965 9415 9699",              required: true,
            },
            {
              name: "preferredService",              type: "text",              placeholder: "Interested Service (Training, Physiotherapy, Membership)",              required: false,
            },
          ]}
          textarea={{
            name: "message",            placeholder: "Tell us about your fitness goals and any questions you have...",            rows: 5,
            required: false,
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/young-adult-doing-indoor-sport-gym_23-2149205554.jpg"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Send Inquiry"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Levo Gym"
          copyrightText="© 2025 Levo Gym & Rehabilitation Center. All rights reserved. | Kuwait City, Ahmad Al Jaber St."
          socialLinks={[
            {
              icon: Phone,
              href: "tel:+96594159699",              ariaLabel: "Call Levo Gym"},
            {
              icon: MapPin,
              href: "https://maps.app.goo.gl/VH3oUEAXytvR8bnC6",              ariaLabel: "View Location on Google Maps"},
            {
              icon: Mail,
              href: "mailto:info@levogym.com",              ariaLabel: "Email Levo Gym"},
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
