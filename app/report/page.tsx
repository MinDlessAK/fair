'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useComplaints, type ComplaintCategory, type ReportType } from '@/contexts/ComplaintsContext';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AlertCircle, Star, CheckCircle } from 'lucide-react';

export default function ReportPage() {
  const { user } = useAuth();
  const { addComplaint } = useComplaints();
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category') as ComplaintCategory | null;

  const [formData, setFormData] = useState({
    category: categoryParam || ('corporate' as ComplaintCategory),
    targetBrand: '',
    title: '',
    description: '',
    rating: 0,
    location: '',
    reportTypes: [] as ReportType[],
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!formData.targetBrand.trim() || !formData.title.trim() || !formData.description.trim()) {
        throw new Error('Please fill in all required fields');
      }
      if (formData.rating === 0) {
        throw new Error('Please select a rating');
      }
      if (formData.reportTypes.length === 0) {
        throw new Error('Please select at least one report type');
      }

      addComplaint({
        userId: user.id,
        category: formData.category,
        title: formData.title,
        description: formData.description,
        targetBrand: formData.targetBrand,
        rating: formData.rating,
        attachments: [],
        location: formData.location,
        status: 'pending',
        reportTypes: formData.reportTypes,
      });

      setSubmitted(true);
      setTimeout(() => {
        router.push('/complaints');
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4">
          <Card className="w-full max-w-md p-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Complaint Submitted!</h2>
            <p className="text-muted-foreground mb-6">
              Your complaint has been successfully submitted. You'll be redirected to your dashboard to track its status.
            </p>
            <Link href="/complaints">
              <Button className="w-full">Go to Dashboard</Button>
            </Link>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  const categoryLabels: Record<ComplaintCategory, string> = {
    corporate: 'Corporate Complaints',
    consumer: 'Consumer Issues',
    influencer: 'Influencer Complaints',
    digital: 'Digital Concerns',
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex-1 px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <Link href="/categories" className="text-primary hover:underline text-sm font-semibold mb-4 inline-block">
              ← Back to Categories
            </Link>
            <h1 className="text-4xl font-bold text-foreground mb-2">Report {categoryLabels[formData.category]}</h1>
            <p className="text-muted-foreground">
              Provide detailed information about your complaint so we can help resolve it quickly.
            </p>
          </div>

          <Card className="p-8">
            {error && (
              <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Target Brand */}
              <div>
                <Label htmlFor="targetBrand">Brand/Company/Influencer Name *</Label>
                <Input
                  id="targetBrand"
                  placeholder="Enter the name"
                  value={formData.targetBrand}
                  onChange={(e) => setFormData({ ...formData, targetBrand: e.target.value })}
                  disabled={isLoading}
                />
              </div>

              {/* Title */}
              <div>
                <Label htmlFor="title">Complaint Title *</Label>
                <Input
                  id="title"
                  placeholder="Brief summary of your complaint"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  disabled={isLoading}
                />
              </div>

              {/* Rating */}
              <div>
                <Label>Severity Rating *</Label>
                <div className="flex gap-2 mt-2">
                  {[1, 2, 3, 4, 5].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setFormData({ ...formData, rating: rate })}
                      className="transition-transform hover:scale-110"
                      disabled={isLoading}
                    >
                      <Star
                        className={`w-8 h-8 ${
                          rate <= formData.rating
                            ? 'fill-accent text-accent'
                            : 'text-muted-foreground'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {formData.rating === 0
                    ? 'Select severity'
                    : `${formData.rating} star${formData.rating !== 1 ? 's' : ''}`}
                </p>
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description">Detailed Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the complaint in detail. Include what happened, when, and how it affected you."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  disabled={isLoading}
                  rows={6}
                />
              </div>

              {/* Location */}
              <div>
                <Label htmlFor="location">Location (optional)</Label>
                <Input
                  id="location"
                  placeholder="City, State"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  disabled={isLoading}
                />
              </div>

              {/* Report Types */}
              <div>
                <Label>Report Type *</Label>
                <div className="space-y-3 mt-3">
                  {[
                    { value: 'support' as ReportType, label: 'Send to Customer Support' },
                    { value: 'brand' as ReportType, label: 'Send to Brand/Company' },
                    { value: 'police' as ReportType, label: 'Forward to Authorities' },
                  ].map((type) => (
                    <label key={type.value} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.reportTypes.includes(type.value)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData({
                              ...formData,
                              reportTypes: [...formData.reportTypes, type.value],
                            });
                          } else {
                            setFormData({
                              ...formData,
                              reportTypes: formData.reportTypes.filter((t) => t !== type.value),
                            });
                          }
                        }}
                        disabled={isLoading}
                        className="w-4 h-4 rounded"
                      />
                      <span className="text-foreground">{type.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <Button type="submit" className="flex-1" disabled={isLoading}>
                  {isLoading ? 'Submitting...' : 'Submit Complaint'}
                </Button>
                <Link href="/categories" className="flex-1">
                  <Button variant="outline" className="w-full" disabled={isLoading}>
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
