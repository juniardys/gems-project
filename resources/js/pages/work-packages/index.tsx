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
import wpRoutes from '@/routes/work-packages';
import { useRef, useState } from 'react';
import { WorkPackage } from '@/types/work-package';
import WorkPackageController from '@/actions/App/Http/Controllers/WorkPackageController';
import InputError from '@/components/input-error';
import { toPercentage } from '@/lib/utils';

export default function WorkPackagesIndex({ workPackages }: { workPackages: WorkPackage[] }) {
  const [selectedWP, setSelectedWP] = useState<WorkPackage | null>(null);
  const [wpToDelete, setWpToDelete] = useState<WorkPackage | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [isProcessingDelete, setIsProcessingDelete] = useState(false)

  const projectCodeInput = useRef<HTMLInputElement>(null);
  const wpCodeInput = useRef<HTMLInputElement>(null);
  const wpNameInput = useRef<HTMLInputElement>(null);
  const disciplineCodeInput = useRef<HTMLInputElement>(null);

  const breadcrumbs = [
    { title: 'Dashboard', href: dashboard.url() },
    { title: 'Work Packages', href: wpRoutes.index.url() },
  ];

  const handleCreate = () => {
    setSelectedWP(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (wp: WorkPackage) => {
    setSelectedWP(wp);
    setIsDialogOpen(true);
  };

  const handleDelete = (wp: WorkPackage) => {
    setWpToDelete(wp);
    setIsAlertOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (wpToDelete?.id) {
      setIsProcessingDelete(true);
      router.delete(wpRoutes.destroy.url(wpToDelete.id), {
        preserveState: true,
        preserveScroll: true,
        onSuccess: () => {
          setIsAlertOpen(false);
          setIsProcessingDelete(false);
        },
      });
    }
  }

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Work Packages" />
      <div className="flex h-full flex-col gap-4 p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Work Packages</h1>
          <Button onClick={handleCreate}>
            <Plus className="mr-2 h-4 w-4" /> Create Work Package
          </Button>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="sm:max-w-lg">
              <Form
                {...(selectedWP ? WorkPackageController.update.form(selectedWP.id) : WorkPackageController.store.form())}
                options={{
                  preserveScroll: true,
                }}
                resetOnSuccess
                onSuccess={() => {
                  setIsDialogOpen(false);
                }}
                onError={(errors) => {
                  if (errors.project_code) {
                    projectCodeInput.current?.focus();
                  }

                  if (errors.wp_code) {
                    wpCodeInput.current?.focus();
                  }

                  if (errors.wp_name) {
                    wpNameInput.current?.focus();
                  }

                  if (errors.discipline_code) {
                    disciplineCodeInput.current?.focus();
                  }
                }}
                className="space-y-6"
              >
                {({ errors, processing }) => (
                  <>
                    <DialogHeader>
                      <DialogTitle>{selectedWP ? 'Edit Work Package' : 'Create Work Package'}</DialogTitle>
                      <DialogDescription>
                        {selectedWP ? 'Edit the work package details below.' : 'Add a new work package.'}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4" key={selectedWP ? selectedWP.id : 'new'}>
                      <div className="grid grid-cols-4 items-center gap-x-4">
                        <Label htmlFor="project_code" className="text-right">Project Code</Label>
                        <Input
                          id="project_code"
                          name="project_code"
                          defaultValue={selectedWP?.project?.project_code}
                          placeholder="PRJ-XXX"
                          className="col-span-3"
                          ref={projectCodeInput}
                        />
                        <InputError
                          message={errors.project_code}
                          className="col-start-2 col-span-3"
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="wp_code" className="text-right">WP Code</Label>
                        <Input
                          id="wp_code"
                          name="wp_code"
                          defaultValue={selectedWP?.wp_code}
                          placeholder="WP-XXX"
                          className="col-span-3"
                          ref={wpCodeInput}
                        />
                        <InputError
                          message={errors.wp_code}
                          className="col-start-2 col-span-3"
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="wp_name" className="text-right">Name</Label>
                        <Input
                          id="wp_name"
                          name="wp_name"
                          defaultValue={selectedWP?.wp_name}
                          placeholder="WP Name"
                          className="col-span-3"
                          ref={wpNameInput}
                        />
                        <InputError
                          message={errors.wp_name}
                          className="col-start-2 col-span-3"
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="discipline_code" className="text-right">Discipline Code</Label>
                        <Input
                          id="discipline_code"
                          name="discipline_code"
                          defaultValue={selectedWP?.discipline_code}
                          placeholder="Civil, Electrical, etc."
                          className="col-span-3"
                          ref={disciplineCodeInput}
                        />
                        <InputError
                          message={errors.discipline_code}
                          className="col-start-2 col-span-3"
                        />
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
                  This action cannot be undone. This will permanently delete the work package
                  <span className="font-bold"> {wpToDelete?.wp_code} </span>
                  and remove your data from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <Button
                  disabled={isProcessingDelete}
                  onClick={handleDeleteConfirm}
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
                <TableHead>No</TableHead>
                <TableHead>Project Code</TableHead>
                <TableHead>WP Code</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Discipline Code</TableHead>
                <TableHead>Total BoQ Amount</TableHead>
                <TableHead>Progress {'(%)'}</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workPackages.map((wp, index) => (
                <TableRow key={wp.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{wp.project?.project_code}</TableCell>
                  <TableCell className="font-medium">{wp.wp_code}</TableCell>
                  <TableCell>{wp.wp_name}</TableCell>
                  <TableCell>{wp.discipline_code}</TableCell>
                  <TableCell>{wp?.total_boq_amount}</TableCell>
                  <TableCell>{toPercentage(wp?.progress)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(wp)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(wp)}>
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
