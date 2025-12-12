import { useContext, Dispatch, SetStateAction } from "react";
import Modal from "@/components/ModalComponent";
import { AuthContext } from "@/contexts/authContext";

interface Props {
  show: boolean;
  onClose: Dispatch<SetStateAction<boolean>>;
}

export default function UpdateModal({ show, onClose }: Props) {
  const authContext = useContext(AuthContext);
  if (!authContext) {
    throw new Error("AuthContext must be used within a AuthContextProvider");
  }
  const { messages } = authContext;

  return (
    <Modal show={show} onClose={onClose}>
      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">{messages.other.learnMore}!</h2>

        <p>Texto sobre atualizações</p>
      </div>
    </Modal>
  );
}
