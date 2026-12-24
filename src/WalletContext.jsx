import { createContext, useContext, useState, useCallback } from "react";

export const WalletContext = createContext({
  address: null,
  isConnected: false,
  isConnecting: false,
  isDisconnected: true,
  open: () => {},
  disconnect: () => {},
});

export function useWallet() {
  return useContext(WalletContext);
}

export function WalletProvider({ children }) {
  const [address, setAddress] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const isConnected = !!address;
  const isDisconnected = !address;

  const open = useCallback(() => {}, []);
  const disconnect = useCallback(() => {
    setAddress(null);
  }, []);

  return (
    <WalletContext.Provider
      value={{ address, isConnected, isConnecting, isDisconnected, open, disconnect }}
    >
      {children}
    </WalletContext.Provider>
  );
}
