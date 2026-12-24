import { useWallet } from "../WalletContext";
import HeaderIconR1 from "../images/HeaderIconR1.svg";
import HeaderIconR2 from "../images/HeaderIconR2.svg";

export const walletbtn = () => {
  const { isConnecting, isDisconnected, open } = useWallet();

  return (
    <div className="another">
      {!isConnecting && !isDisconnected ? (
        <div>
          <div className="walletBtn" onClick={() => open()}>
            Disconnect
          </div>
        </div>
      ) : (
        <div className="topBarBtn">
          <div className="tabButton colortabBtn" onClick={() => open()}>
            Connect Wallet
          </div>
        </div>
      )}
    </div>
  );
};
