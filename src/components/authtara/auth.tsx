'use client';

import * as React from 'react';
import { AuthTaraAuth as BaseAuthTaraAuth } from "authtara-sdk/react";
import type { AuthTaraAuthProps } from "authtara-sdk/react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

/**
 * Wrapper untuk AuthTaraAuth dengan error handling yang lebih baik
 * untuk menangani kasus backend DigitalSolution tidak berjalan
 */
export function AuthTaraAuth(props: AuthTaraAuthProps) {
  const [connectionError, setConnectionError] = React.useState<string | null>(null);

  const handleError = React.useCallback((error: Error) => {
    const errorMessage = error.message || String(error);
    
    // Deteksi error connection refused
    if (
      errorMessage.includes('ERR_CONNECTION_REFUSED') ||
      errorMessage.includes('Failed to fetch') ||
      errorMessage.includes('NetworkError') ||
      errorMessage.includes('refused to connect')
    ) {
      const apiUrl = process.env.NEXT_PUBLIC_DS_API_URL || 'http://localhost:3003';
      setConnectionError(
        `Backend DigitalSolution tidak dapat diakses di ${apiUrl}. ` +
        `Pastikan server berjalan dengan menjalankan: cd digitalsolution && bun run dev`
      );
    } else {
      setConnectionError(errorMessage);
    }

    // Panggil onError callback jika ada
    props.onError?.(error);
  }, [props]);

  return (
    <div className="space-y-4">
      {connectionError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Koneksi Gagal</AlertTitle>
          <AlertDescription className="text-xs">
            {connectionError}
          </AlertDescription>
        </Alert>
      )}
      <BaseAuthTaraAuth
        {...props}
        onError={handleError}
      />
    </div>
  );
}

export type { AuthTaraAuthProps };

