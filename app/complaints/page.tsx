'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useComplaints, type ComplaintStatus, type ComplaintCategory } from '@/contexts/ComplaintsContext';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react';

const statusConfig: Record<ComplaintStatus, { icon: React.ReactNode; color: string; label: string }> = {
  pending: {
    icon: <AlertCircle className="w-4 h-4" />,
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    label: 'Pending',
  },
  under_review: {
    icon: <Clock className="w-4 h-4" />,
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    label: 'Under Review',
  },
  resolved: {
    icon: <CheckCircle className="w-4 h-4" />,
    color: 'bg-green-100 text-green-800 border-green-200',
    label: 'Resolved',
  },
};

const categoryColors: Record<ComplaintCategory, string> = {
  corporate: 'bg-blue-100 text-blue-800',
  consumer: 'bg-amber-100 text-amber-800',
  influencer: 'bg-pink-100 text-pink-800',
  digital: 'bg-purple-100 text-purple-800',
};

export default function ComplaintsPage() {
  const { user } = useAuth();
  const { getUserComplaints } = useComplaints();
  const router = useRouter();
  const [selectedComplaint, setSelectedComplaint] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  const userComplaints = getUserComplaints(user.id);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex-1 px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">My Complaints</h1>
              <p className="text-muted-foreground">
                Track the status of your submitted complaints
              </p>
            </div>
            <Link href="/categories">
              <Button>
                Report New Complaint
              </Button>
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Total Complaints</p>
              <p className="text-3xl font-bold text-foreground">{userComplaints.length}</p>
            </Card>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Pending</p>
              <p className="text-3xl font-bold text-amber-600">
                {userComplaints.filter((c) => c.status === 'pending').length}
              </p>
            </Card>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Under Review</p>
              <p className="text-3xl font-bold text-blue-600">
                {userComplaints.filter((c) => c.status === 'under_review').length}
              </p>
            </Card>
            <Card className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Resolved</p>
              <p className="text-3xl font-bold text-green-600">
                {userComplaints.filter((c) => c.status === 'resolved').length}
              </p>
            </Card>
          </div>

          {/* Complaints List */}
          {userComplaints.length === 0 ? (
            <Card className="p-12 text-center">
              <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h2 className="text-2xl font-bold text-foreground mb-2">No complaints yet</h2>
              <p className="text-muted-foreground mb-6">
                Start by reporting your first complaint to track and resolve issues.
              </p>
              <Link href="/categories">
                <Button>Report Your First Complaint</Button>
              </Link>
            </Card>
          ) : (
            <div className="space-y-4">
              {userComplaints.map((complaint) => {
                const status = statusConfig[complaint.status];
                return (
                  <Card
                    key={complaint.id}
                    className="p-6 cursor-pointer transition-all hover:shadow-lg"
                    onClick={() => setSelectedComplaint(selectedComplaint === complaint.id ? null : complaint.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <Badge className={categoryColors[complaint.category]}>
                            {complaint.category.charAt(0).toUpperCase() + complaint.category.slice(1)}
                          </Badge>
                          <Badge variant="outline" className={status.color}>
                            {status.icon}
                            <span className="ml-2">{status.label}</span>
                          </Badge>
                        </div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">{complaint.title}</h3>
                        <p className="text-muted-foreground mb-3">{complaint.description.substring(0, 150)}...</p>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span><strong>Against:</strong> {complaint.targetBrand}</span>
                          <span><strong>Submitted:</strong> {new Date(complaint.createdAt).toLocaleDateString()}</span>
                          <span>
                            <strong>Rating:</strong>{' '}
                            {'⭐'.repeat(complaint.rating)}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className={`w-6 h-6 text-muted-foreground transition-transform ${
                        selectedComplaint === complaint.id ? 'rotate-90' : ''
                      }`} />
                    </div>

                    {/* Expanded Details */}
                    {selectedComplaint === complaint.id && (
                      <div className="mt-6 pt-6 border-t space-y-4">
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Full Description</h4>
                          <p className="text-muted-foreground">{complaint.description}</p>
                        </div>

                        {complaint.location && (
                          <div>
                            <h4 className="font-semibold text-foreground mb-2">Location</h4>
                            <p className="text-muted-foreground">{complaint.location}</p>
                          </div>
                        )}

                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Report Types</h4>
                          <div className="flex flex-wrap gap-2">
                            {complaint.reportTypes.map((type) => (
                              <Badge key={type} variant="secondary">
                                {type === 'support'
                                  ? 'Customer Support'
                                  : type === 'brand'
                                    ? 'Brand/Company'
                                    : 'Authorities'}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Status Timeline */}
                        <div>
                          <h4 className="font-semibold text-foreground mb-3">Timeline</h4>
                          <div className="space-y-3">
                            <div className="flex gap-4">
                              <div className="relative flex flex-col items-center">
                                <div className="w-3 h-3 rounded-full bg-primary"></div>
                                <div className="w-0.5 h-8 bg-border mt-2"></div>
                              </div>
                              <div className="pb-4">
                                <p className="font-semibold text-foreground">Submitted</p>
                                <p className="text-sm text-muted-foreground">
                                  {new Date(complaint.createdAt).toLocaleString()}
                                </p>
                              </div>
                            </div>

                            {complaint.status !== 'pending' && (
                              <div className="flex gap-4">
                                <div className="relative flex flex-col items-center">
                                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                                  {complaint.status === 'resolved' && (
                                    <div className="w-0.5 h-8 bg-border mt-2"></div>
                                  )}
                                </div>
                                <div className={complaint.status === 'resolved' ? 'pb-4' : ''}>
                                  <p className="font-semibold text-foreground">Under Review</p>
                                  <p className="text-sm text-muted-foreground">
                                    {new Date(complaint.updatedAt).toLocaleString()}
                                  </p>
                                </div>
                              </div>
                            )}

                            {complaint.status === 'resolved' && (
                              <div className="flex gap-4">
                                <div className="relative flex flex-col items-center">
                                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <div>
                                  <p className="font-semibold text-foreground">Resolved</p>
                                  <p className="text-sm text-muted-foreground">
                                    {new Date(complaint.updatedAt).toLocaleString()}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
