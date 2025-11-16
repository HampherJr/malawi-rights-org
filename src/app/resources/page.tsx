"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Download, FileText, BookOpen, Scale, Users, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ResourcesPage() {
  const resources = [
    {
      category: "Know Your Rights",
      icon: Scale,
      color: "amber",
      items: [
        { title: "Workers' Rights Guide", format: "PDF", size: "2.4 MB", description: "Comprehensive guide to employment rights in Malawi" },
        { title: "Women's Rights Handbook", format: "PDF", size: "1.8 MB", description: "Understanding legal protections for women" },
        { title: "Land Rights Information", format: "PDF", size: "1.5 MB", description: "Your rights regarding land ownership and inheritance" },
        { title: "Disability Rights Charter", format: "PDF", size: "900 KB", description: "Rights and protections for persons with disabilities" },
      ]
    },
    {
      category: "Legal Resources",
      icon: FileText,
      color: "slate",
      items: [
        { title: "How to Access Legal Aid", format: "PDF", size: "1.2 MB", description: "Step-by-step guide to getting free legal assistance" },
        { title: "Court Procedures Simplified", format: "PDF", size: "2.1 MB", description: "Understanding the legal system in Malawi" },
        { title: "Sample Legal Documents", format: "PDF", size: "3.5 MB", description: "Templates for common legal forms and applications" },
        { title: "Legal Glossary", format: "PDF", size: "800 KB", description: "Common legal terms explained in simple language" },
      ]
    },
    {
      category: "Community Resources",
      icon: Users,
      color: "amber",
      items: [
        { title: "Community Advocacy Toolkit", format: "PDF", size: "4.2 MB", description: "Tools for organizing and advocating for change" },
        { title: "Child Protection Guidelines", format: "PDF", size: "1.6 MB", description: "Protecting children from abuse and exploitation" },
        { title: "Economic Empowerment Guide", format: "PDF", size: "2.8 MB", description: "Starting and growing small businesses" },
        { title: "Health Rights Manual", format: "PDF", size: "1.9 MB", description: "Your rights to healthcare services" },
      ]
    },
    {
      category: "Reports & Publications",
      icon: BookOpen,
      color: "slate",
      items: [
        { title: "Annual Report 2024", format: "PDF", size: "5.6 MB", description: "Our impact and activities throughout the year" },
        { title: "Human Rights Situation Report", format: "PDF", size: "3.2 MB", description: "Current state of human rights in Malawi" },
        { title: "Research: Access to Justice", format: "PDF", size: "4.8 MB", description: "Study on barriers to legal representation" },
        { title: "Policy Brief: Child Marriage", format: "PDF", size: "1.1 MB", description: "Recommendations for strengthening laws" },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-amber-600" />
              <span className="font-bold text-xl text-slate-900">Rights for All Malawi</span>
            </Link>
            <Link href="/">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-amber-50 to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold text-slate-900 mb-6">Resources</h1>
            <p className="text-xl text-slate-600">
              Free downloadable materials to help you understand and protect your rights.
              All resources are available in English and Chichewa.
            </p>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {resources.map((category, idx) => {
              const IconComponent = category.icon;
              return (
                <div key={idx}>
                  <div className="flex items-center space-x-3 mb-8">
                    <div className={`w-12 h-12 rounded-lg bg-${category.color}-100 flex items-center justify-center`}>
                      <IconComponent className={`h-6 w-6 text-${category.color}-600`} />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900">{category.category}</h2>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    {category.items.map((item, itemIdx) => (
                      <Card key={itemIdx} className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <CardTitle className="text-lg mb-2">{item.title}</CardTitle>
                              <CardDescription>{item.description}</CardDescription>
                            </div>
                            <FileText className="h-8 w-8 text-slate-400 flex-shrink-0 ml-4" />
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-slate-500">
                              <span className="font-medium">{item.format}</span>
                              <span>•</span>
                              <span>{item.size}</span>
                            </div>
                            <Button size="sm">
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-amber-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Need More Help?</h2>
          <p className="text-xl text-amber-100 mb-8">
            Our team is here to assist you with any questions about your rights or our services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#contact">
              <Button size="lg" className="bg-white text-amber-600 hover:bg-slate-100">
                Contact Us
              </Button>
            </Link>
            <Link href="/donate">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Support Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Heart className="h-8 w-8 text-amber-600" />
              <span className="font-bold text-lg">Rights for All Malawi</span>
            </div>
            <p className="text-slate-400">
              Empowering vulnerable communities through justice, education, and advocacy.
            </p>
            <div className="border-t border-slate-800 mt-8 pt-8 text-slate-400">
              <p>&copy; 2025 Rights for All Malawi. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
