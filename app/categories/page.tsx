'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const categories = [
  {
    id: 'corporate',
    name: 'Corporate Complaints',
    description: 'Report misleading marketing practices, unfair business conduct, or corporate misconduct.',
    icon: '🏢',
    details: ['False advertising', 'Unfair contracts', 'Monopoly practices', 'Labor violations'],
    color: 'border-blue-200 bg-blue-50',
  },
  {
    id: 'consumer',
    name: 'Consumer Issues',
    description: 'Report defective products, poor quality, or inadequate customer service.',
    icon: '🛍️',
    details: ['Defective products', 'Poor quality', 'Service issues', 'Warranty problems'],
    color: 'border-amber-200 bg-amber-50',
  },
  {
    id: 'influencer',
    name: 'Influencer Complaints',
    description: 'Report fake endorsements, misleading promotions, or influencer fraud.',
    icon: '📱',
    details: ['Fake endorsements', 'Misleading ads', 'False claims', 'Scam promotions'],
    color: 'border-pink-200 bg-pink-50',
  },
  {
    id: 'digital',
    name: 'Digital Concerns',
    description: 'Report online scams, privacy violations, data breaches, or cyber fraud.',
    icon: '💻',
    details: ['Online scams', 'Privacy issues', 'Data breaches', 'Cyber fraud'],
    color: 'border-purple-200 bg-purple-50',
  },
];

export default function CategoriesPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex-1 px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Select Complaint Category</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the category that best describes your complaint. This helps us route your case to the right team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat) => (
              <Link key={cat.id} href={`/report?category=${cat.id}`}>
                <Card className={`h-full p-8 border-2 cursor-pointer transition-all hover:shadow-xl hover:scale-105 ${cat.color}`}>
                  <div className="text-5xl mb-4">{cat.icon}</div>
                  <h2 className="text-2xl font-bold text-foreground mb-3">{cat.name}</h2>
                  <p className="text-muted-foreground mb-6">{cat.description}</p>

                  <div className="mb-6">
                    <p className="text-sm font-semibold text-foreground mb-3">Common issues:</p>
                    <ul className="space-y-2">
                      {cat.details.map((detail, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full">
                    Report {cat.name.split(' ')[0]}
                  </Button>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
