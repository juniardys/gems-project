import { Form, Head, router } from '@inertiajs/react';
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
import progressEntriesRoutes from '@/routes/progress-entries';
import { useRef, useState } from 'react';
import { ProgressEntry } from '@/types/progress-entry';
import ProgressEntryController from '@/actions/App/Http/Controllers/ProgressEntryController';
import InputError from '@/components/input-error';

export default function ProgressEntriesIndex({ progressEntries }: { progressEntries: ProgressEntry[] }) {
  const [selectedProgressEntry, setselectedProgressEntry] = useState<ProgressEntry | null>(null);
  const [entryToDelete, setEntryToDelete] = useState<ProgressEntry | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [isProcessingDelete, setIsProcessingDelete] = useState(false);

  const boqCodeInput = useRef<HTMLInputElement>(null);
  const progressDateInput = useRef<HTMLInputElement>(null);
  const actualQtyInput = useRef<HTMLInputElement>(null);

  const breadcrumbs = [
    { title: 'Dashboard', href: dashboard.url() },
    { title: 'Progress Entries', href: progressEntriesRoutes.index.url() },
  ];

  const handleCreate = () => {
    setselectedProgressEntry(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (progressEntry: ProgressEntry) => {
    setselectedProgressEntry(progressEntry);
    setIsDialogOpen(true);
  };

  const handleDelete = (progressEntry: ProgressEntry) => {
    setEntryToDelete(progressEntry);
    setIsAlertOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (entryToDelete?.id) {
      setIsProcessingDelete(true);
      router.delete(progressEntriesRoutes.destroy.url(entryToDelete.id), {
        preserveState: true,
        preserveScroll: true,
        onSuccess: () => {
          setIsAlertOpen(false);
          setIsProcessingDelete(false);
        },
      });
    }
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
              <Form
                {...(selectedProgressEntry ? ProgressEntryController.update.form(selectedProgressEntry.id) : ProgressEntryController.store.form())}
                options={{
                  preserveScroll: true,
                }}
                resetOnSuccess
                onSuccess={() => {
                  setIsDialogOpen(false);
                }}
                onError={(errors) => {
                  if (errors.boq_code) {
                    boqCodeInput.current?.focus();
                  }

                  if (errors.progress_date) {
                    progressDateInput.current?.focus();
                  }

                  if (errors.actual_qty) {
                    actualQtyInput.current?.focus();
                  }
                }}
                className="space-y-6"
              >
                {({ errors, processing }) => (
                  <>
                    <DialogHeader>
                      <DialogTitle>{selectedProgressEntry ? 'Edit Progress' : 'Add Progress'}</DialogTitle>
                      <DialogDescription>
                        {selectedProgressEntry ? 'Edit the progress entry details below.' : 'Record actual progress for a BoQ item.'}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4" key={selectedProgressEntry ? selectedProgressEntry.id : 'new'}>
                      <div className="grid grid-cols-4 items-center gap-x-4">
                        <Label htmlFor="boq_code" className="text-right">BoQ Code</Label>
                        <div className="flex flex-col col-span-3">
                          <Input
                            id="boq_code"
                            name="boq_code"
                            defaultValue={selectedProgressEntry?.boq?.boq_code}
                            placeholder="BOQ-XXX"
                            className="w-full"
                            ref={boqCodeInput}
                          />
                          <InputError
                            message={errors.boq_code}
                            className="w-full"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="progress_date" className="text-right">Date</Label>
                        <div className="flex flex-col col-span-3">
                          <Input
                            id="progress_date"
                            name="progress_date"
                            type="date"
                            defaultValue={selectedProgressEntry?.progress_date}
                            className="w-full"
                            ref={progressDateInput}
                          />
                          <InputError
                            message={errors.progress_date}
                            className="w-full"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="actual_qty" className="text-right">Actual Qty</Label>
                        <div className="flex flex-col col-span-3">
                          <Input
                            id="actual_qty"
                            name="actual_qty"
                            type="number"
                            defaultValue={selectedProgressEntry?.actual_qty}
                            placeholder="0.00"
                            className="w-full"
                            ref={actualQtyInput}
                          />
                          <InputError
                            message={errors.actual_qty}
                            className="w-full"
                          />
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        type="submit"
                        disabled={processing}
                      >
                        {processing ? 'Saving...' : 'Save changes'}
                      </Button>
                    </DialogFooter>
                  </>
                )}
              </Form>
            </DialogContent>
          </Dialog>

          <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the progress entry for
                  <span className="font-bold"> {entryToDelete?.boq?.boq_code} </span>
                  and remove your data from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <Button
                  disabled={isProcessingDelete}
                  onClick={() => handleDeleteConfirm()}
                >
                  {isProcessingDelete ? 'Deleting...' : 'Delete'}
                </Button>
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
              {progressEntries.map((progressEntry, index) => (
                <TableRow key={index}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell className="font-medium">{progressEntry.boq?.boq_code}</TableCell>
                  <TableCell>{progressEntry.progress_date}</TableCell>
                  <TableCell className="text-right">{progressEntry.actual_qty.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(progressEntry)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(progressEntry)}>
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
