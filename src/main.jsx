import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { router } from "./Router/Router.jsx";
import AuthProvider from "./context/AuthProvider.jsx";

import { Toaster } from "react-hot-toast";
import {
  // useQuery,
  // useMutation,
  // useQueryClient,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

// Create a client
const queryClient = new QueryClient()
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <div className="bg-[#eaeced] pt-8">
          <div className="max-w-7xl mx-auto font-urbanist">
            <RouterProvider router={router}></RouterProvider>
          </div>
        </div>
      </AuthProvider>
    </QueryClientProvider>
    <Toaster />
  </StrictMode>
);
