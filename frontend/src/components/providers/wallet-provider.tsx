"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

interface WalletContextType {
  address: string | null;
  isConnected: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextType>({
  address: null,
  isConnected: false,
  connect: async () => {},
  disconnect: () => {},
});

export function useWallet() {
  return useContext(WalletContext);
}

/**
 * Wallet provider using Stellar Wallets Kit.
 * Initializes on mount (client-side only) and provides connect/disconnect.
 */
export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    async function init() {
      const { StellarWalletsKit } = await import(
        "@creit.tech/stellar-wallets-kit/sdk"
      );
      const { SwkAppDarkTheme } = await import(
        "@creit.tech/stellar-wallets-kit/types"
      );
      const { defaultModules } = await import(
        "@creit.tech/stellar-wallets-kit/modules/utils"
      );

      StellarWalletsKit.init({
        theme: SwkAppDarkTheme,
        modules: defaultModules(),
      });

      // Check if already connected (persisted session)
      try {
        const { address: savedAddress } = await StellarWalletsKit.getAddress();
        if (savedAddress) {
          setAddress(savedAddress);
        }
      } catch {
        // Not connected yet — that's fine
      }

      setInitialized(true);
    }

    init();
  }, []);

  const connect = useCallback(async () => {
    const { StellarWalletsKit } = await import(
      "@creit.tech/stellar-wallets-kit/sdk"
    );

    try {
      const { address: newAddress } = await StellarWalletsKit.authModal();
      setAddress(newAddress);
    } catch (error: unknown) {
      const err = error as { code?: number };
      if (err.code === -1) {
        // User closed modal — do nothing
      } else {
        console.error("Wallet connection failed:", error);
      }
    }
  }, []);

  const disconnect = useCallback(async () => {
    const { StellarWalletsKit } = await import(
      "@creit.tech/stellar-wallets-kit/sdk"
    );
    StellarWalletsKit.disconnect();
    setAddress(null);
  }, []);

  return (
    <WalletContext.Provider
      value={{
        address,
        isConnected: !!address,
        connect,
        disconnect,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}
