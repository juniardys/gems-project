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
import projectRoutes from '@/routes/projects';
import { useRef, useState } from 'react';
import { Project } from '@/types/project';
import ProjectController from '@/actions/App/Http/Controllers/ProjectController';
import InputError from '@/components/input-error';
import { toPercentage } from '@/lib/utils';

export default function ProjectsIndex({ projects }: { projects: Project[] }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [isProcessingDelete, setIsProcessingDelete] = useState(false);

  const projectCodeInput = useRef<HTMLInputElement>(null);
  const projectNameInput = useRef<HTMLInputElement>(null);

  const breadcrumbs = [
    { title: 'Dashboard', href: dashboard.url() },
    { title: 'Projects', href: projectRoutes.index.url() },
  ];

  const handleCreate = () => {
    setSelectedProject(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (project: Project) => {
    setSelectedProject(project);
    setIsDialogOpen(true);
  };

  const handleDelete = (project: Project) => {
    setProjectToDelete(project);
    setIsAlertOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (projectToDelete?.id) {
      setIsProcessingDelete(true);
      router.delete(projectRoutes.destroy.url(projectToDelete.id), {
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
      <Head title="Projects" />
      <div className="flex h-full flex-col gap-4 p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Projects</h1>
          <Button onClick={handleCreate}>
            <Plus className="mr-2 h-4 w-4" /> Create Project
          </Button>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="sm:max-w-lg">
              <Form
                {...(selectedProject ? ProjectController.update.form(selectedProject.id) : ProjectController.store.form())}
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

                  if (errors.project_name) {
                    projectNameInput.current?.focus();
                  }
                }}
                className="space-y-6"
              >
                {({ errors, processing }) => (
                  <>
                    <DialogHeader>
                      <DialogTitle>{selectedProject ? 'Edit Project' : 'Create Project'}</DialogTitle>
                      <DialogDescription>
                        {selectedProject ? 'Edit the project details below.' : 'Add a new project code and name here.'}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4" key={selectedProject ? selectedProject.id : 'new'}>
                      <div className="grid grid-cols-4 items-center gap-x-4">
                        <Label htmlFor="project_code" className="text-right">Code</Label>
                        <div className="flex flex-col col-span-3">
                          <Input
                            id="project_code"
                            name="project_code"
                            defaultValue={selectedProject?.project_code}
                            placeholder="PRJ-00X"
                            className="w-full"
                            ref={projectCodeInput}
                          />
                          <InputError
                            message={errors.project_code}
                            className="w-full"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-x-4">
                        <Label htmlFor="project_name" className="text-right">Name</Label>
                        <div className="flex flex-col col-span-3">
                          <Input
                            id="project_name"
                            name="project_name"
                            defaultValue={selectedProject?.project_name}
                            placeholder="Project Name"
                            className="w-full"
                            ref={projectNameInput}
                          />
                          <InputError
                            message={errors.project_name}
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
                  This action cannot be undone. This will permanently delete the project
                  <span className="font-bold"> {projectToDelete?.project_code} </span>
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
                <TableHead>Code</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Total Contract Value</TableHead>
                <TableHead>Overall Progress {'(%)'}</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((project, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell className="font-medium">{project.project_code}</TableCell>
                    <TableCell>{project.project_name}</TableCell>
                    <TableCell>{project.total_contract_value}</TableCell>
                    <TableCell>{toPercentage(project.overall_progress)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(project)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(project)}>
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </AppLayout>
  );
}
