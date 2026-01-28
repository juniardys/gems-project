import AuthLayoutTemplate from '@/layouts/auth/auth-simple-layout';
import { SharedData } from '@/types';
import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { toast } from 'sonner';

export default function AuthLayout({
    children,
    title,
    description,
    ...props
}: {
    children: React.ReactNode;
    title: string;
    description: string;
}) {
    const { flash } = usePage<SharedData>().props;

    useEffect(() => {
        if (flash?.toastSuccess) {
            toast.success(flash.toastSuccess);
        }

        if (flash?.toastError) {
            toast.error(flash.toastError);
        }
    }, [flash]);

    return (
        <AuthLayoutTemplate title={title} description={description} {...props}>
            {children}
        </AuthLayoutTemplate>
    );
}
