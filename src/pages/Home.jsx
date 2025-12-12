import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Search,
  MapPin,
  Shield,
  DollarSign,
  Clock,
  Star,
  CheckCircle,
  Users,
  ParkingCircle,
  ArrowRight,
  Zap,
  Award,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`${createPageUrl("Browse")}${searchQuery ? `?search=${searchQuery}` : ''}`);
  };

  const features = [
    {
      icon: Shield,
      title: "$1M Insurance",
      description: "Every booking protected with comprehensive coverage",
      color: "from-blue-500 via-purple-500 to-blue-600",
      glow: "shadow-[0_0_30px_rgba(59,130,246,0.5)]"
    },
    {
      icon: DollarSign,
      title: "Save 70%",
      description: "Best prices guaranteed, no hidden fees",
      color: "from-green-500 via-emerald-500 to-green-600",
      glow: "shadow-[0_0_30px_rgba(34,197,94,0.5)]"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock emergency assistance",
      color: "from-purple-500 via-pink-500 to-purple-600",
      glow: "shadow-[0_0_30px_rgba(168,85,247,0.5)]"
    },
    {
      icon: Sparkles,
      title: "Instant Book",
      description: "Reserve in seconds with real-time confirmation",
      color: "from-cyan-500 via-teal-500 to-cyan-600",
      glow: "shadow-[0_0_30px_rgba(6,182,212,0.5)]"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Parking Spaces", icon: ParkingCircle },
    { number: "50,000+", label: "Happy Customers", icon: Users },
    { number: "4.9/5", label: "Average Rating", icon: Star },
    { number: "100+", label: "Cities", icon: MapPin }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section with Glow Effects */}
      <div className="relative overflow-hidden">
        {/* Gradient Glow Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-500/30 rounded-full blur-[120px]" />
          <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[100px]" />
        </div>

        {/* Vertical Glow Line (like huly.io) */}
        <div className="absolute top-0 right-1/3 w-[2px] h-full bg-gradient-to-b from-transparent via-blue-400 to-transparent opacity-50" />
        <div className="absolute top-0 right-1/3 w-[100px] h-full bg-gradient-to-b from-transparent via-blue-400/20 to-transparent blur-xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-32 md:py-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 bg-white/5 backdrop-blur-xl border border-white/10"
            >
              <Award className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-semibold text-gray-300">Trusted by 50,000+ drivers worldwide</span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
              Everything Parking
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                for your journey
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl leading-relaxed">
              Find secure, insured parking spaces from local owners. Book in seconds, park with confidence.
            </p>

            {/* Glowing Search Bar */}
            <form onSubmit={handleSearch} className="mb-8">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
                <div className="relative bg-black/90 backdrop-blur-xl rounded-2xl p-2 border border-white/10">
                  <div className="flex flex-col md:flex-row gap-2">
                    <div className="flex-1 relative">
                      <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <Input
                        placeholder="Where do you need to park?"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-12 h-14 bg-white/5 text-white border-0 text-lg rounded-xl focus:bg-white/10 transition-colors placeholder:text-gray-500"
                      />
                    </div>
                    <Button 
                      type="submit"
                      size="lg"
                      className="h-14 px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 rounded-xl font-semibold text-lg shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:shadow-[0_0_50px_rgba(59,130,246,0.7)] transition-all duration-300"
                    >
                      <Search className="w-5 h-5 mr-2" />
                      Search Now
                    </Button>
                  </div>
                </div>
              </div>
            </form>

            <div className="flex flex-wrap gap-3 text-sm text-gray-400">
              <span>Popular:</span>
              {["New York", "Los Angeles", "Chicago", "Miami"].map((city) => (
                <button
                  key={city}
                  onClick={() => { setSearchQuery(city); }}
                  className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all"
                >
                  {city}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative py-20 border-y border-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-8 h-8 text-blue-400" />
                </div>
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="relative py-32">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px]" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-bold mb-6"
            >
              Why Choose
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                ParkEasy
              </span>
            </motion.h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              The most advanced parking platform with cutting-edge features
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative h-full">
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.color} rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-500`} />
                  <div className="relative h-full bg-black/90 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300">
                    <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 ${feature.glow} group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-32">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 mb-8 shadow-[0_0_50px_rgba(251,191,36,0.5)]">
              <TrendingUp className="w-10 h-10 text-white" />
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Ready to
              <span className="block bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                Transform Parking?
              </span>
            </h2>
            
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Join thousands of drivers and owners revolutionizing urban parking
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate(createPageUrl("Browse"))}
                size="lg"
                className="h-16 px-10 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg font-semibold shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:shadow-[0_0_60px_rgba(59,130,246,0.8)] transition-all duration-300 border-0"
              >
                Find Parking Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                onClick={() => navigate(createPageUrl("AddParkingSpace"))}
                size="lg"
                variant="outline"
                className="h-16 px-10 bg-white/5 hover:bg-white/10 text-white border-white/20 hover:border-white/30 text-lg font-semibold backdrop-blur-xl transition-all duration-300"
              >
                List Your Space
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}