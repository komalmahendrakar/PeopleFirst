
"use client";

import React from "react";
import { Navbar } from "@/components/navbar";
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, doc } from "firebase/firestore";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ShieldAlert, Users, Info } from "lucide-react";
import { format } from "date-fns";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function AdminDashboard() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();

  // Check if user is in roles_admin collection
  const adminRef = useMemoFirebase(() => {
    if (!db || !user) return null;
    return doc(db, "roles_admin", user.uid);
  }, [db, user]);

  const { data: adminRole, isLoading: isAdminLoading } = useDoc(adminRef);

  // Fetch inquiries
  const inquiriesQuery = useMemoFirebase(() => {
    if (!db || !adminRole) return null;
    return query(collection(db, "projectInquiries"), orderBy("submittedAt", "desc"));
  }, [db, adminRole]);

  const { data: inquiries, isLoading: isInquiriesLoading } = useCollection(inquiriesQuery);

  if (isUserLoading || isAdminLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto pt-32 px-6">
          <Skeleton className="h-12 w-64 mb-8" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (!user || !adminRole) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto pt-32 px-6 flex flex-col items-center justify-center text-center">
          <ShieldAlert className="h-16 w-16 text-destructive mb-4" />
          <h1 className="text-3xl font-bold mb-2">Access Denied</h1>
          <p className="text-muted-foreground max-w-md">
            You do not have administrative privileges to view this page. If you believe this is an error, contact the system administrator.
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background pb-20">
      <Navbar />
      <div className="container mx-auto pt-32 px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold flex items-center gap-3">
              <Users className="h-8 w-8 text-accent" />
              Project Inquiries
            </h1>
            <p className="text-muted-foreground mt-2">
              Review and manage incoming leads with AI-assisted insights.
            </p>
          </div>
          <Badge variant="outline" className="text-sm border-primary/50 py-1 px-3">
            Admin: {user.email}
          </Badge>
        </div>

        <Card className="bg-slate-900 border-primary/20 overflow-hidden">
          <CardHeader className="bg-slate-950/50 border-b border-primary/10">
            <CardTitle>Incoming Leads</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {isInquiriesLoading ? (
              <div className="p-8 space-y-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : inquiries && inquiries.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-primary/10">
                    <TableHead>Date</TableHead>
                    <TableHead>Inquirer</TableHead>
                    <TableHead>Budget</TableHead>
                    <TableHead>AI Category</TableHead>
                    <TableHead>AI Summary</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inquiries.map((inquiry) => (
                    <TableRow key={inquiry.id} className="border-primary/5 hover:bg-slate-800/30">
                      <TableCell className="text-muted-foreground font-mono text-xs">
                        {inquiry.submittedAt ? format(new Date(inquiry.submittedAt), "MMM d, HH:mm") : "N/A"}
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{inquiry.inquirerName}</div>
                        <div className="text-xs text-muted-foreground">{inquiry.companyName}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-primary/20 text-primary-foreground border-none">
                          {inquiry.budget}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="border-accent/50 text-accent">
                          {inquiry.aiCategory}
                        </Badge>
                      </TableCell>
                      <TableCell className="max-w-md">
                        <div className="flex items-start gap-2">
                          <p className="text-sm line-clamp-2 text-muted-foreground">
                            {inquiry.aiSummary}
                          </p>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger>
                                <Info className="h-4 w-4 text-muted-foreground hover:text-accent transition-colors shrink-0 mt-0.5" />
                              </TooltipTrigger>
                              <TooltipContent className="max-w-sm bg-slate-950 border-primary/30 p-4">
                                <div className="space-y-2">
                                  <p className="font-bold text-accent">Project Brief:</p>
                                  <p className="text-sm">{inquiry.projectBrief}</p>
                                </div>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="p-20 text-center">
                <Info className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-xl font-medium">No inquiries yet</p>
                <p className="text-muted-foreground">Check back later for new leads.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
