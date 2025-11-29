import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {BrowserRouter} from "react-router";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";
import {Suspense} from "react";
import {Toaster} from "sonner";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false,
            refetchOnWindowFocus: false
        }
    }
});

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <QueryClientProvider client={queryClient}>
            <ReactQueryDevtools/>
            <Suspense fallback={<div>Loading...</div>}>
                <Toaster/>
                <App/>
            </Suspense>
        </QueryClientProvider>
    </BrowserRouter>
)
