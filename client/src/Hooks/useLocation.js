import { useState } from 'react';

export default function useLocation(setToast) {
    const [location, setLocation] = useState('Noida, Uttar Pradesh');

    const pickLocation = () => {
        const value = window.prompt(
            'Search a city, area or neighborhood',
            location
        );

        if (value?.trim()) {
            setLocation(value.trim());
        }
    };

    const getGpsCoordinates = (onCoordinates) => {
        if (!navigator.geolocation) {
            setToast('Location is unavailable in this browser.');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            p => {
                onCoordinates({
                    lat: p.coords.latitude.toFixed(5),
                    lng: p.coords.longitude.toFixed(5)
                });

                setToast('Location attached to your report.');
            },
            () => setToast(
                'Could not access your location. Check browser permissions.'
            )
        );
    };

    return { location, pickLocation, getGpsCoordinates };
}
