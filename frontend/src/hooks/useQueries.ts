import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useSubmitRequest() {
    const { actor } = useActor();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({
            name,
            email,
            service,
            message,
            phoneNumber,
        }: {
            name: string;
            email: string;
            service: string;
            message: string;
            phoneNumber: string;
        }) => {
            if (!actor) throw new Error('Backend not available');
            await actor.submitRequest(name, email, service, message, phoneNumber);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['requests'] });
        },
    });
}
