// @/lib/complaints.ts

// In-memory store for complaints, acting as a mock database.
// In a real application, this would be replaced with a proper database like Firestore.

export type Complaint = {
  id: string;
  description: string;
  location: string;
  photoDataUri: string;
  timestamp: string;
  status: 'Pending' | 'In Progress' | 'Resolved';
};

let complaints: Complaint[] = [
    {
        id: '1',
        description: 'Large pile of garbage dumped on the roadside near FC College. It has been there for 3 days and is starting to smell.',
        location: '18.5204° N, 73.8567° E',
        photoDataUri: 'https://picsum.photos/seed/complaint1/800/600',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'Pending',
    },
    {
        id: '2',
        description: 'The community bin at the end of lane 5 is completely full and overflowing. Needs immediate collection.',
        location: 'Koregaon Park, Lane 5',
        photoDataUri: 'https://picsum.photos/seed/complaint2/800/600',
        timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'In Progress',
    },
     {
        id: '3',
        description: 'Construction debris left on the pavement, blocking pedestrian access.',
        location: 'Aundh, near Westend Mall',
        photoDataUri: 'https://picsum.photos/seed/complaint3/800/600',
        timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'Resolved',
    }
];

export async function addComplaint(complaint: Omit<Complaint, 'id' | 'timestamp' | 'status'>): Promise<Complaint> {
  const newComplaint: Complaint = {
    ...complaint,
    id: (complaints.length + 1).toString(),
    timestamp: new Date().toISOString(),
    status: 'Pending',
  };
  complaints.unshift(newComplaint); // Add to the beginning of the array
  return newComplaint;
}

export async function getComplaints(): Promise<Complaint[]> {
  // Return a sorted copy
  return [...complaints].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export async function updateComplaintStatus(id: string, status: Complaint['status']): Promise<Complaint | null> {
    const complaintIndex = complaints.findIndex(c => c.id === id);
    if (complaintIndex !== -1) {
        complaints[complaintIndex].status = status;
        return complaints[complaintIndex];
    }
    return null;
}
