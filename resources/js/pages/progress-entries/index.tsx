import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Pencil, Trash } from 'lucide-react';
import { dashboard } from '@/routes';
import progressEntries from '@/routes/progress-entries';
import { useState } from 'react';

interface ProgressEntry {
  id: number;
  boq_code: string;
  date: string;
  actual_qty: number;
}

export default function ProgressEntriesIndex({ entries }: { entries: ProgressEntry[] }) {
  const [selectedEntry, setSelectedEntry] = useState<ProgressEntry | null>(null);
  const [entryToDelete, setEntryToDelete] = useState<ProgressEntry | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const breadcrumbs = [
    { title: 'Dashboard', href: dashboard.url() },
    { title: 'Progress Entries', href: progressEntries.index.url() },
  ];

  const handleCreate = () => {
    setSelectedEntry(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (entry: ProgressEntry) => {
    setSelectedEntry(entry);
    setIsDialogOpen(true);
  };

  const handleDelete = (entry: ProgressEntry) => {
    setEntryToDelete(entry);
    setIsAlertOpen(true);
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Progress Entries" />
      <div className="flex h-full flex-col gap-4 p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Progress Entries</h1>
          <Button onClick={handleCreate}>
            <Plus className="mr-2 h-4 w-4" /> Add Progress
          </Button>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>{selectedEntry ? 'Edit Progress' : 'Add Progress'}</DialogTitle>
                <DialogDescription>
                  {selectedEntry ? 'Edit the progress entry details below.' : 'Record actual progress for a BoQ item.'}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4" key={selectedEntry ? selectedEntry.id : 'new'}>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="boq_code" className="text-right">BoQ Code</Label>
                  <Input
                    id="boq_code"
                    defaultValue={selectedEntry?.boq_code}
                    placeholder="BOQ-XXX"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="date" className="text-right">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    defaultValue={selectedEntry?.date}
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="actual_qty" className="text-right">Actual Qty</Label>
                  <Input
                    id="actual_qty"
                    type="number"
                    defaultValue={selectedEntry?.actual_qty}
                    placeholder="0.00"
                    className="col-span-3"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={() => setIsDialogOpen(false)}>Save changes</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the progress entry for
                  <span className="font-bold"> {entryToDelete?.boq_code} </span>
                  and remove your data from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => setIsAlertOpen(false)}>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        <div className="rounded-md border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>BoQ Code</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actual Qty</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{entry.id}</TableCell>
                  <TableCell className="font-medium">{entry.boq_code}</TableCell>
                  <TableCell>{entry.date}</TableCell>
                  <TableCell className="text-right">{entry.actual_qty.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(entry)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(entry)}>
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AppLayout>
  );
}
