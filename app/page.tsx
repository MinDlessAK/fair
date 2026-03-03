'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, AlertCircle, TrendingUp, CheckCircle } from 'lucide-react';

export default function Home() {
  const { user } = useAuth();

  const categories = [
    {
      id: 'corporate',
      name: 'Corporate Complaints',
      description: 'Report misleading practices and unfair business conduct',
      icon: '🏢',
      color: 'bg-blue-50 border-blue-200',
    },
    {
      id: 'consumer',
      name: 'Consumer Issues',
      description: 'Report defective products and poor customer service',
      icon: '🛍️',
      color: 'bg-amber-50 border-amber-200',
    },
    {
      id: 'influencer',
      name: 'Influencer Complaints',
      description: 'Report fake endorsements and misleading promotions',
      icon: '📱',
      color: 'bg-pink-50 border-pink-200',
    },
    {
      id: 'digital',
      name: 'Digital Concerns',
      description: 'Report online scams, privacy issues, and cyber incidents',
      icon: '💻',
      color: 'bg-purple-50 border-purple-200',
    },
  ];

  const stats = [
    { label: 'Total Complaints', value: '2,847', icon: AlertCircle },
    { label: 'Resolved', value: '1,923', icon: CheckCircle },
    { label: 'Pending Review', value: '924', icon: TrendingUp },
    { label: 'Success Rate', value: '67%', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="flex-1 px-4 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary border-0">
                Fair & Transparent
              </Badge>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 leading-tight">
                Your Voice Matters. Report With Confidence.
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                FAIR is a digital complaint portal that helps you report corporate misconduct, consumer issues, influencer fraud, and digital threats. Every complaint is tracked, reviewed, and resolved fairly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                {user ? (
                  <Link href="/categories">
                    <Button size="lg">
                      Report a Complaint
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link href="/auth/signup">
                      <Button size="lg">
                        Get Started
                      </Button>
                    </Link>
                    <Link href="/auth/login">
                      <Button size="lg" variant="outline">
                        Sign In
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl"></div>
                <div className="relative bg-card p-12 rounded-2xl border shadow-lg">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-primary"></div>
                      <div className="h-2 bg-muted rounded w-32"></div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-accent"></div>
                      <div className="h-2 bg-muted rounded w-40"></div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-primary/50"></div>
                      <div className="h-2 bg-muted rounded w-28"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
            {stats.map((stat, idx) => (
              <Card key={idx} className="p-6 text-center">
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </Card>
            ))}
          </div>

          {/* Categories Section */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Report Any Type of Complaint
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose the category that best describes your complaint and get it submitted to the right authorities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat) => (
                <Card
                  key={cat.id}
                  className={`p-6 border-2 cursor-pointer transition-all hover:shadow-lg hover:scale-105 ${cat.color}`}
                >
                  <div className="text-4xl mb-4">{cat.icon}</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{cat.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{cat.description}</p>
                  <Link href={user ? '/categories' : '/auth/login'}>
                    <Button variant="outline" size="sm" className="w-full">
                      Report Now
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          </div>

          {/* Features Section */}
          <div className="bg-card border rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">
              Why Choose FAIR?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Secure & Private</h3>
                <p className="text-muted-foreground">
                  Your personal information is encrypted and protected with the highest security standards.
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Real-Time Tracking</h3>
                <p className="text-muted-foreground">
                  Monitor your complaint status from submission to resolution in real-time.
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Fair Resolution</h3>
                <p className="text-muted-foreground">
                  Every complaint is reviewed fairly by our dedicated team of experts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
