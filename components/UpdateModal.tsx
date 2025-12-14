import { Dispatch, SetStateAction } from "react";
import Modal from "@/components/ModalComponent";
import { MdOutlineArrowRightAlt } from "react-icons/md";

interface Props {
  show: boolean;
  onClose: Dispatch<SetStateAction<boolean>>;
}

export default function UpdateModal({ show, onClose }: Props) {
  return (
    <Modal show={show} onClose={onClose}>
      <div className="flex flex-col gap-12">
        <section className="flex flex-col gap-6">
          <header className="flex flex-col gap-1">
            <h2 className="text-xl font-semibold">What's new in this update</h2>
            <span className="text-sm text-gray-300 flex items-center gap-2">
              Version 2.1.0 <MdOutlineArrowRightAlt className="text-xl" /> 2.2.0
            </span>
          </header>

          <ul className="list-disc list-outside space-y-8 text-base px-6">
            <li>
              You can now choose the transaction date when creating it, or
              change it later if needed;
            </li>
            <li>Improved layout for a better experience on large screens;</li>
            <li>
              This modal was added, making it easier to see what's new in the
              app.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-6">
          <header className="flex flex-col gap-1">
            <h2 className="text-xl font-semibold">
              Novidades desta atualização
            </h2>
            <span className="text-sm text-gray-300 flex items-center gap-2">
              Versão 2.1.0 <MdOutlineArrowRightAlt className="text-xl" /> 2.2.0
            </span>
          </header>

          <ul className="list-disc list-outside space-y-8 text-base px-6">
            <li>
              Agora você pode escolher a data da transação ao criá-la ou
              alterá-la depois, quando quiser;
            </li>
            <li>
              Melhorias no layout para uma experiência mais confortável em telas
              grandes;
            </li>
            <li>
              Novo modal de atualizações para acompanhar facilmente as novidades
              do app.
            </li>
          </ul>
        </section>
      </div>
    </Modal>
  );
}
