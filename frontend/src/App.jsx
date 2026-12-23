import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import EnquiryModal from "./components/ui/EnquiryModal";
import { useEnquiryModal } from "./hooks/useEnquiryModal";
import Home from "./pages/Home/Home";

export default function App() {
  const modal = useEnquiryModal();

  return (
    <>
      <Navbar onOpenModal={modal.openModal} />
      <Home onOpenModal={modal.openModal} />
      <Footer onOpenModal={modal.openModal} />
      <EnquiryModal
        isOpen={modal.isOpen}
        activeType={modal.activeType}
        currentType={modal.currentType}
        form={modal.form}
        status={modal.status}
        onClose={modal.closeModal}
        onSelectType={modal.selectType}
        onChange={modal.handleChange}
        onSubmit={modal.handleSubmit}
      />
    </>
  );
}
