import { useEffect } from 'react';

export default function useToast(toast, setToast) {
    useEffect(() => {
        if (!toast) return;

        const timer = setTimeout(() => setToast(''), 3200);

        return () => clearTimeout(timer);
    }, [toast, setToast]);
}
