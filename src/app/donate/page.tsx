"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, CreditCard, Building2, Smartphone, ArrowLeft, Check, MapPin } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState("");
  const [donationType, setDonationType] = useState<"one-time" | "monthly">("one-time");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "bank" | "mobile">("card");

  const suggestedAmounts = [25, 50, 100, 250, 500];

  const districts = [
    { name: "Balaka", x: 60, y: 70 },
    { name: "Blantyre", x: 55, y: 75 },
    { name: "Chikwawa", x: 45, y: 80 },
    { name: "Chiradzulu", x: 58, y: 73 },
    { name: "Chitipa", x: 40, y: 15 },
    { name: "Dedza", x: 52, y: 55 },
    { name: "Dowa", x: 48, y: 45 },
    { name: "Karonga", x: 42, y: 10 },
    { name: "Kasungu", x: 45, y: 35 },
    { name: "Likoma", x: 70, y: 22 },
    { name: "Lilongwe", x: 50, y: 50 },
    { name: "Machinga", x: 62, y: 68 },
    { name: "Mangochi", x: 65, y: 65 },
    { name: "Mchinji", x: 42, y: 48 },
    { name: "Mulanje", x: 58, y: 78 },
    { name: "Mwanza", x: 50, y: 77 },
    { name: "Mzimba", x: 45, y: 25 },
    { name: "Neno", x: 52, y: 72 },
    { name: "Nkhata Bay", x: 52, y: 22 },
    { name: "Nkhotakota", x: 52, y: 38 },
    { name: "Nsanje", x: 48, y: 85 },
    { name: "Ntcheu", x: 55, y: 60 },
    { name: "Ntchisi", x: 48, y: 42 },
    { name: "Phalombe", x: 60, y: 75 },
    { name: "Rumphi", x: 45, y: 18 },
    { name: "Salima", x: 52, y: 43 },
    { name: "Thyolo", x: 53, y: 76 },
    { name: "Zomba", x: 58, y: 70 }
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
      <section className="pt-32 pb-16 bg-gradient-to-br from-amber-600 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <Heart className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6">Make a Difference Today</h1>
            <p className="text-xl text-amber-100">
              Your donation helps us protect the rights of vulnerable communities across all 25 districts of Malawi
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Donation Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl">Choose Your Contribution</CardTitle>
                  <CardDescription>Every contribution makes a real difference</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Donation Type */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-3">Donation Type</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => setDonationType("one-time")}
                        className={`p-4 border-2 rounded-lg font-medium transition-all ${
                          donationType === "one-time"
                            ? "border-amber-600 bg-amber-50 text-amber-900"
                            : "border-slate-200 hover:border-amber-300"
                        }`}
                      >
                        One-Time Gift
                      </button>
                      <button
                        onClick={() => setDonationType("monthly")}
                        className={`p-4 border-2 rounded-lg font-medium transition-all ${
                          donationType === "monthly"
                            ? "border-amber-600 bg-amber-50 text-amber-900"
                            : "border-slate-200 hover:border-amber-300"
                        }`}
                      >
                        Monthly Donation
                      </button>
                    </div>
                  </div>

                  {/* Amount Selection */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-3">Select Amount (USD)</label>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-4">
                      {suggestedAmounts.map((amount) => (
                        <button
                          key={amount}
                          onClick={() => {
                            setSelectedAmount(amount);
                            setCustomAmount("");
                          }}
                          className={`p-3 border-2 rounded-lg font-semibold transition-all ${
                            selectedAmount === amount
                              ? "border-amber-600 bg-amber-600 text-white"
                              : "border-slate-200 hover:border-amber-300"
                          }`}
                        >
                          ${amount}
                        </button>
                      ))}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Custom Amount</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                        <input
                          type="number"
                          value={customAmount}
                          onChange={(e) => {
                            setCustomAmount(e.target.value);
                            setSelectedAmount(null);
                          }}
                          placeholder="Enter amount"
                          className="w-full pl-8 pr-4 py-3 border-2 border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-3">Payment Method</label>
                    <div className="grid grid-cols-3 gap-4">
                      <button
                        onClick={() => setPaymentMethod("card")}
                        className={`p-4 border-2 rounded-lg transition-all ${
                          paymentMethod === "card"
                            ? "border-amber-600 bg-amber-50"
                            : "border-slate-200 hover:border-amber-300"
                        }`}
                      >
                        <CreditCard className="h-6 w-6 mx-auto mb-2" />
                        <div className="text-sm font-medium">Card</div>
                      </button>
                      <button
                        onClick={() => setPaymentMethod("bank")}
                        className={`p-4 border-2 rounded-lg transition-all ${
                          paymentMethod === "bank"
                            ? "border-amber-600 bg-amber-50"
                            : "border-slate-200 hover:border-amber-300"
                        }`}
                      >
                        <Building2 className="h-6 w-6 mx-auto mb-2" />
                        <div className="text-sm font-medium">Bank</div>
                      </button>
                      <button
                        onClick={() => setPaymentMethod("mobile")}
                        className={`p-4 border-2 rounded-lg transition-all ${
                          paymentMethod === "mobile"
                            ? "border-amber-600 bg-amber-50"
                            : "border-slate-200 hover:border-amber-300"
                        }`}
                      >
                        <Smartphone className="h-6 w-6 mx-auto mb-2" />
                        <div className="text-sm font-medium">Mobile</div>
                      </button>
                    </div>
                  </div>

                  {/* Payment Details */}
                  {paymentMethod === "card" && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Card Number</label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Expiry Date</label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">CVV</label>
                          <input
                            type="text"
                            placeholder="123"
                            className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === "mobile" && (
                    <div className="space-y-4">
                      <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                        <p className="text-sm text-amber-900">
                          We accept Airtel Money and TNM Mpamba. You'll receive payment instructions after submitting.
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Mobile Number</label>
                        <input
                          type="tel"
                          placeholder="+265"
                          className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === "bank" && (
                    <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                      <h3 className="font-semibold text-slate-900 mb-3">Bank Transfer Details</h3>
                      <div className="space-y-2 text-sm text-slate-600">
                        <p><strong>Bank:</strong> Standard Bank Malawi</p>
                        <p><strong>Account Name:</strong> Rights for All Malawi</p>
                        <p><strong>Account Number:</strong> 9100012345678</p>
                        <p><strong>Swift Code:</strong> SBICMWMW</p>
                      </div>
                    </div>
                  )}

                  {/* Personal Information */}
                  <div className="space-y-4 pt-6 border-t">
                    <h3 className="font-semibold text-slate-900">Your Information</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <Button className="w-full" size="lg">
                    Complete Donation
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Impact Summary */}
              <Card className="border-2 border-amber-200 bg-amber-50">
                <CardHeader>
                  <CardTitle>Your Impact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <strong>$25</strong> provides legal consultation for one person
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <strong>$50</strong> funds a community workshop on rights education
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <strong>$100</strong> supports a survivor of abuse for one month
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <strong>$250</strong> provides full legal representation in court
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Districts Map */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-amber-600" />
                    <span>Our Reach</span>
                  </CardTitle>
                  <CardDescription>Serving all 28 districts of Malawi</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative w-full aspect-[3/4] bg-gradient-to-br from-amber-50 to-slate-50 rounded-lg border-2 border-slate-200 overflow-hidden">
                    {/* Simplified Malawi Map Outline */}
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      {/* Lake Malawi */}
                      <path
                        d="M 60 20 Q 65 30 65 45 Q 65 55 62 65 Q 60 70 55 68"
                        fill="#93c5fd"
                        opacity="0.3"
                      />

                      {/* Country Outline */}
                      <path
                        d="M 40 12 L 45 15 L 48 20 L 52 22 L 55 25 L 52 30 L 50 35 L 48 40 L 48 45 L 50 50 L 48 55 L 50 60 L 52 65 L 52 70 L 50 75 L 48 80 L 45 83 L 40 85 L 42 80 L 45 75 L 48 70 L 45 65 L 42 60 L 40 55 L 42 50 L 40 45 L 38 40 L 40 35 L 42 30 L 40 25 L 38 20 L 40 15 Z"
                        fill="none"
                        stroke="#475569"
                        strokeWidth="0.5"
                      />

                      {/* District Markers */}
                      {districts.map((district, idx) => (
                        <g key={idx}>
                          <circle
                            cx={district.x}
                            cy={district.y}
                            r="1.5"
                            fill="#d97706"
                            className="hover:r-2 transition-all cursor-pointer"
                          />
                        </g>
                      ))}
                    </svg>

                    <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-sm p-3 rounded-lg border border-slate-200">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-slate-900">28 Districts</span>
                        <span className="text-amber-600 font-bold">100% Coverage</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Trust Badges */}
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-3 text-sm text-slate-600">
                    <div className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-600" />
                      <span>Registered Non-Profit Organization</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-600" />
                      <span>Tax-Deductible Donations</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-600" />
                      <span>Secure Payment Processing</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-600" />
                      <span>Transparent Financial Reporting</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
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
