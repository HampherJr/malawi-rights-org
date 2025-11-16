"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Users, Scale, BookOpen, Mail, Phone, MapPin, Award, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-amber-600" />
              <span className="font-bold text-xl text-slate-900">Rights for All Malawi</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-slate-700 hover:text-amber-600 transition-colors font-medium">About</a>
              <a href="#programs" className="text-slate-700 hover:text-amber-600 transition-colors font-medium">Programs</a>
              <a href="#stories" className="text-slate-700 hover:text-amber-600 transition-colors font-medium">Stories</a>
              <a href="#news" className="text-slate-700 hover:text-amber-600 transition-colors font-medium">News</a>
              <a href="/resources" className="text-slate-700 hover:text-amber-600 transition-colors font-medium">Resources</a>
            </div>
            <a href="/donate">
              <Button className="hidden md:block">Donate</Button>
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/50">
          <div className="absolute inset-0 bg-white">
            <div className="flex flex-col h-full">
              <div className="flex justify-between items-center p-6 border-b">
                <div className="flex items-center space-x-2">
                  <Heart className="h-8 w-8 text-amber-600" />
                  <span className="font-bold text-xl text-slate-900">Rights for All Malawi</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="flex-1 p-6 space-y-6">
                <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 hover:text-amber-600 transition-colors font-medium text-xl">About</a>
                <a href="#programs" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 hover:text-amber-600 transition-colors font-medium text-xl">Programs</a>
                <a href="#stories" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 hover:text-amber-600 transition-colors font-medium text-xl">Stories</a>
                <a href="#news" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 hover:text-amber-600 transition-colors font-medium text-xl">News</a>
                <a href="/resources" onClick={() => setMobileMenuOpen(false)} className="block text-slate-700 hover:text-amber-600 transition-colors font-medium text-xl">Resources</a>
              </div>
              <div className="p-6 border-t">
                <a href="/donate" className="block">
                  <Button className="w-full">Donate</Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0">
          <img
            src="https://i.shgcdn.com/adbcbda7-0701-4299-9c5c-e69df63b4764/-/format/auto/-/preview/3000x3000/-/quality/lighter/"
            alt="Malawi landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-slate-900/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Empowering Vulnerable Communities in Malawi
          </h1>
          <p className="text-xl md:text-2xl text-slate-100 mb-8 max-w-2xl mx-auto">
            We stand for justice, dignity, and human rights for all. Together, we create lasting change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg">Support Our Mission</Button>
            <Button size="lg" variant="outline" className="text-lg bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-amber-600">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Mission</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Rights for All Malawi is dedicated to protecting and promoting the fundamental rights
              of vulnerable populations throughout Malawi.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-t-4 border-t-amber-600">
              <CardHeader>
                <Scale className="h-12 w-12 text-amber-600 mb-4" />
                <CardTitle>Justice & Equality</CardTitle>
                <CardDescription>
                  We advocate for fair treatment and equal rights under the law for all Malawians,
                  regardless of background or circumstance.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-t-4 border-t-amber-600">
              <CardHeader>
                <Users className="h-12 w-12 text-amber-600 mb-4" />
                <CardTitle>Community Empowerment</CardTitle>
                <CardDescription>
                  We work directly with communities to build capacity, raise awareness,
                  and create sustainable support systems.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-t-4 border-t-amber-600">
              <CardHeader>
                <BookOpen className="h-12 w-12 text-amber-600 mb-4" />
                <CardTitle>Education & Advocacy</CardTitle>
                <CardDescription>
                  We educate communities about their rights and advocate for policy changes
                  that protect the most vulnerable.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Programs</h2>
            <p className="text-xl text-slate-600">
              Comprehensive initiatives addressing the most pressing human rights challenges
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80"
                  alt="Community program"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Women & Children Protection</CardTitle>
                <CardDescription className="text-base mt-2">
                  Protecting women and children from abuse, exploitation, and discrimination.
                  We provide legal assistance, counseling services, and safe spaces for survivors.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    Legal aid and representation
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    Psychosocial support services
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    Community awareness campaigns
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80"
                  alt="Rural communities"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Economic Rights & Livelihoods</CardTitle>
                <CardDescription className="text-base mt-2">
                  Ensuring access to fair employment, land rights, and economic opportunities
                  for marginalized communities across rural and urban areas.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    Land rights advocacy
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    Skills training programs
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    Microfinance initiatives
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center">
                <Scale className="h-24 w-24 text-amber-600" />
              </div>
              <CardHeader>
                <CardTitle>Access to Justice</CardTitle>
                <CardDescription className="text-base mt-2">
                  Bridging the justice gap by providing free legal services and education
                  to those who cannot afford representation.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    Free legal consultations
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    Court representation
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    Rights education workshops
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-50 flex items-center justify-center">
                <Users className="h-24 w-24 text-amber-600" />
              </div>
              <CardHeader>
                <CardTitle>Disability Rights</CardTitle>
                <CardDescription className="text-base mt-2">
                  Promoting inclusion and accessibility for persons with disabilities,
                  ensuring equal participation in all aspects of society.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    Accessibility advocacy
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    Employment support
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-600 mr-2">•</span>
                    Community integration programs
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20 bg-amber-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Impact</h2>
            <p className="text-xl text-amber-100">
              Real change for real people across Malawi
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <Award className="h-12 w-12 mx-auto mb-4" />
              <div className="text-5xl font-bold mb-2">15,000+</div>
              <div className="text-amber-100 text-lg">People Served</div>
            </div>
            <div className="text-center">
              <Users className="h-12 w-12 mx-auto mb-4" />
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-amber-100 text-lg">Legal Cases Won</div>
            </div>
            <div className="text-center">
              <BookOpen className="h-12 w-12 mx-auto mb-4" />
              <div className="text-5xl font-bold mb-2">200+</div>
              <div className="text-amber-100 text-lg">Community Workshops</div>
            </div>
            <div className="text-center">
              <MapPin className="h-12 w-12 mx-auto mb-4" />
              <div className="text-5xl font-bold mb-2">25</div>
              <div className="text-amber-100 text-lg">Districts Reached</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stories/Testimonials Section */}
      <section id="stories" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Stories of Change</h2>
            <p className="text-xl text-slate-600">
              Real voices from the communities we serve
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center">
                    <Users className="h-8 w-8 text-amber-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Grace M.</CardTitle>
                    <p className="text-sm text-slate-500">Lilongwe District</p>
                  </div>
                </div>
                <CardDescription className="text-base leading-relaxed">
                  "After facing discrimination at work, Rights for All Malawi helped me understand my rights
                  and provided free legal support. Today, I have my job back and am training others in my
                  community about workers' rights."
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center">
                    <Heart className="h-8 w-8 text-amber-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Chifundo P.</CardTitle>
                    <p className="text-sm text-slate-500">Mzuzu District</p>
                  </div>
                </div>
                <CardDescription className="text-base leading-relaxed">
                  "As a survivor of abuse, I found safety and hope through their counseling services.
                  The organization not only protected me but helped me rebuild my life. I now volunteer
                  to help other women find their voice."
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center">
                    <Scale className="h-8 w-8 text-amber-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">James K.</CardTitle>
                    <p className="text-sm text-slate-500">Blantyre District</p>
                  </div>
                </div>
                <CardDescription className="text-base leading-relaxed">
                  "Living with a disability, I faced constant barriers to employment. Through their
                  accessibility advocacy and skills training, I now run my own small business and
                  employ three others from my community."
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Latest News & Updates</h2>
            <p className="text-xl text-slate-600">
              Stay informed about our campaigns and advocacy work
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center p-6">
                <h3 className="text-2xl font-bold text-white text-center">
                  New Legal Aid Clinic Opens in Northern Region
                </h3>
              </div>
              <CardHeader>
                <div className="text-sm text-slate-500 mb-2">November 10, 2025</div>
                <CardDescription className="text-base">
                  We're excited to announce the opening of our fifth legal aid clinic,
                  now serving communities in Mzimba and Rumphi districts. Free consultations
                  available every Tuesday and Thursday.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="link" className="p-0">Read more →</Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center p-6">
                <h3 className="text-2xl font-bold text-white text-center">
                  Advocacy Campaign: End Child Marriage Now
                </h3>
              </div>
              <CardHeader>
                <div className="text-sm text-slate-500 mb-2">November 5, 2025</div>
                <CardDescription className="text-base">
                  Join our nationwide campaign to strengthen laws protecting children from early marriage.
                  We're calling for increased penalties and better enforcement mechanisms.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="link" className="p-0">Read more →</Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-amber-600 to-orange-600 flex items-center justify-center p-6">
                <h3 className="text-2xl font-bold text-white text-center">
                  500 Women Trained in Economic Rights
                </h3>
              </div>
              <CardHeader>
                <div className="text-sm text-slate-500 mb-2">October 28, 2025</div>
                <CardDescription className="text-base">
                  Our recent workshop series reached 500 women across 10 districts, providing training
                  on land rights, business registration, and access to credit facilities.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="link" className="p-0">Read more →</Button>
              </CardContent>
            </Card>
          </div>
          <div className="text-center mt-12">
            <Button size="lg" variant="outline">View All News</Button>
          </div>
        </div>
      </section>

      {/* Get Involved Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Get Involved</h2>
            <p className="text-xl text-slate-600">
              Join us in creating a more just and equitable Malawi
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-xl transition-shadow">
              <CardHeader>
                <Heart className="h-16 w-16 text-amber-600 mx-auto mb-4" />
                <CardTitle>Donate</CardTitle>
                <CardDescription className="text-base">
                  Your financial support helps us reach more vulnerable communities
                  and provide essential services.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a href="/donate">
                  <Button className="w-full" size="lg">Make a Donation</Button>
                </a>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow">
              <CardHeader>
                <Users className="h-16 w-16 text-amber-600 mx-auto mb-4" />
                <CardTitle>Volunteer</CardTitle>
                <CardDescription className="text-base">
                  Share your skills and time to support our programs and
                  make a direct impact in communities.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" size="lg" variant="outline">Volunteer With Us</Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-xl transition-shadow">
              <CardHeader>
                <BookOpen className="h-16 w-16 text-amber-600 mx-auto mb-4" />
                <CardTitle>Partner</CardTitle>
                <CardDescription className="text-base">
                  Collaborate with us as an organization to amplify our
                  collective impact on human rights.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" size="lg" variant="outline">Become a Partner</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Contact Us</h2>
              <p className="text-lg text-slate-600 mb-8">
                Have questions or want to learn more about our work?
                We'd love to hear from you.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-amber-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Address</h3>
                    <p className="text-slate-600">
                      Capital City Centre<br />
                      Lilongwe, Malawi
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-amber-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Phone</h3>
                    <p className="text-slate-600">+265 1 234 5678</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-amber-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Email</h3>
                    <p className="text-slate-600">info@rightsforallmalawi.org</p>
                  </div>
                </div>
              </div>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Send a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                      placeholder="How can we help?"
                    />
                  </div>
                  <Button type="submit" className="w-full" size="lg">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="h-8 w-8 text-amber-600" />
                <span className="font-bold text-lg">Rights for All Malawi</span>
              </div>
              <p className="text-slate-400">
                Empowering vulnerable communities through justice, education, and advocacy.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#about" className="hover:text-amber-600 transition-colors">About Us</a></li>
                <li><a href="#programs" className="hover:text-amber-600 transition-colors">Our Programs</a></li>
                <li><a href="#stories" className="hover:text-amber-600 transition-colors">Stories</a></li>
                <li><a href="#news" className="hover:text-amber-600 transition-colors">News</a></li>
                <li><a href="/resources" className="hover:text-amber-600 transition-colors">Resources</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Programs</h3>
              <ul className="space-y-2 text-slate-400">
                <li>Women & Children Protection</li>
                <li>Economic Rights</li>
                <li>Access to Justice</li>
                <li>Disability Rights</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Get Involved</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="/donate" className="hover:text-amber-600 transition-colors">Donate</a></li>
                <li><a href="#contact" className="hover:text-amber-600 transition-colors">Volunteer</a></li>
                <li><a href="#contact" className="hover:text-amber-600 transition-colors">Partner With Us</a></li>
                <li><a href="#news" className="hover:text-amber-600 transition-colors">News & Updates</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2025 Rights for All Malawi. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
