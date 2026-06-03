
// @/app/complaints/page.tsx
import { getComplaints, type Complaint } from '@/lib/complaints';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Inbox } from 'lucide-react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';
import { ComplaintStatusUpdater } from './ComplaintStatusUpdater';


function getStatusVariant(status: Complaint['status']): "default" | "secondary" | "destructive" {
    switch (status) {
        case 'Resolved':
            return 'default';
        case 'In Progress':
            return 'secondary';
        case 'Pending':
            return 'destructive';
        default:
            return 'default';
    }
}

export default async function ComplaintsPage() {
  const complaints = await getComplaints();

  return (
    <div className="container mx-auto p-4 md:p-8">
       <header className="mb-8 text-center">
            <h1 className="font-headline text-4xl font-bold text-primary flex items-center justify-center gap-4">
                <Inbox className="size-10" />
                Complaint Inbox
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
                Track and manage all citizen-reported issues.
            </p>
        </header>
      
      <Card>
        <CardHeader>
          <CardTitle>All Complaints</CardTitle>
          <CardDescription>
            {complaints.length} issues reported by citizens.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Reported</TableHead>
                <TableHead>Photo</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {complaints.map((complaint) => (
                <TableRow key={complaint.id}>
                  <TableCell className="font-medium">#{complaint.id}</TableCell>
                  <TableCell className="max-w-xs truncate">{complaint.description}</TableCell>
                  <TableCell>{complaint.location}</TableCell>
                   <TableCell>{formatDistanceToNow(new Date(complaint.timestamp), { addSuffix: true })}</TableCell>
                  <TableCell>
                     <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline" size="sm">View Photo</Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                           <DialogHeader>
                            <DialogTitle>Complaint #{complaint.id} - Evidence</DialogTitle>
                           </DialogHeader>
                           <div className="relative aspect-video w-full">
                                <Image 
                                    src={complaint.photoDataUri} 
                                    alt={`Complaint photo for #${complaint.id}`}
                                    fill
                                    className="object-contain"
                                />
                           </div>
                        </DialogContent>
                    </Dialog>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(complaint.status)}>
                      {complaint.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <ComplaintStatusUpdater complaint={complaint} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {complaints.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
                <p>No complaints reported yet. The inbox is clean!</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
