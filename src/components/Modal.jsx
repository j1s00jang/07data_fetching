import { useRef } from "react";

function Modal({ btnLabel, btnClassName, children }) {
    const modalRef = useRef();
    function openModal() {
        modalRef.current.showModal();
    }

    return (
        <>
            <button
                onClick={openModal}
                className={btnClassName}
            >
                {btnLabel}
            </button>
            {/* we'll reuse this button for multiple purposes like login, signup  */}
            <dialog ref={modalRef}>{children}</dialog>
        </>
    );
}

export default Modal;

// this is a Component reusable. We can use this for log in, signup
