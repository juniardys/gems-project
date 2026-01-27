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
import boqRoutes from '@/routes/boqs';
import { useState } from 'react';

interface Boq {
  id: number;
  work_package_code: string;
  code: string;
  description: string;
  uom: string;
  budget_qty: number;
  unit_rate: number;
}

export default function BoqsIndex({ boqs }: { boqs: Boq[] }) {
  const [selectedBoq, setSelectedBoq] = useState<Boq | null>(null);
  const [boqToDelete, setBoqToDelete] = useState<Boq | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);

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
              <DialogHeader>
                <DialogTitle>{selectedBoq ? 'Edit BoQ' : 'Create BoQ'}</DialogTitle>
                <DialogDescription>
                  {selectedBoq ? 'Edit the BoQ entry details below.' : 'Add a new BoQ entry.'}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4" key={selectedBoq ? selectedBoq.id : 'new'}>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="wp_code" className="text-right">WP Code</Label>
                  <Input
                    id="wp_code"
                    defaultValue={selectedBoq?.work_package_code}
                    placeholder="WP-XXX"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="code" className="text-right">BoQ Code</Label>
                  <Input
                    id="code"
                    defaultValue={selectedBoq?.code}
                    placeholder="BOQ-XXX"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">Description</Label>
                  <Input
                    id="description"
                    defaultValue={selectedBoq?.description}
                    placeholder="Description of work"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="uom" className="text-right">UoM</Label>
                  <Input
                    id="uom"
                    defaultValue={selectedBoq?.uom}
                    placeholder="m2, m3, kg, etc"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="budget_qty" className="text-right">Budget Qty</Label>
                  <Input
                    id="budget_qty"
                    type="number"
                    defaultValue={selectedBoq?.budget_qty}
                    placeholder="0.00"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="unit_rate" className="text-right">Unit Rate</Label>
                  <Input
                    id="unit_rate"
                    type="number"
                    defaultValue={selectedBoq?.unit_rate}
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
                  This action cannot be undone. This will permanently delete the BoQ
                  <span className="font-bold"> {boqToDelete?.code} </span>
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
                <TableHead>WP Code</TableHead>
                <TableHead>BoQ Code</TableHead>
                <TableHead className="w-[300px]">Description</TableHead>
                <TableHead>UoM</TableHead>
                <TableHead className="text-right">Budget Qty</TableHead>
                <TableHead className="text-right">Unit Rate</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {boqs.map((boq) => (
                <TableRow key={boq.id}>
                  <TableCell>{boq.id}</TableCell>
                  <TableCell>{boq.work_package_code}</TableCell>
                  <TableCell className="font-medium">{boq.code}</TableCell>
                  <TableCell>{boq.description}</TableCell>
                  <TableCell>{boq.uom}</TableCell>
                  <TableCell className="text-right">{boq.budget_qty.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{boq.unit_rate.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{(boq.budget_qty * boq.unit_rate).toLocaleString()}</TableCell>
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
