
'use client';

import { useActionState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { updateComplaintStatus } from '@/app/actions';
import type { Complaint } from '@/lib/complaints';
import { CheckCircle, ChevronsUpDown } from 'lucide-react';

const initialState = {
    message: null,
    error: null,
};

export function ComplaintStatusUpdater({ complaint }: { complaint: Complaint }) {
    const [state, formAction] = useActionState(updateComplaintStatus, initialState);
    const { toast } = useToast();

    useEffect(() => {
        if (state.message) {
            toast({
                title: "Success",
                description: state.message,
                action: <CheckCircle className="text-green-500" />,
            });
        }
        if (state.error) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: state.error,
            });
        }
    }, [state, toast]);

    const createFormAction = (status: Complaint['status']) => {
        const formData = new FormData();
        formData.append('id', complaint.id);
        formData.append('status', status);
        formAction(formData);
    };

    return (
         <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                    Update <ChevronsUpDown className="ml-2 size-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem onClick={() => createFormAction('Pending')} disabled={complaint.status === 'Pending'}>
                    Pending
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => createFormAction('In Progress')} disabled={complaint.status === 'In Progress'}>
                    In Progress
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => createFormAction('Resolved')} disabled={complaint.status === 'Resolved'}>
                    Resolved
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
