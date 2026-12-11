export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
};

const quote =
  "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!";

export const testimonials: Testimonial[] = [
  {
    name: "Emily",
    role: "Social Media Influencer",
    quote,
    rating: 5,
    avatar: "/images/testimonials/emily.jpg",
  },
  {
    name: "Zin Min Khant",
    role: "Business Owner",
    quote,
    rating: 5,
    avatar: "/images/testimonials/zin-min-khant.jpg",
  },
  {
    name: "Emily",
    role: "Social Media Influencer",
    quote,
    rating: 5,
    avatar: "/images/testimonials/emily.jpg",
  },
  {
    name: "Zin Min Khant",
    role: "Business Owner",
    quote,
    rating: 5,
    avatar: "/images/testimonials/zin-min-khant.jpg",
  },
];