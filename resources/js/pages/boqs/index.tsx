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
import boqRoutes from '@/routes/boqs';
import { useRef, useState } from 'react';
import { Boq } from '@/types/boq';
import BoqController from '@/actions/App/Http/Controllers/BoqController';
import InputError from '@/components/input-error';
import { toPercentage } from '@/lib/utils';

export default function BoqsIndex({ boqs }: { boqs: Boq[] }) {
  const [selectedBoq, setSelectedBoq] = useState<Boq | null>(null);
  const [boqToDelete, setBoqToDelete] = useState<Boq | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [isProcessingDelete, setIsProcessingDelete] = useState(false);

  const wpCodeInput = useRef<HTMLInputElement>(null);
  const boqCodeInput = useRef<HTMLInputElement>(null);
  const descriptionInput = useRef<HTMLInputElement>(null);
  const uomInput = useRef<HTMLInputElement>(null);
  const budgetQtyInput = useRef<HTMLInputElement>(null);
  const unitRateInput = useRef<HTMLInputElement>(null);

  const breadcrumbs = [
    { title: 'Dashboard', href: dashboard.url() },
    { title: 'BoQs', href: boqRoutes.index.url() },
  ];

  const handleCreate = () => {
    setSelectedBoq(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (boq: Boq) => {
    setSelectedBoq(boq);
    setIsDialogOpen(true);
  };

  const handleDelete = (boq: Boq) => {
    setBoqToDelete(boq);
    setIsAlertOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (boqToDelete?.id) {
      setIsProcessingDelete(true);
      router.delete(boqRoutes.destroy.url(boqToDelete.id), {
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
      <Head title="Bill of Quantities" />
      <div className="flex h-full flex-col gap-4 p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Bill of Quantities</h1>
          <Button onClick={handleCreate}>
            <Plus className="mr-2 h-4 w-4" /> Create BoQ
          </Button>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="sm:max-w-lg">
              <Form
                {...(selectedBoq ? BoqController.update.form(selectedBoq.id) : BoqController.store.form())}
                options={{
                  preserveScroll: true,
                }}
                resetOnSuccess
                onSuccess={() => {
                  setIsDialogOpen(false);
                }}
                onError={(errors) => {
                  if (errors.project_code) {
                    wpCodeInput.current?.focus();
                  }

                  if (errors.boq_code) {
                    boqCodeInput.current?.focus();
                  }

                  if (errors.description) {
                    descriptionInput.current?.focus();
                  }

                  if (errors.uom) {
                    uomInput.current?.focus();
                  }

                  if (errors.budget_qty) {
                    budgetQtyInput.current?.focus();
                  }

                  if (errors.unit_rate) {
                    unitRateInput.current?.focus();
                  }
                }}
                className="space-y-6"
              >
                {({ errors, processing }) => (
                  <>
                    <DialogHeader>
                      <DialogTitle>{selectedBoq ? 'Edit BoQ' : 'Create BoQ'}</DialogTitle>
                      <DialogDescription>
                        {selectedBoq ? 'Edit the BoQ entry details below.' : 'Add a new BoQ entry.'}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4" key={selectedBoq ? selectedBoq.id : 'new'}>
                      <div className="grid grid-cols-4 items-center gap-x-4">
                        <Label htmlFor="wp_code" className="text-right">WP Code</Label>
                        <div className="flex flex-col col-span-3">
                          <Input
                            id="wp_code"
                            name="wp_code"
                            defaultValue={selectedBoq?.work_package?.wp_code}
                            placeholder="WP-XXX"
                            className="w-full"
                          />
                          <InputError
                            message={errors.wp_code}
                            className="w-full"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-x-4">
                        <Label htmlFor="boq_code" className="text-right">BoQ Code</Label>
                        <div className="flex flex-col col-span-3">
                          <Input
                            id="boq_code"
                            name="boq_code"
                            defaultValue={selectedBoq?.boq_code}
                            placeholder="BOQ-XXX"
                            className="w-full"
                          />
                          <InputError
                            message={errors.boq_code}
                            className="w-full"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-x-4">
                        <Label htmlFor="description" className="text-right">Description</Label>
                        <div className="flex flex-col col-span-3">
                          <Input
                            id="description"
                            name="description"
                            defaultValue={selectedBoq?.description}
                            placeholder="Description of work"
                            className="w-full"
                          />
                          <InputError
                            message={errors.description}
                            className="w-full"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-x-4">
                        <Label htmlFor="uom" className="text-right">UoM</Label>
                        <div className="flex flex-col col-span-3">
                          <Input
                            id="uom"
                            name="uom"
                            defaultValue={selectedBoq?.uom}
                            placeholder="m2, m3, kg, etc"
                            className="w-full"
                          />
                          <InputError
                            message={errors.uom}
                            className="w-full"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-x-4">
                        <Label htmlFor="budget_qty" className="text-right">Budget Qty</Label>
                        <div className="flex flex-col col-span-3">
                          <Input
                            id="budget_qty"
                            name="budget_qty"
                            type="number"
                            defaultValue={selectedBoq?.budget_qty}
                            placeholder="0.00"
                            className="w-full"
                          />
                          <InputError
                            message={errors.budget_qty}
                            className="w-full"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-x-4">
                        <Label htmlFor="unit_rate" className="text-right">Unit Rate</Label>
                        <div className="flex flex-col col-span-3">
                          <Input
                            id="unit_rate"
                            name="unit_rate"
                            type="number"
                            defaultValue={selectedBoq?.unit_rate}
                            placeholder="0.00"
                            className="w-full"
                          />
                          <InputError
                            message={errors.unit_rate}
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
                  This action cannot be undone. This will permanently delete the BoQ
                  <span className="font-bold"> {boqToDelete?.boq_code} </span>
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
                <TableHead>No</TableHead>
                <TableHead>WP Code</TableHead>
                <TableHead>BoQ Code</TableHead>
                <TableHead className="w-[300px]">Description</TableHead>
                <TableHead>UoM</TableHead>
                <TableHead className="text-right">Budget Qty</TableHead>
                <TableHead className="text-right">Actual Qty</TableHead>
                <TableHead className="text-right">Unit Rate</TableHead>
                <TableHead className="text-right">Progress {'(%)'}</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {boqs.map((boq, index) => (
                <TableRow key={boq.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{boq.work_package?.wp_code}</TableCell>
                  <TableCell className="font-medium">{boq.boq_code}</TableCell>
                  <TableCell>{boq.description}</TableCell>
                  <TableCell>{boq.uom}</TableCell>
                  <TableCell className="text-right">{boq.budget_qty.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{boq.actual_qty?.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{boq.unit_rate.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{toPercentage(boq.progress)}</TableCell>
                  <TableCell className="text-right">{boq.amount?.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(boq)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(boq)}>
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
