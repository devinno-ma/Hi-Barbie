"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Sparkles, Star, Award, Users } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const team = [
    {
      name: "Sara El Haffid",
      role: "Nail Artistry Specialist",
      bio: "With extensive experience, Sara crafts timeless nail designs that captivate.",
      image: "/woman-portrait.png",
    },
    {
      name: "Laila Bourid",
      role: "Lash Extension Expert",
      bio: "Expert in creating stunning looks tailored for every occasion.",
      image: "/woman-portrait.png",
    },
    {
      name: "Youssef Benali",
      role: "Makeup Artist",
      bio: "Passionate for innovative nail techniques that highlight natural beauty.",
      image: "/woman-portrait.png",
    },
    {
      name: "Karimi Aziz",
      role: "Beauty Consultant",
      bio: "Skilled in customizing operations and creating exceptional client experiences.",
      image: "/woman-portrait.png",
    },
  ]

  const testimonials = [
    {
      text: "The team transformed my nails and lashes beautifully, and the makeup was flawless—truly a luxurious experience!",
      author: "Sara M.",
      role: "Fashion Blogger",
    },
    {
      text: "Every visit feels like a pampering session. Their attention to detail is unmatched and always leaves me glowing.",
      author: "Nadia K.",
      role: "Event Coordinator",
    },
    {
      text: "Professionalism and care define HiBarbie. My lashes and nails have never looked better, thanks to their skilled team.",
      author: "Leila K.",
      role: "Event Planner",
    },
    {
      text: "From start to finish, the service was impeccable—boosting my confidence with every detail perfected.",
      author: "Hasan T.",
      role: "Photographer",
    },
  ]

  const stats = [
    { icon: Users, label: "Happy Clients", value: "500+" },
    { icon: Award, label: "Years Experience", value: "10+" },
    { icon: Star, label: "5-Star Reviews", value: "98%" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section
        className="relative overflow-hidden pt-32 pb-16 md:pt-10 md:pb-10 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(/luxury-beauty-salon-treatment.jpg)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/70 via-pink-medium/60 to-pink-light/50" />

        {/* Animated background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-pink-lightest via-pink-lighter to-transparent rounded-full blur-3xl opacity-60 animate-float" />
        <div
          className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-pink-light via-pink-lighter to-transparent rounded-full blur-3xl opacity-40 animate-float"
          style={{ animationDelay: "2s" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-pink-lightest rounded-full border border-pink-light/50 animate-fade-in">
              <Sparkles size={18} className="animate-shimmer text-background" />
              <span className="text-sm font-medium font-serif text-background">Our Story</span>
            </div>

            {/* Headline */}
            <h1 className="luxury-text text-5xl md:text-6xl lg:text-7xl leading-tight text-white">
              Discover Your
              <span className="block text-secondary">Radiance</span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed font-light">
              At HiBarbie, we are dedicated to empowering confidence through beauty. Our mission is to provide expert
              nail, lash, and makeup services that elevate your style while embracing elegance and personalized care.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
              <img src="/beauty-salon-professional-makeup.jpg" alt="Our salon" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Beauty Services That Elevate Your Confidence
              </h2>
              <p className="text-lg text-muted-foreground">
                Meet the skilled professionals dedicated to enhancing your style and beauty.
              </p>
              <p className="text-muted-foreground">
                At HiBarbie, we believe that beauty is more than just appearance—it's about feeling confident and
                empowered. Our team of expert professionals is committed to providing personalized services that bring
                out your best self.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <stat.icon size={32} className="text-primary mx-auto mb-2" />
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-secondary/50 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Beauty Services That Elevate Your Confidence
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Meet the skilled professionals dedicated to enhancing your style and beauty.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden bg-muted">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-sm text-primary font-semibold mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Expert Beauty Care Tailored Just for You
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover heartfelt testimonials from our clients sharing their joy and confidence gained through our
              expert beauty treatments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-card rounded-2xl p-8 shadow-lg">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Experience HiBarbie?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Book your appointment today and discover the HiBarbie difference.
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary-foreground text-primary rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105"
          >
            Book Now
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
